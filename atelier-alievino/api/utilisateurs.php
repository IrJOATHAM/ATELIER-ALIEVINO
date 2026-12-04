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

// LISTER
if ($method === 'GET') {
    $stmt = $pdo->query("SELECT id, nom, prenom, email, telephone, role, actif FROM utilisateurs ORDER BY id ASC");
    echo json_encode(array('success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC)));
    exit;
}

// AJOUTER
if ($method === 'POST') {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    
    $nom = isset($data['nom']) ? trim($data['nom']) : '';
    $prenom = isset($data['prenom']) ? trim($data['prenom']) : '';
    $email = isset($data['email']) ? trim($data['email']) : '';
    $password = isset($data['mot_de_passe']) ? $data['mot_de_passe'] : '';
    $role = isset($data['role']) ? $data['role'] : 'visiteur';
    $telephone = isset($data['telephone']) ? trim($data['telephone']) : '';

    if (!$nom || !$prenom || !$email || !$password) {
        echo json_encode(array('success' => false, 'error' => 'Champs obligatoires manquants.'));
        exit;
    }

    // On insere en clair pour eviter les bugs de WAMP
    $stmt = $pdo->prepare("INSERT INTO utilisateurs (nom, prenom, email, mot_de_passe, telephone, role, actif) VALUES (?, ?, ?, ?, ?, ?, 1)");
    $stmt->execute(array($nom, $prenom, $email, $password, $telephone, $role));
    
    echo json_encode(array('success' => true));
    exit;
}

// SUPPRIMER
if ($method === 'DELETE') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    if ($id) {
        $pdo->prepare("UPDATE utilisateurs SET actif = 0 WHERE id = ?")->execute(array($id));
        echo json_encode(array('success' => true));
    } else {
        echo json_encode(array('success' => false, 'error' => 'ID manquant.'));
    }
    exit;
}
echo json_encode(array('success' => false, 'error' => 'Methode non autorisee.'));