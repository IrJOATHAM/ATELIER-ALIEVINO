<?php
require __DIR__ . '/config.php';
$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'];

// Normalise un numéro : garde + et chiffres, force +243 si local 0...
function normaliserTelephone($tel) {
    $tel = preg_replace('/[^\d+]/', '', $tel);
    if (strpos($tel, '+') !== 0) {
        if (strpos($tel, '0') === 0) {
            $tel = '+243' . substr($tel, 1); // 0995... -> +243995...
        } elseif (strpos($tel, '243') === 0) {
            $tel = '+' . $tel;
        }
    }
    return $tel;
}

// --- LISTER (admin seulement) ---
if ($method === 'GET') {
    $u = currentUser();
    if (!$u || $u['role'] !== 'admin') jsonError('Accès refusé.', 403);
    $stmt = $pdo->query("SELECT * FROM abonnes ORDER BY id DESC");
    jsonSuccess(['data' => $stmt->fetchAll()]);
}

// --- INSCRIPTION (public) ---
if ($method === 'POST') {
    $d = body();
    $tel = normaliserTelephone($d['telephone'] ?? '');
    $nom = trim($d['nom'] ?? '');

    if (!preg_match('/^\+\d{9,15}$/', $tel)) {
        jsonError('Numéro invalide. Format attendu : +243XXXXXXXXX');
    }

    // Déjà abonné ?
    $stmt = $pdo->prepare("SELECT * FROM abonnes WHERE telephone = ?");
    $stmt->execute([$tel]);
    $existant = $stmt->fetch();

    if ($existant && $existant['statut'] === 'confirme') {
        jsonError('Ce numéro est déjà abonné.');
    }

    // Génère un code d'accusé unique
    $code = 'ALV-' . strtoupper(substr(bin2hex(random_bytes(3)), 0, 6));

    if ($existant) {
        // Ré-envoi du code
        $pdo->prepare("UPDATE abonnes SET code_accuse = ?, nom = ?, statut = 'en_attente' WHERE id = ?")
            ->execute([$code, $nom, $existant['id']]);
    } else {
        $pdo->prepare("INSERT INTO abonnes (telephone, nom, code_accuse) VALUES (?, ?, ?)")
            ->execute([$tel, $nom, $code]);
    }

    // Lien WhatsApp pré-rempli pour que l'utilisateur envoie le code au bot/numéro admin
    $message = "Bonjour ALIEVINO, je souhaite m'abonner. Mon code : $code";
    $waLink = "https://wa.me/243995809432?text=" . rawurlencode($message);

    jsonSuccess([
        'code'    => $code,
        'wa_link' => $waLink,
        'message' => "Envoyez ce code via WhatsApp pour confirmer votre abonnement."
    ]);
}

// --- CONFIRMATION PAR CODE ---
if ($method === 'PUT') {
    $d = body();
    $tel  = normaliserTelephone($d['telephone'] ?? '');
    $code = strtoupper(trim($d['code'] ?? ''));

    if (!$tel || !$code) jsonError('Numéro et code requis.');

    $stmt = $pdo->prepare("SELECT * FROM abonnes WHERE telephone = ? AND code_accuse = ? AND statut = 'en_attente'");
    $stmt->execute([$tel, $code]);
    $abo = $stmt->fetch();

    if (!$abo) jsonError('Code invalide ou déjà utilisé.');

    $pdo->prepare("UPDATE abonnes SET statut = 'confirme', date_confirmation = NOW() WHERE id = ?")
        ->execute([$abo['id']]);

    jsonSuccess(['message' => 'Abonnement confirmé ✅']);
}

// --- DÉSABONNEMENT ---
if ($method === 'DELETE') {
    $u = currentUser();
    if (!$u || $u['role'] !== 'admin') jsonError('Accès refusé.', 403);
    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonError('ID manquant.');
    $pdo->prepare("UPDATE abonnes SET statut = 'desabonne' WHERE id = ?")->execute([$id]);
    jsonSuccess();
}

jsonError('Méthode non autorisée.', 405);