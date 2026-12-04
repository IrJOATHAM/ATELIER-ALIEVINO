<?php
require __DIR__ . '/config.php';

$pdo = getPDO();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $user = currentUser();
    $sql = "SELECT q.*, p.nom AS produit_nom, u.prenom AS user_prenom, u.nom AS user_nom FROM questions q LEFT JOIN produits p ON p.id = q.id_produit LEFT JOIN utilisateurs u ON u.id = q.id_utilisateur";
    
    if ($user && in_array($user['role'], array('admin', 'direction_technique'))) {
        $sql .= " ORDER BY q.id DESC";
        $stmt = $pdo->query($sql);
    } elseif ($user) {
        $sql .= " WHERE q.id_utilisateur = ? ORDER BY q.id DESC";
        $stmt = $pdo->prepare($sql);
        $stmt->execute(array($user['id']));
    } else {
        $sql .= " WHERE q.statut = 'repondue' ORDER BY q.id DESC";
        $stmt = $pdo->query($sql);
    }
    echo json_encode(array('success' => true, 'data' => $stmt->fetchAll()));
    exit;
}

if ($method === 'POST') {
    $user = currentUser();
    if (!$user) jsonError('Connectez-vous pour poser une question.', 401);
    
    $d = body();
    $question = isset($d['question']) ? trim($d['question']) : '';
    $id_produit = isset($d['id_produit']) ? (int)$d['id_produit'] : 0;
    
    if (!$question) jsonError('Question vide.');

    $pdo->prepare("INSERT INTO questions (id_produit, id_utilisateur, question) VALUES (?, ?, ?)")->execute(array($id_produit ?: null, $user['id'], $question));
    logAction('Nouvelle question', 'questions', $pdo->lastInsertId(), substr($question, 0, 100));
    jsonSuccess();
}

if ($method === 'PUT') {
    $user = currentUser();
    if (!$user || !in_array($user['role'], array('admin', 'direction_technique'))) jsonError('Accès refusé.');
    
    $d = body();
    $id = isset($d['id']) ? (int)$d['id'] : 0;
    $reponse = isset($d['reponse']) ? trim($d['reponse']) : '';
    
    if (!$id || !$reponse) jsonError('ID et réponse requis.');

    $pdo->prepare("UPDATE questions SET reponse = ?, id_repondeur = ?, statut = 'repondue', date_reponse = NOW() WHERE id = ?")->execute(array($reponse, $user['id'], $id));
    logAction('Réponse question', 'questions', $id, substr($reponse, 0, 100));
    jsonSuccess();
}