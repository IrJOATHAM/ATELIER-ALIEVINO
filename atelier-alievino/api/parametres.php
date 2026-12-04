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

// --- LIRE LES PARAMETRES ---
if ($method === 'GET') {
    try {
        $stmt = $pdo->query("SELECT * FROM parametres LIMIT 1");
        $data = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$data) {
            // Si la table est vide, on crée une ligne par défaut
            $pdo->exec("INSERT INTO parametres (nom_proprietaire, texte_presentation) VALUES ('ALIEVINO', 'Bienvenue')");
            $stmt = $pdo->query("SELECT * FROM parametres LIMIT 1");
            $data = $stmt->fetch(PDO::FETCH_ASSOC);
        }
        
        echo json_encode(array('success' => true, 'data' => $data));
    } catch (Exception $e) {
        echo json_encode(array('success' => false, 'error' => 'La table parametres n\'existe pas.'));
    }
    exit;
}

// --- METTRE A JOUR ---
if ($method === 'POST') {
    $nom = isset($_POST['nom_proprietaire']) ? trim($_POST['nom_proprietaire']) : '';
    $texte = isset($_POST['texte_presentation']) ? trim($_POST['texte_presentation']) : '';
    
    // AJOUT : Récupération du texte défilant
    $texte_defilant = isset($_POST['texte_defilant']) ? trim($_POST['texte_defilant']) : '';
    
    $image_url = null;
    if (isset($_FILES['image']) && $_FILES['image']['error'] === 0) {
        $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
        $allowed = array('jpg', 'jpeg', 'png', 'gif');
        if (in_array($ext, $allowed)) {
            $uploadDir = __DIR__ . '/../uploads/';
            if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);
            $filename = uniqid('owner_') . '.' . $ext;
            if (move_uploaded_file($_FILES['image']['tmp_name'], $uploadDir . $filename)) {
                $image_url = 'uploads/' . $filename;
            }
        }
    }

    try {
        if ($image_url) {
            // AJOUT : Mise à jour avec l'image et le texte défilant
            $stmt = $pdo->prepare("UPDATE parametres SET nom_proprietaire = ?, texte_presentation = ?, texte_defilant = ?, image_url = ? WHERE id = 1");
            $stmt->execute(array($nom, $texte, $texte_defilant, $image_url));
        } else {
            // AJOUT : Mise à jour sans l'image, mais avec le texte défilant
            $stmt = $pdo->prepare("UPDATE parametres SET nom_proprietaire = ?, texte_presentation = ?, texte_defilant = ? WHERE id = 1");
            $stmt->execute(array($nom, $texte, $texte_defilant));
        }
        echo json_encode(array('success' => true));
    } catch (Exception $e) {
        echo json_encode(array('success' => false, 'error' => 'Erreur d\'enregistrement : ' . $e->getMessage()));
    }
    exit;
}

echo json_encode(array('success' => false, 'error' => 'Methode non autorisee.'));
?>