<!-- cart-view.php -->
<?php
$conn = new mysqli("localhost", "root", "", "car_shop");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "SELECT * FROM cart_items";
$result = $conn->query($sql);

echo "<h1>🛒 Cart Items</h1>";

if ($result->num_rows > 0) {
    echo "<table border='1' cellpadding='10'>
            <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Price</th>
            </tr>";
    while($row = $result->fetch_assoc()) {
        echo "<tr>
                <td>".$row["id"]."</td>
                <td>".$row["product_name"]."</td>
                <td>".$row["price"]."</td>
              </tr>";
    }
    echo "</table>";
} else {
    echo "🛒 Cart is empty";
}

$conn->close();
?>
