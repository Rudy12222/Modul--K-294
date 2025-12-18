<!doctype html>
<html lang="de">
<head>
    <meta charset="utf-8">
    <title>Produkte</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<header>
    <!-- Titel der Seite -->
    <h1>Produkte</h1>

    <!-- Navigation oben -->
    <nav>
        <!-- Button zum Erstellen eines neuen Produkts -->
        <button id="newProductBtn">Neues Produkt</button>

        <!-- Link zur Kategorien Seite -->
        <a href="index.php?page=categories">Kategorien</a>

        <!-- Logout Button -->
        <button id="logoutBtn">Logout</button>
    </nav>
</header>

<main>
    <!-- Meldungen (Fehler oder Status) -->
    <p id="productsMessage"></p>

    <!-- Tabelle die per JavaScript mit Produkten gefüllt wird -->
    <table id="productsTable">
        <thead>
        <tr>
            <!-- SKU dient als eindeutige Produkt-ID -->
            <th>ID (SKU)</th>
            <th>Name</th>
            <th>Preis</th>
            <th>Kategorie</th>
            <th>Aktionen</th>
        </tr>
        </thead>
        <tbody>
        <!-- Produkt Zeilen werden dynamisch per JS eingefügt -->
        </tbody>
    </table>
</main>

<!-- JavaScript für Laden, Bearbeiten und Löschen von Produkten -->
<script src="assets/js/products.js"></script>
</body>
</html>
