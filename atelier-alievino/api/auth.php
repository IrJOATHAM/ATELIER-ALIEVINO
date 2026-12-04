<?php
// On active les erreurs pour voir ce qui se passe si ça plante
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Connexion directe à la BDD (sans passer par config.php pour éviter les conflits)
$host = 'localhost';
$dbname = 'alievino_db';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(array('success' => false, 'error' => 'Erreur BDD: ' . $e->getMessage()));
    exit;
}

$action = isset($_GET['action']) ? $_GET['action'] : '';

if ($action === 'login') {
    // On lit les données envoyées par le formulaire
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    
    $email = isset($data['email']) ? trim($data['email']) : '';
    $password = isset($data['password']) ? $data['password'] : '';
    $role = isset($data['role']) ? $data['role'] : '';

    // On cherche l'utilisateur
    $stmt = $pdo->prepare("SELECT * FROM utilisateurs WHERE email = ? LIMIT 1");
    $stmt->execute(array($email));
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode(array('success' => false, 'error' => 'Email introuvable.'));
        exit;
    }

    // Vérification du mot de passe (en clair)
    if ($password !== $user['mot_de_passe']) {
        echo json_encode(array('success' => false, 'error' => 'Mot de passe incorrect.'));
        exit;
    }

    // Vérification du rôle
    if ($role !== $user['role']) {
        echo json_encode(array('success' => false, 'error' => 'Rôle incorrect.'));
        exit;
    }

    // Succès : on démarre la session
    session_start();
    $_SESSION['user'] = array(
        'id' => $user['id'],
        'nom' => $user['prenom'] . ' ' . $user['nom'],
        'email' => $user['email'],
        'role' => $user['role']
    );

    echo json_encode(array('success' => true, 'user' => $_SESSION['user']));
    exit;
}

if ($action === 'me') {
    session_start();
    if (isset($_SESSION['user'])) {
        echo json_encode(array('success' => true, 'user' => $_SESSION['user']));
    } else {
        echo json_encode(array('success' => false, 'error' => 'Non authentifié'));
    }
    exit;
}

if ($action === 'logout') {
    session_start();
    session_destroy();
    echo json_encode(array('success' => true));
    exit;
}

echo json_encode(array('success' => false, 'error' => 'Action inconnue'));