<?php
$host = '127.0.0.1';
$db   = 'resume_project'; 
$user = 'root';
$pass = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // 1. Create the table if it doesn't exist
    $pdo->exec("CREATE TABLE IF NOT EXISTS admins (
        id INT PRIMARY KEY AUTO_INCREMENT,
        username VARCHAR(50) UNIQUE,
        password_hash VARCHAR(255)
    )");

    // 2. Delete the old admin user if it exists so we can start fresh
    $pdo->exec("DELETE FROM admins WHERE username = 'admin'");

    // 3. Create the new hash for the password 'admin123'
    $password = 'admin123';
    $hash = password_hash($password, PASSWORD_DEFAULT);

    // 4. Insert the new admin user
    $stmt = $pdo->prepare("INSERT INTO admins (username, password_hash) VALUES (:username, :hash)");
    $stmt->execute([
        ':username' => 'admin',
        ':hash' => $hash
    ]);

    echo "<h1>Success!</h1>";
    echo "<p>Admin account created. You can now log in.</p>";
    echo "<p><strong>Username:</strong> admin</p>";
    echo "<p><strong>Password:</strong> admin123</p>";
    echo "<br><a href='login.php'>Go to Login Page</a>";

} catch (PDOException $e) {
    die("Database error: " . $e->getMessage());
}
?>