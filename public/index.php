<?php
// Fehler anzeigen (wird dann später gelöscht weil ich es nur brauche für die entwicklugn)
ini_set('display_errors', '1');
error_reporting(E_ALL);

// Basisverzeichnis (zum hauptverzeichnis)
$baseDir = dirname(__DIR__);

// Controller einbinden
require_once $baseDir . '/app/controllers/AuthController.php';
require_once $baseDir . '/app/controllers/ProductController.php';
require_once $baseDir . '/app/controllers/CategoryController.php';

// Das holt URL
$page = $_GET['page'] ?? 'login';
$page = trim((string)$page);

// Controller erstellen
$authController     = new AuthController();
$productController  = new ProductController();
$categoryController = new CategoryController();

// Was wird angezeigt   
switch ($page) {
    case 'login':
        $authController->showLogin();
        break;

    case 'products':
        $productController->list();
        break;

    case 'product-form':
        $productController->showForm();
        break;

    case 'categories':
        $categoryController->list();
        break;

    case 'category-form':
        $categoryController->showForm();
        break;

    default:
        echo 'Seite nicht gefunden.';
}
