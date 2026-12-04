<?php
require 'config.php';
session_start();
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';
$role = $data['role'] ?? '';

$pdo = getPDO();
$stmt = $pdo->prepare("SELECT * FROM utilisateurs WHERE email = ? AND actif = 1");
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user || !password_verify($password, $user['mot_de_passe'])) {
    jsonResponse(['error' => 'Identifiants incorrects'], 401);
}

if ($user['role'] !== $role) {
    jsonResponse(['error' => 'Rôle incorrect'], 401);
}

// Mise à jour dernière connexion
$pdo->prepare("UPDATE utilisateurs SET derniere_connexion = NOW() WHERE id = ?")->execute([$user['id']]);
logAction($user['id'], 'Connexion réussie');

// Session
$_SESSION['user'] = [
    'id' => $user['id'],
    'nom' => $user['prenom'] . ' ' . $user['nom'],
    'email' => $user['email'],
    'role' => $user['role']
];

jsonResponse(['success' => true, 'user' => $_SESSION['user']]);