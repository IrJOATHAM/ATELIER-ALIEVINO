<?php
// On force l'affichage des erreurs pour voir si ça plante
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Connexion directe (sans passer par config.php pour éviter les conflits)
$host = 'localhost';
$dbname = 'alievino_db';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(array('success' => false, 'error' => 'Erreur BDD : ' . $e->getMessage()));
    exit;
}

// On démarre la session de manière compatible
if (session_id() == '') { @session_start(); }

$method = $_SERVER['REQUEST_METHOD'];

// --- AFFICHER L'HISTORIQUE ---
if ($method === 'GET') {
    $sql = "SELECT m.*, p.nom AS produit_nom 
            FROM mouvements_stock m 
            JOIN produits p ON p.id = m.id_produit 
            ORDER BY m.id DESC LIMIT 200";
    $stmt = $pdo->query($sql);
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(array('success' => true, 'data' => $data));
    exit;
}

// --- AJOUTER UN MOUVEMENT ---
if ($method === 'POST') {
    // On lit les données JSON
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);

    $id_produit = isset($data['id_produit']) ? (int)$data['id_produit'] : 0;
    $type       = isset($data['type_mouvement']) ? $data['type_mouvement'] : '';
    $quantite   = isset($data['quantite']) ? (int)$data['quantite'] : 0;
    $motif      = isset($data['motif']) ? $data['motif'] : '';

    if (!$id_produit || !$type || $quantite <= 0) {
        echo json_encode(array('success' => false, 'error' => 'Donnees invalides.'));
        exit;
    }

    // On recupere le produit
    $stmt = $pdo->prepare("SELECT * FROM produits WHERE id = ?");
    $stmt->execute(array($id_produit));
    $produit = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$produit) {
        echo json_encode(array('success' => false, 'error' => 'Produit introuvable.'));
        exit;
    }

    if ($type === 'sortie' && $produit['stock'] < $quantite) {
        echo json_encode(array('success' => false, 'error' => 'Stock insuffisant. Il reste ' . $produit['stock'] . ' unite(s).'));
        exit;
    }

    // Calcul du nouveau stock
    $newStock = ($type === 'entree') ? ($produit['stock'] + $quantite) : ($produit['stock'] - $quantite);

    // Mise a jour
    $pdo->prepare("UPDATE produits SET stock = ? WHERE id = ?")->execute(array($newStock, $id_produit));
    
    // On recupere l'id de l'utilisateur
    $userId = isset($_SESSION['user']['id']) ? $_SESSION['user']['id'] : null;

    // Insertion du mouvement
    $pdo->prepare("INSERT INTO mouvements_stock (id_produit, type_mouvement, quantite, motif, id_utilisateur) VALUES (?, ?, ?, ?, ?)")->execute(array($id_produit, $type, $quantite, $motif, $userId));

    echo json_encode(array('success' => true));
    exit;
}

echo json_encode(array('success' => false, 'error' => 'Methode non autorisee.'));