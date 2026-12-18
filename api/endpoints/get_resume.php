<?php
require __DIR__ . '/../utils/helpers.php';
header('Cache-Control: no-store');
header("Access-Control-Allow-Origin: *"); 

$all = fn(string $sql) => $pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

json_out([
    'profile'        => $pdo->query('SELECT * FROM profile LIMIT 1')->fetch(PDO::FETCH_ASSOC) ?: [],
    'experiences'    => $all('SELECT * FROM experiences ORDER BY start_date DESC, id DESC'),
    'education'      => $all('SELECT * FROM education ORDER BY start_date DESC, id DESC'),
    'projects'       => $all('SELECT * FROM projects ORDER BY id DESC'),
    'certifications' => $all('SELECT * FROM certifications ORDER BY issued_date DESC, id DESC'),
    'languages'      => $all('SELECT * FROM languages ORDER BY id ASC'), // <-- ADD THIS LINE
]);
?>