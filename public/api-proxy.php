<?php
session_start(); 
header('Content-Type: application/json; charset=utf-8'); 

$apiBase = 'https://campus.csbe.ch/uek294/api/v1'; // API Basis

$path   = $_GET['path'] ?? ''; // Pfad holen
$path   = ltrim($path, '/');   // / vorne entfernen
$method = $_SERVER['REQUEST_METHOD']; // Methode holen
$body   = file_get_contents('php://input'); // Body lesen

// Ruft die Schul-API auf, liest den Set-Cookie Token aus und speichert ihn in der Session
if ($path === 'authenticate') {
    $url = $apiBase . '/authenticate'; // Login URL

    $ch = curl_init($url); // curl starten
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true, 
        CURLOPT_POST           => true, 
        CURLOPT_HTTPHEADER     => [
            'accept: */*', 
            'Content-Type: application/json', 
        ],
        CURLOPT_POSTFIELDS     => $body, // Body weitergeben
        CURLOPT_HEADER         => true, // Header mitlesen
    ]);

    $response = curl_exec($ch); // Request senden

    // cURL Fehler behandeln
    if ($response === false) {
        http_response_code(500); // Fehler
        echo json_encode([
            'error'   => 'proxy_error',
            'details' => curl_error($ch),
        ]);
        curl_close($ch);
        exit;
    }

    // Header/Body trennen und Token aus Set Cookie holen
    $statusCode = curl_getinfo($ch, CURLINFO_HTTP_CODE); // Status holen
    $headerSize = curl_getinfo($ch, CURLINFO_HEADER_SIZE); // Header-Länge

    $rawHeaders = substr($response, 0, $headerSize); // Header Teil
    $respBody   = substr($response, $headerSize); // Body Teil

    curl_close($ch); 

     // Wenn Login ok wird Token speichern und ans Frontend zurückgeben
    if ($statusCode >= 200 && $statusCode < 300) {
        $token = null; 

        foreach (explode("\r\n", $rawHeaders) as $line) {
            if (stripos($line, 'Set-Cookie:') === 0 && strpos($line, 'token=') !== false) {
                $parts = explode('token=', $line, 2);
                if (isset($parts[1])) {
                    $tokenPart = $parts[1]; 
                    $token     = strtok($tokenPart, ';'); 
                    break;
                }
            }
        }

        if ($token !== null) {
            $_SESSION['api_token'] = $token; // Token merken

            http_response_code(200); 
            echo json_encode(['token' => $token], JSON_UNESCAPED_SLASHES); // Token schicken
            exit;
        }
    }

    // Wenn Login nicht ok ist dann Status + Body der API weitergeben
    http_response_code($statusCode); 
    echo $respBody; 
    exit;
}

// Löscht den Token aus der Session
if ($path === 'logout') {
    unset($_SESSION['api_token']); 
    http_response_code(200); 
    echo json_encode(['status' => 'ok']); 
    exit;
}

// Wenn kein Token in der Session ist wird keine API Requests erlauben
$sessionToken = $_SESSION['api_token'] ?? null; // Token aus Session

if ($sessionToken === null || $sessionToken === '') {
    http_response_code(401); // nicht eingeloggt
    echo json_encode([
        'error'   => 'not_logged_in',
        'message' => 'Kein API-Token in der Session. Bitte neu einloggen.',
    ]);
    exit;
}

// Baut die Ziel URL setzt Header und schickt den Token als Cookie mit
$url = rtrim($apiBase, '/') . '/' . $path; 

$headers = ['Accept: application/json'];

if (!empty($_SERVER['CONTENT_TYPE'])) {
    $headers[] = 'Content-Type: ' . $_SERVER['CONTENT_TYPE']; 
}

$headers[] = 'Cookie: token=' . $sessionToken; 

$ch = curl_init($url); 
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true); 
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method); 
curl_setopt($ch, CURLOPT_HTTPHEADER, $headers); 

if (in_array($method, ['POST', 'PUT', 'PATCH', 'DELETE'], true)) {
    curl_setopt($ch, CURLOPT_POSTFIELDS, $body); 
}

$response = curl_exec($ch); // Request senden

// curl Fehler behandeln
if ($response === false) {
    http_response_code(500); // Fehler
    echo json_encode([
        'error'   => 'proxy_error',
        'details' => curl_error($ch),
    ]);
    curl_close($ch);
    exit;
}


// Status der Schul API weitergeben und Body 1:1 ausgeben
$statusCode = curl_getinfo($ch, CURLINFO_HTTP_CODE); // Status holen
curl_close($ch); // curl schliessen

http_response_code($statusCode); // Status weitergeben
echo $response; // Antwort weitergeben
