<!doctype html>
<html lang="de">
<head>
    <meta charset="utf-8">
    <title>Produkt Formular</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<header>
    <!-- Seitenüberschrift -->
    <h1>Produkt</h1>

    <!-- Navigation oben -->
    <nav>
        <!-- Zurück zur Produktliste -->
        <a href="index.php?page=products">Zurück zur Liste</a>

        <!-- Logout-Button -->
        <button id="logoutBtn">Logout</button>
    </nav>
</header>

<main>
    <!-- Meldungen (Fehler/Status) werden hier angezeigt -->
    <div id="productMessage" style="color:red;"></div>

    <!-- Formular für Produktdaten -->
    <form id="productForm">
        <!-- Verstecktes Feld für die SKU/ID -->
        <input type="hidden" name="id" id="productId" value="<?= htmlspecialchars($id ?? "") ?>">

        <label>
            <!-- Produktname -->
            Name
            <input type="text" name="name" id="productName" required>
        </label>

        <label>
            <!-- Produktbeschreibung -->
            Beschreibung
            <textarea name="description" id="productDescription"></textarea>
        </label>

        <label>
            <!-- Produktpreis -->
            Preis
            <input type="number" step="0.01" name="price" id="productPrice" required>
        </label>

        <label>
            <!-- Kategorie-Auswahl wird per JS von der API geladen -->
            Kategorie
            <select name="category_id" id="productCategory" required>
                <!-- Optionen werden dynamisch per JS eingefügt -->
            </select>
        </label>

        <!-- Buttons für Speichern oder Abbrechen -->
        <button type="submit">Speichern</button>
        <button type="button" id="cancelBtn">Abbrechen</button>
    </form>
</main>

<!-- JavaScript für Laden/Speichern/Validieren im Produktformular -->
<script src="assets/js/product-form.js"></script>
</body>
</html>
