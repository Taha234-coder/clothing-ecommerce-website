<?php
$host = "localhost";
$username = "root";
$password = ""; // Leave blank if you're using XAMPP with no password
$database = "car_shop"; // Make sure this DB exists

$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
