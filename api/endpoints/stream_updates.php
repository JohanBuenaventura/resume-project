<?php
header('Content-Type: text/event-stream');
header('Cache-Control: no-cache');
header('Connection: keep-alive');
// Prevents buffering issues in PHP/Apache
while (ob_get_level() > 0) ob_end_flush();

require '../config/database.php';

$last_time = time();

while (true) {
    // Check the latest update timestamp
    $stmt = $pdo->query("SELECT MAX(last_updated) as latest FROM profile");
    $result = $stmt->fetch();
    $latest_db_time = strtotime($result['latest']);

    if ($latest_db_time > $last_time) {
        // Database changed! Tell the frontend to reload.
        echo "data: update_detected\n\n";
        flush();
        $last_time = $latest_db_time;
    }
    
    // Check every 2 seconds to reduce server load
    sleep(2); 
}
?>