<?php
include 'db.php'; // Reuse the database connection

$data = json_decode(file_get_contents("php://input"), true);

$product = $data['product'] ?? '';
$price = $data['price'] ?? '';

if ($product && $price) {
    $stmt = $conn->prepare("INSERT INTO cart_items (product, price) VALUES (?, ?)");
    $stmt->bind_param("ss", $product, $price);

    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Added to cart']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Database insert error']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid data']);
}
?>
