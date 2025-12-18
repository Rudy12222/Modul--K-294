<?php

// Controller für alles rund um Kategorien
class CategoryController
{
    // Zeigt die Liste von denn Kategorien an
    public function list(): void
    {
        // Lädt die View mit der Kategorien Tabelle
        require __DIR__ . '/../views/categories-list.php';
    }

    // Zeigt das Formular zum Erstellen und Bearbeiten von Kategorie
    public function showForm(): void
    {
        // Lädt die View mit dem Kategorien Formular
        require __DIR__ . '/../views/category-form.php';
    }
}
