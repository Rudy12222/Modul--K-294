<!doctype html>
<html lang="de">
<head>
    <meta charset="utf-8">
    <title>Kategorien</title>
    <!-- Einfache globale CSS Datei einbinden -->
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<header>
    <!-- Titel und Navigation für den Kategorien Bereich -->
    <h1>Kategorien</h1>
    <nav>
        <!-- Button zum Erstellen einer neuen Kategorie -->
        <button id="newCategoryBtn">Neue Kategorie</button>
        <!-- Link zurück zur Produktübersicht -->
        <a href="index.php?page=products">Produkte</a>
        <!-- Logout Button -->
        <button id="logoutBtn">Logout</button>
    </nav>
</header>
...
<main>
    <!-- Hier werden Status- und Fehlermeldungen angezeigt -->
    <p id="categoriesMessage"></p>

    <!-- Tabelle die per JavaScript mit Kategorien gefüllt wird -->
    <table id="categoriesTable">
        <thead>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Aktionen</th>
        </tr>
        </thead>
        <tbody>
        <!-- Kategorien Zeilen werden dynamisch per JS eingefügt -->
        </tbody>
    </table>
</main>

<!-- JavaScript für das Laden und Verwalten der Kategorien -->
<script src="assets/js/categories.js"></script>
</body>
</html>
