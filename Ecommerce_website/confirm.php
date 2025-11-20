<?php
// 1. Database connection
$host = "localhost";
$username = "root";  // Default for XAMPP
$password = "";      // Default is blank
$database = "mywebsite";  // Replace with your database name

$conn = mysqli_connect($host, $username, $password, $database);

if (!$conn) {
  die("Connection failed: " . mysqli_connect_error());
}

// 2. Get form data
$name = $_POST['name'];
$email = $_POST['email'];
$message = $_POST['message'];

// 3. Insert into table
$sql = "INSERT INTO contact_messages (name, email, message) VALUES ('$name', '$email', '$message')";

if (mysqli_query($conn, $sql)) {
  // ✅ Success: Show alert and redirect to your form page
  echo "<script>
          alert('✅ Message sent successfully!');
          window.location.href='contact-us.html'; // <-- yahan file ka sahi naam lagana
        </script>";
} else {
  // ❌ Error: Show error message
  echo "Error: " . mysqli_error($conn);
}

mysqli_close($conn);
?>
