<?php
session_start();

$host = '127.0.0.1';
$db   = 'resume_project'; 
$user = 'root';$pass = '';

$error = ''; 

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8", $user, $pass);$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("SYS.ERR: Datastore connection failed - " . $e->getMessage());
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username =$_POST['username'] ?? '';
    $password =$_POST['password'] ?? '';

    $stmt =$pdo->prepare("SELECT password_hash FROM admins WHERE username = :username");
    $stmt->execute([':username' =>$username]);
    $adminUser =$stmt->fetch();

    if ($adminUser && password_verify($password, $adminUser['password_hash'])) {$_SESSION['admin_logged_in'] = true;
        $_SESSION['username'] =$username;
        
        header("Location: index.php");
        exit;
    } else {
        $error = "SYS.ERR: Invalid credentials provided.";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>SYS.AUTH // GATEWAY</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .login-box { 
            max-width: 420px; 
            margin: 12vh auto; 
        }
        .sys-logo {
            font-family: var(--font-mono);
            color: var(--accent-primary);
            font-size: 0.9rem;
            letter-spacing: 0.1em;
            margin-bottom: 0.5rem;
            display: block;
        }
        .cms-card {
            border-top: 3px solid var(--accent-primary);
        }
    </style>
</head>
<body>
    <div class="cms-wrapper login-box">
        <section class="cms-card card">
            <span class="sys-logo">SYS.INIT // v2.0</span>
            <h2 style="font-family: var(--font-mono); font-size: 1.5rem; margin-bottom: 2rem;">AUTH_GATEWAY</h2>
            
            <?php if ($error) echo "<p class='error' style='font-family: var(--font-mono);'>$error</p>"; ?>
            
            <form method="POST" action="login.php">
                <div class="form-group">
                    <label style="font-family: var(--font-mono);">[PARAM: SYS.USER]</label>
                    <input type="text" name="username" placeholder="Enter root designation" required autofocus>
                </div>
                <div class="form-group">
                    <label style="font-family: var(--font-mono);">[PARAM: SYS.KEY]</label>
                    <input type="password" name="password" placeholder="••••••••" required>
                </div>
                <button type="submit" style="width: 100%; margin-top: 1rem; font-family: var(--font-mono);">[ INITIATE_SESSION ]</button>
            </form>
        </section>
    </div>
</body>
</html>