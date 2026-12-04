<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

$host = 'localhost'; $dbname = 'alievino_db'; $user = 'root'; $pass = '';
try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(array('success' => false, 'error' => 'Erreur BDD : ' . $e->getMessage())); exit;
}

$method = $_SERVER['REQUEST_METHOD'];

// --- LISTER ---
if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM formations WHERE actif = 1 ORDER BY id DESC");
    $res = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($res as $key => $r) {
        $stmtP = $pdo->prepare("SELECT image_url FROM realisations_photos WHERE id_realisation = ?");
        $stmtP->execute(array($r['id']));
        $res[$key]['photos'] = $stmtP->fetchAll(PDO::FETCH_COLUMN);
    }
    echo json_encode(array('success' => true, 'data' => $res)); exit;
}

// --- AJOUTER ---
if ($method === 'POST') {
    $titre = isset($_POST['titre']) ? $_POST['titre'] : (isset($_GET['titre']) ? urldecode($_GET['titre']) : '');
    $description = isset($_POST['description']) ? $_POST['description'] : (isset($_GET['description']) ? urldecode($_GET['description']) : '');
    
    if (empty($titre)) { echo json_encode(array('success' => false, 'error' => 'Le titre est requis.')); exit; }

    // On s'assure que le dossier uploads existe
    $uploadDir = __DIR__ . '/../uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }

    // On vérifie que le dossier est accessible en écriture
    if (!is_writable($uploadDir)) {
        echo json_encode(array('success' => false, 'error' => 'Le dossier uploads n\'est pas accessible en écriture.')); exit;
    }

    $image_url = null;
    if (isset($_FILES['photo_principale']) && $_FILES['photo_principale']['error'] === 0) {
        // On crée un nom de fichier ultra propre (sans espaces, sans tirets bizarres)
        $ext = strtolower(pathinfo($_FILES['photo_principale']['name'], PATHINFO_EXTENSION));
        if(empty($ext)) $ext = 'jpg'; // sécurité
        
        $filename = 'real_' . time() . '.' . $ext;
        $destination = $uploadDir . $filename;

        if (move_uploaded_file($_FILES['photo_principale']['tmp_name'], $destination)) {
            $image_url = 'uploads/' . $filename;
        } else {
            echo json_encode(array('success' => false, 'error' => 'Erreur de déplacement. Vérifiez les permissions du dossier uploads.')); exit;
        }
    } else {
        echo json_encode(array('success' => false, 'error' => 'Aucun fichier reçu ou erreur d\'upload.')); exit;
    }

    $stmt = $pdo->prepare("INSERT INTO formations (titre, description, photo_principale) VALUES (?, ?, ?)");
    $stmt->execute(array($titre, $description, $image_url));
    $newId = $pdo->lastInsertId();

    // --- PHOTOS DU GROUPE ---
    if (isset($_FILES['photos_groupe']) && !empty($_FILES['photos_groupe']['name'][0])) {
        $total = count($_FILES['photos_groupe']['name']);
        for ($i = 0; $i < $total; $i++) {
            if ($_FILES['photos_groupe']['error'][$i] === 0) {
                $ext = strtolower(pathinfo($_FILES['photos_groupe']['name'][$i], PATHINFO_EXTENSION));
                if(empty($ext)) $ext = 'jpg';
                
                $filename = 'real_gal_' . time() . '_' . $i . '.' . $ext;
                $destination = $uploadDir . $filename;
                
                if (move_uploaded_file($_FILES['photos_groupe']['tmp_name'][$i], $destination)) {
                    $pdo->prepare("INSERT INTO realisations_photos (id_realisation, image_url) VALUES (?, ?)")->execute(array($newId, 'uploads/' . $filename));
                }
            }
        }
    }

    echo json_encode(array('success' => true)); exit;
}

// --- MODIFIER (PUT) ---
if ($method === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = isset($data['id']) ? (int)$data['id'] : 0;
    $titre = isset($data['titre']) ? $data['titre'] : '';
    $description = isset($data['description']) ? $data['description'] : '';
    if (!$id || empty($titre)) { echo json_encode(array('success' => false, 'error' => 'Données invalides.')); exit; }
    $stmt = $pdo->prepare("UPDATE formations SET titre = ?, description = ? WHERE id = ?");
    $stmt->execute(array($titre, $description, $id));
    echo json_encode(array('success' => true)); exit;
}

// --- SUPPRIMER (DELETE) ---
if ($method === 'DELETE') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id) { $pdo->prepare("UPDATE formations SET actif = 0 WHERE id = ?")->execute(array($id)); echo json_encode(array('success' => true)); }
    exit;
}