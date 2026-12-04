<?php
// test_auth.php
error_reporting(E_ALL);
ini_set('display_errors', 1);

require __DIR__ . '/api/config.php';

echo "✅ Le fichier config.php est OK.<br>";

try {
    $pdo = getPDO();
    echo "✅ La base de données est connectée.<br>";
    
    $stmt = $pdo->query("SELECT * FROM utilisateurs LIMIT 1");
    $user = $stmt->fetch();
    
    if ($user) {
        echo "✅ La table 'utilisateurs' existe et contient des données.<br>";
        echo "Email trouvé : " . $user['email'];
    } else {
        echo "❌ La table est vide, ajoutez un utilisateur dans phpMyAdmin.";
    }
} catch (Exception $e) {
    echo "❌ Erreur : " . $e->getMessage();
}