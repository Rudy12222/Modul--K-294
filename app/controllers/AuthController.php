<?php

// Controller für alles rund um die Anmeldung
class AuthController
{
    // Zeigt die Login Seite an
    public function showLogin(): void
    {
        // Login View laden
        require __DIR__ . '/../views/login.php';
    }
}
