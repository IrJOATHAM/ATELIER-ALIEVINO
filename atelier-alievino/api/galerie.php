<?php
ini_set('display_errors', 1); error_reporting(E_ALL);
$host = 'localhost'; $dbname = 'alievino_db'; $user = 'root'; $pass = '';
try { $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass); $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION); } 
catch (PDOException $e) { echo json_encode(array('success' => false, 'error' => 'Erreur BDD')); exit; }

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM galerie WHERE actif = 1 ORDER BY ordre_affichage ASC, id DESC");
    echo json_encode(array('success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC))); exit;
}
if ($method === 'POST') {
    $titre = $_POST['titre']; $sous_titre = $_POST['sous_titre']; $description = $_POST['description']; $details = $_POST['details'];
    $image_url = null;
    if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
        $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
        $filename = 'gal_' . time() . '.' . $ext;
        $uploadDir = __DIR__ . '/../uploads/';
        if (move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $filename)) $image_url = 'uploads/' . $filename;
    }
    $stmt = $pdo->prepare("INSERT INTO galerie (titre, sous_titre, description, details, image_url) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute(array($titre, $sous_titre, $description, $details, $image_url));
    echo json_encode(array('success' => true)); exit;
}
if ($method === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare("UPDATE galerie SET titre = ?, sous_titre = ?, description = ?, details = ? WHERE id = ?");
    $stmt->execute(array($data['titre'], $data['sous_titre'], $data['description'], $data['details'], $data['id']));
    echo json_encode(array('success' => true)); exit;
}
if ($method === 'DELETE') {
    $pdo->prepare("UPDATE galerie SET actif = 0 WHERE id = ?")->execute(array((int)$_GET['id'])); 
    echo json_encode(array('success' => true)); exit;
}