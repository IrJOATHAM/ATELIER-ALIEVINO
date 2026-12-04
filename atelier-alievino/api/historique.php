<?php
require __DIR__ . '/config.php';
$pdo = getPDO();
$user = currentUser();

if (!$user || $user['role'] !== 'admin') jsonError('Accès refusé.', 403);
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->query("SELECT h.*, u.prenom, u.nom FROM historique_logs h LEFT JOIN utilisateurs u ON u.id = h.id_utilisateur ORDER BY h.id DESC LIMIT 200");
    echo json_encode(array('success' => true, 'data' => $stmt->fetchAll(), 'total' => $pdo->query("SELECT COUNT(*) FROM historique_logs")->fetchColumn()));
}