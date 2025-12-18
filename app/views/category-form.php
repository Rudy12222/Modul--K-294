<!doctype html>
<html lang="de">
<head>
    <meta charset="utf-8"> 
    <title>Kategorie Formular</title> 
    <link rel="stylesheet" href="assets/css/style.css"> 
</head>
<body>
<header>
    <h1>Kategorie</h1> 

    <nav>
        <!-- zurück -->
        <a href="index.php?page=categories">Zurück zur Liste</a> 
        <!-- logout per JS -->
        <button id="logoutBtn" type="button">Logout</button> 
    </nav>
</header>

<main>
    <!-- Meldungen -->
    <p id="categoryMessage" style="color:red;"></p> 

    <!-- wichtig: ID für JS -->
    <form id="categoryForm"> 
        <input type="hidden" id="categoryId" value="<?= htmlspecialchars($_GET['id'] ?? '') ?>"> 

        <label>
            Name 
            <!-- Kategorie Name -->
            <input type="text" name="name" id="categoryName" required> 
        </label>
            <!-- speichert per JS -->
        <button type="submit">Speichern</button> 
        <button type="button" id="cancelCategoryBtn">Abbrechen</button> 
    </form>
</main>
<!-- Formular Logik -->
<script src="assets/js/category-form.js"></script> 
</body>
</html>
