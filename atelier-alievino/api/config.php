<?php
// On désactive l'affichage des erreurs HTML pour avoir du JSON propre
ini_set('display_errors', 0);
error_reporting(E_ALL);

define('DB_HOST', 'localhost');
define('DB_NAME', 'alievino_db');
define('DB_USER', 'root');
define('DB_PASS', ''); 

// Démarrage de session compatible vieilles versions
if (session_id() == '') {
    @session_start();
}

// En-tête JSON
header('Content-Type: application/json; charset=utf-8');

function getPDO() {
    static $pdo = null;
    if ($pdo === null) {
        try {
            $pdo = new PDO(
                "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8",
                DB_USER, DB_PASS,
                array(PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC)
            );
        } catch (PDOException $e) {
            echo json_encode(array('success' => false, 'error' => 'Erreur BDD : ' . $e->getMessage()));
            exit;
        }
    }
    return $pdo;
}

function jsonResponse($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

function jsonError($message, $code = 400) {
    jsonResponse(array('success' => false, 'error' => $message), $code);
}

function jsonSuccess($data = array()) {
    jsonResponse(array_merge(array('success' => true), $data));
}

function body() {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : $_POST;
}

function currentUser() {
    return isset($_SESSION['user']) ? $_SESSION['user'] : null;
}

function logAction($action, $table = null, $recordId = null, $details = null) {
    try {
        $user = currentUser();
        $pdo = getPDO();
        $stmt = $pdo->prepare("INSERT INTO historique_logs (id_utilisateur, action, table_concernee, id_enregistrement, details, adresse_ip) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute(array(
            isset($user['id']) ? $user['id'] : null, 
            $action, $table, $recordId, $details, 
            isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : ''
        ));
    } catch (Exception $e) {}
}

// Gestion de l'upload d'images
function saveUpload($fileKey = 'image') {
    if (empty($_FILES[$fileKey]) || $_FILES[$fileKey]['error'] !== UPLOAD_ERR_OK) {
        return null;
    }
    $file = $_FILES[$fileKey];
    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    $allowed = array('jpg', 'jpeg', 'png', 'gif', 'webp');
    
    if (!in_array($ext, $allowed)) {
        return null;
    }
    
    $uploadDir = __DIR__ . '/../uploads/';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0755, true);
    }
    
    $filename = uniqid('img_') . '.' . $ext;
    if (move_uploaded_file($file['tmp_name'], $uploadDir . $filename)) {
        return 'uploads/' . $filename;
    }
    return null;
}