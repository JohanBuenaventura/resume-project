<?php
require __DIR__ . '/../utils/helpers.php';
require_admin(); // Secure the endpoint

$data = json_body();

if (empty($data['name'])) {
    json_out(['error' => 'Name is required'], 400);
}

// Added 'layout' to match the updated CMS PROFILE_FIELDS array
$fields = ['name', 'title', 'about', 'email', 'phone', 'github', 'linkedin', 'core_skills', 'location', 'photo_url', 'resume_url', 'layout'];
$params = [];

foreach ($fields as $f) {
    $params[":$f"] = $data[$f] ?? null;
}

try {
    $exists = $pdo->query("SELECT id FROM profile LIMIT 1")->fetchColumn();

    if ($exists) {
        // Build "name = :name, title = :title..."
        $set = implode(', ', array_map(fn($f) => "$f = :$f", $fields));
        $params[':id'] = $exists;
        $stmt = $pdo->prepare("UPDATE profile SET $set WHERE id = :id");
    } else {
        // Build INSERT query
        $cols = implode(', ', $fields);
        $vals = implode(', ', array_keys($params));
        $stmt = $pdo->prepare("INSERT INTO profile ($cols) VALUES ($vals)");
    }

    $stmt->execute($params);
    touch_profile($pdo); // Trigger live sync
    json_out(['success' => true, 'message' => 'Profile updated successfully']);

} catch (PDOException $e) {
    json_out(['error' => "Database error: " . $e->getMessage()], 500);
}
?>