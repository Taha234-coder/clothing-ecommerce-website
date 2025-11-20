Clothing Store Website

A modern, responsive clothing e-commerce website built with HTML, CSS, JavaScript, PHP, and MySQL.
Includes a dynamic Add-to-Cart system, AJAX contact form, dark mode, popups, and a smooth UI experience.
Frontend

Fully responsive clothing store UI

Hero slider

Product zoom effect

Add to Cart button with animated popup

Dynamic cart panel (opens when cart icon clicked)

Search bar toggle

Review/feedback slider

Dark mode support

Newsletter popup

Smooth transitions & modern UI design
Backend (PHP + MySQL)

Save items to database when Add to Cart is clicked

Load cart items dynamically from DB

AJAX-based contact form

Server-side validation & message handling

MySQL-powered product handling

🛠 Technologies Used

HTML5

CSS3

JavaScript (ES6)

PHP

MySQL
Installation Guide
1️⃣ Clone the Project
git clone https://github.com/your-username/
Add it to XAMPP/WAMP

Move folder to:

htdocs/   (XAMPP)
www/      (WAMP)
Create Database

Create a database (example):

CREATE DATABASE clothstore;


Import your SQL file if available.

4️⃣ Update PHP Config

Inside PHP files, update:
$host = "localhost";
$user = "root";
$pass = "";
$db   = "clothstore";
Add to Cart System

Add to Cart → store in MySQL

Cart icon opens a dynamic right-side panel

Products load instantly from DB

Clean popup animation after adding

📌 Notes

Make sure Apache & MySQL are running

Link zaz.js properly

Ensure all PHP files have correct paths