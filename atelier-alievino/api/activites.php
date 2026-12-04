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

// --- LISTER TOUTES LES ACTIVITÉS ---
if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM activites WHERE actif = 1 ORDER BY id DESC");
    echo json_encode(array('success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC))); 
    exit;
}

// --- AJOUTER ---
if ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    if (!$data) $data = $_POST;
    
    $titre = isset($data['titre']) ? $data['titre'] : '';
    $description = isset($data['description']) ? $data['description'] : '';

    if (empty($titre)) {
        echo json_encode(array('success' => false, 'error' => 'Le titre est obligatoire.')); exit;
    }

    $stmt = $pdo->prepare("INSERT INTO activites (titre, description) VALUES (?, ?)");
    $stmt->execute(array($titre, $description));
    echo json_encode(array('success' => true)); exit;
}

// --- MODIFIER ---
if ($method === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);
    $id = isset($data['id']) ? (int)$data['id'] : 0;
    $titre = isset($data['titre']) ? $data['titre'] : '';
    $description = isset($data['description']) ? $data['description'] : '';

    if (!$id || empty($titre)) {
        echo json_encode(array('success' => false, 'error' => 'Données invalides.')); exit;
    }

    $stmt = $pdo->prepare("UPDATE activites SET titre = ?, description = ? WHERE id = ?");
    $stmt->execute(array($titre, $description, $id));
    echo json_encode(array('success' => true)); exit;
}

// --- SUPPRIMER ---
if ($method === 'DELETE') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id) {
        $pdo->prepare("UPDATE activites SET actif = 0 WHERE id = ?")->execute(array($id));
        echo json_encode(array('success' => true));
    }
    exit;
}