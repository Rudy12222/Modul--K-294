<?php

// Controller für alles rund um Produkte
class ProductController
{
    // Zeigt die Liste aller Produkte an
    public function list(): void
    {
        // Lädt die View mit der Produkt Tabelle
        require __DIR__ . '/../views/products-list.php';
    }

    // Zeigt das Formular zum Erstellen und Bearbeiten eines Produkts
    public function showForm(): void
    {
        // Lädt die View mit dem Produkt Formular
        require __DIR__ . '/../views/product-form.php';
    }
}
