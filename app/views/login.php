<!doctype html>
<html lang="de">
<head>
    <meta charset="utf-8">
    <title>Login</title>
    <link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<header>
    <!-- Überschrift für die Login-Seite -->
    <h1>Login</h1>
</header>

<main>
    <!-- Formular für die Anmeldung -->
    <form id="loginForm">
        <label>
            <!-- Eingabefeld für den Benutzernamen -->
            Benutzername
            <input type="text" name="username" required>
        </label>

        <label>
            <!-- Eingabefeld für das Passwort -->
            Passwort
            <input type="password" name="password" required>
        </label>

        <!-- Button, um das Formular abzuschicken -->
        <button type="submit">Anmelden</button>
    </form>

    <!-- Hier zeigt das Script Meldungen wie Fehler oder Erfolg -->
    <div id="loginMessage"></div>
</main>

<!-- JS für die Login Logik und den API Aufruf -->
<script src="assets/js/auth.js"></script>
</body>
</html>
