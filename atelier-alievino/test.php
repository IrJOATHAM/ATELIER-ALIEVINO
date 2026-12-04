<?php
echo "<h1>Test de l'API ALIEVINO</h1>";

// Test 1 : PHP fonctionne ?
echo "<p>✅ PHP fonctionne.</p>";

// Test 2 : Connexion BDD
$host = 'localhost';
$dbname = 'alievino_db';
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    echo "<p>✅ Connexion à MySQL réussie (Base : $dbname).</p>";
} catch (PDOException $e) {
    die("<p>❌ Erreur de connexion MySQL : " . $e->getMessage() . "</p>");
}

// Test 3 : Table utilisateurs
try {
    $stmt = $pdo->query("SELECT * FROM utilisateurs");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    if (count($users) > 0) {
        echo "<p>✅ La table 'utilisateurs' contient " . count($users) . " utilisateur(s).</p>";
        echo "<ul>";
        foreach ($users as $u) {
            echo "<li><strong>Email :</strong> " . htmlspecialchars($u['email']) . " | <strong>Mot de passe en BDD :</strong> " . htmlspecialchars($u['mot_de_passe']) . "</li>";
        }
        echo "</ul>";
    } else {
        echo "<p>❌ La table 'utilisateurs' est vide.</p>";
    }
} catch (Exception $e) {
    echo "<p>❌ Erreur table utilisateurs : " . $e->getMessage() . "</p>";
}
?>