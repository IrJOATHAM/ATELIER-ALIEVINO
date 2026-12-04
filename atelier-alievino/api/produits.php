<?php
ini_set('display_errors', 1); error_reporting(E_ALL);
$host = 'localhost'; $dbname = 'alievino_db'; $user = 'root'; $pass = '';
try { $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass); $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION); } 
catch (PDOException $e) { echo json_encode(array('success' => false, 'error' => 'Erreur BDD')); exit; }

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM produits WHERE actif = 1 ORDER BY id DESC");
    echo json_encode(array('success' => true, 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC))); exit;
}
if ($method === 'POST') {
    $nom = $_POST['nom']; $description = $_POST['description']; $categorie = $_POST['categorie'];
    $prix = (float)$_POST['prix']; $stock = (int)$_POST['stock'];
    $image_url = null;
    if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
        $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
        $filename = 'prod_' . time() . '.' . $ext;
        $uploadDir = __DIR__ . '/../uploads/';
        if (move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $filename)) $image_url = 'uploads/' . $filename;
    }
    $stmt = $pdo->prepare("INSERT INTO produits (nom, description, image_url, prix, stock, categorie) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute(array($nom, $description, $image_url, $prix, $stock, $categorie));
    echo json_encode(array('success' => true)); exit;
}
if ($method === 'PUT') {
    $data = json_decode(file_get_contents('php://input'), true);
    $stmt = $pdo->prepare("UPDATE produits SET nom = ?, description = ?, prix = ?, stock = ?, categorie = ? WHERE id = ?");
    $stmt->execute(array($data['nom'], $data['description'], $data['prix'], $data['stock'], $data['categorie'], $data['id']));
    echo json_encode(array('success' => true)); exit;
}
if ($method === 'DELETE') {
    $pdo->prepare("UPDATE produits SET actif = 0 WHERE id = ?")->execute(array((int)$_GET['id'])); 
    echo json_encode(array('success' => true)); exit;
}