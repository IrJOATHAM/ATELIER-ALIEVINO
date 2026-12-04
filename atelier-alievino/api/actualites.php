<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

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

if (session_id() == '') { @session_start(); }
$method = $_SERVER['REQUEST_METHOD'];

// --- LISTER ---
if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM actualites WHERE publiee = 1 ORDER BY id DESC");
    echo json_encode(array('success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC)));
    exit;
}

// --- AJOUTER (Version WAMP compatible) ---
if ($method === 'POST') {
    // On lit le JSON
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    
    // Si le JSON a échoué, on regarde dans $_POST (au cas où)
    if (!$data) {
        $data = $_POST;
    }

    $titre = isset($data['titre']) ? $data['titre'] : '';
    $contenu = isset($data['contenu']) ? $data['contenu'] : '';
    
    // On récupère l'auteur (s'il est connecté)
    $auteur_id = isset($_SESSION['user']['id']) ? $_SESSION['user']['id'] : 1;

    if (empty($titre) || empty($contenu)) {
        echo json_encode(array('success' => false, 'error' => 'Le titre et le contenu sont requis.'));
        exit;
    }

    $stmt = $pdo->prepare("INSERT INTO actualites (titre, contenu, auteur_id, publiee) VALUES (?, ?, ?, 1)");
    $stmt->execute(array($titre, $contenu, $auteur_id));
    
    echo json_encode(array('success' => true));
    exit;
}

// --- SUPPRIMER ---
if ($method === 'DELETE') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id) {
        $pdo->prepare("DELETE FROM actualites WHERE id = ?")->execute(array($id));
        echo json_encode(array('success' => true));
    } else {
        echo json_encode(array('success' => false, 'error' => 'ID manquant.'));
    }
    exit;
}