<?php
require __DIR__ . '/../utils/helpers.php';
require_admin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_out(['error' => 'POST only'], 405);

// Strict Whitelist: Table => [Required Field, [All Allowed Fields]]
$sections = [
    'experiences'    => ['role',   ['company', 'role', 'tech_stack', 'description', 'start_date', 'end_date']],
    'education'      => ['school', ['school', 'degree', 'description', 'start_date', 'end_date']],
    'projects'       => ['title',  ['title', 'description', 'tech_stack', 'live_url', 'repo_url']],
    'certifications' => ['name',   ['name', 'issuer', 'issued_date', 'credential_url']],
    'languages'      => ['name',   ['name', 'proficiency']],
];

$in = json_body();
$table =$in['table'] ?? '';
$action =$in['action'] ?? '';
$id = (int)($in['id'] ?? 0);

if (!isset($sections[$table])) json_out(['error' => 'Unknown section'], 400);
[$required,$cols] = $sections[$table];

if ($action === 'delete') {$pdo->prepare("DELETE FROM `$table` WHERE id = ?")->execute([$id]);
} elseif ($action === 'add' || $action === 'update') {$vals = [];
    foreach ($cols as $c) {$v = trim((string)($in['data'][$c] ?? ''));
        $vals[$c] = $v === '' ? null : $v; 
    }
    if ($vals[$required] === null) json_out(['error' => "$required is required"], 422);

    if ($action === 'add') {$sql = 'INSERT INTO `' . $table . '` (`' . implode('`,`', $cols) . '`) VALUES ('
             . implode(',', array_fill(0, count($cols), '?')) . ')';$pdo->prepare($sql)->execute(array_values($vals));
    } else {
        $set = implode(',', array_map(fn($c) => "`$c` = ?", $cols));$pdo->prepare("UPDATE `$table` SET $set WHERE id = ?")->execute([...array_values($vals),$id]);
    }
} else {
    json_out(['error' => 'Unknown action'], 400);
}

touch_profile($pdo);
json_out(['ok' => true]);
?>