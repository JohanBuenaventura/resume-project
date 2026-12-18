<?php
require __DIR__ . '/../utils/helpers.php';
require_admin(); // Secure the endpoint

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_out(['error' => 'POST only'], 405);
}

if (!isset($_FILES['photo']) || $_FILES['photo']['error'] !== UPLOAD_ERR_OK) {
    json_out(['error' => 'No file uploaded or upload error.'], 400);
}

$file = $_FILES['photo'];
$allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

if (!in_array($file['type'], $allowedTypes)) {
    json_out(['error' => 'Invalid file type. Only JPG, PNG, WEBP, and GIF are allowed.'], 400);
}

// Ensure the uploads directory exists
$uploadDir = __DIR__ . '/../../public/uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Generate a unique filename so browsers don't cache old photos
$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = 'profile_' . time() . '.' . $extension;
$destination = $uploadDir . $filename;

if (move_uploaded_file($file['tmp_name'], $destination)) {
    // Return the relative path for the frontend (e.g., 'uploads/profile_123.jpg')
    json_out(['success' => true, 'path' => 'uploads/' . $filename]);
} else {
    json_out(['error' => 'Failed to save file to server.'], 500);
}
?>