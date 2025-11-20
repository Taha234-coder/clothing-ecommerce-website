<?php
include 'db.php';

$result = $conn->query("SELECT id, product, price FROM cart_items ORDER BY id DESC");

$items = [];
while ($row = $result->fetch_assoc()) {
    $items[] = [
        'id' => $row['id'],               // ✅ Add this line
        'product' => $row['product'],
        'price' => $row['price']
    ];
}

echo json_encode($items);
?>
