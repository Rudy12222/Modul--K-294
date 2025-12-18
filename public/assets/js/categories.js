const API_BASE = "api-proxy.php?path="; // Basis-URL für alle API Aufrufe

// Token aus LocalStorage holen
function getToken() {
    return localStorage.getItem("token");
}

// Logout im Frontend
function logout() {
    localStorage.removeItem("token");
    window.location.href = "index.php?page=login";
}

// Kategorien laden und Tabelle füllen
async function loadCategories() {
    const token = getToken();                                   // Token holen
    const msg   = document.getElementById("categoriesMessage"); // Meldungsbereich
    const tbody = document.querySelector("#categoriesTable tbody"); // Tabellenkörper

    if (!token) {                                               // Wenn kein Token vorhanden
        logout();                                               // Zurück zum Login
        return;
    }

    msg.textContent = "Kategorien werden geladen ...";          // Hinweis anzeigen
    tbody.innerHTML = "";                                       // Tabelle leeren

    try {
        const res = await fetch(API_BASE + "/categories", {     
            method: "GET",
            headers: {
                "X-Auth-Token": token,                          // Token mitschicken
                "Accept": "application/json"
            }
        });

        if (!res.ok) {                                         
            const text = await res.text();
            console.error("Kategorien Fehler:", res.status, text);
            msg.textContent = "Fehler beim Laden der Kategorien.";
            if (res.status === 401 || res.status === 403) {
                logout();                                       // Session abgelaufen
            }
            return;
        }

        const categories = await res.json();                    // JSON in Array umwandeln
        msg.textContent = "";                                   // Hinweis löschen

        categories.forEach((c) => {                             // Über alle Kategorien gehen
            const id = c.category_id ?? c.id;                   // ID aus API holen
            const tr = document.createElement("tr");            // Neue Tabellenzeile

            tr.innerHTML = `
                <td>${id ?? ""}</td>                            <!-- ID anzeigen -->
                <td>${c.name}</td>                              <!-- Name anzeigen -->
                <td>                                            <!-- Aktionen -->
                    <a href="index.php?page=category-form&id=${id ?? ""}">
                        Bearbeiten
                    </a>
                    <button type="button"
                            class="deleteCategoryBtn"
                            data-id="${id ?? ""}">
                        Löschen
                    </button>
                </td>
            `;

            tbody.appendChild(tr);                              
        });

        // Klick Events für alle Löschen Buttons setzen
        document.querySelectorAll(".deleteCategoryBtn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.dataset.id;                      // ID aus data-Attribut holen
                if (id) {
                    deleteCategory(id);                         // Kategorie löschen
                } else {
                    alert("Diese Kategorie hat keine gültige ID.");
                }
            });
        });
    } catch (err) {                                            // Netzwerkfehler
        console.error("Netzwerkfehler Kategorien:", err);
        msg.textContent = "Netzwerkfehler beim Laden der Kategorien.";
    }
}

// Kategorie löschen
async function deleteCategory(id) {
    if (!confirm("Kategorie wirklich löschen?")) {             // Sicherheitsabfrage
        return;
    }

    const token = getToken();                                   // Token holen
    const msg   = document.getElementById("categoriesMessage"); // Meldungsbereich

    if (!token) {                                               // Kein Token dann wird man Logout
        logout();
        return;
    }

    try {
        const res = await fetch(API_BASE + "/category/" + encodeURIComponent(id), {
            method: "DELETE",                                   
            headers: {
                "X-Auth-Token": token,                          // Token mitschicken
                "Accept": "application/json"
            }
        });

        if (!res.ok) {                                          
            const text = await res.text();
            console.error("Kategorie löschen Fehler:", res.status, text);
            msg.textContent = "Kategorie konnte nicht gelöscht werden.";
            if (res.status === 401 || res.status === 403) {
                logout();
            }
            return;
        }

        loadCategories();                                       // Liste neu laden
    } catch (err) {                                            // Netzwerkfehler
        console.error("Netzwerkfehler Kategorie löschen:", err);
        msg.textContent = "Fehler beim Löschen.";
    }
}

// Wird ausgeführt wenn die Seite fertig geladen ist
document.addEventListener("DOMContentLoaded", () => {
    const token = getToken();                                   // Token holen

    if (!token) {                                               // Wenn kein Token vorhanden
        logout();                                               // Zur Login Seite
        return;
    }

    const newBtn    = document.getElementById("newCategoryBtn"); // Button "Neue Kategorie"
    const logoutBtn = document.getElementById("logoutBtn");      // Logout-Button

    if (newBtn) {
        newBtn.addEventListener("click", () => {
            window.location.href = "index.php?page=category-form"; // Zum Formular
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }

    loadCategories();                                           // Kategorien laden
});
