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

// Produkte laden und Tabelle füllen
async function loadProducts() {
    const token = getToken();                                     // Token holen
    const msg   = document.getElementById("productsMessage");     // Meldungsfeld holen
    const tbody = document.querySelector("#productsTable tbody"); // Tabellenkörper holen

    // Wenn kein Token da ist dann wird User ausgeloggt
    if (!token) {                                                 
        logout();                                                  
        return;
    }

    msg.textContent = "Produkte werden geladen ...";              // Hinweis anzeigen
    tbody.innerHTML = "";                                         // Tabelle leeren

    try {
        const res = await fetch(API_BASE + "/products", {         // Request an /products
            method: "GET",
            headers: {
                "X-Auth-Token": token,                            // Token mitschicken
                "Accept": "application/json"
            }
        });

        if (!res.ok) {                                            
            const text = await res.text();
            console.error("Produkte Fehler:", res.status, text);
            msg.textContent = "Fehler beim Laden der Produkte.";
            if (res.status === 401 || res.status === 403) {
                logout();
            }
            return;
        }

        const products = await res.json();                        // JSON in Array umwandeln
        msg.textContent = "";                                     // Hinweis löschen

        products.forEach((p) => {                                 // über alle Produkte gehen
            const sku = p.sku;                                    
            const categoryId = p.id_category ?? p.category_id;    

            const tr = document.createElement("tr");              // Neue Tabellenzeile

            tr.innerHTML = `
                <td>${sku ?? ""}</td>                             <!-- SKU als ID anzeigen -->
                <td>${p.name}</td>                                <!-- Produktname -->
                <td>${p.price}</td>                               <!-- Preis -->
                <td>${categoryId ?? ""}</td>                      <!-- Kategorie-ID -->
                <td>                                              <!-- Aktionen -->
                    <a href="index.php?page=product-form&id=${sku ? encodeURIComponent(sku) : ""}">
                        Bearbeiten
                    </a>
                    <button type="button"
                            class="deleteProductBtn"
                            data-sku="${sku ?? ""}">
                        Löschen
                    </button>
                </td>
            `;

            tbody.appendChild(tr);                                // Zeile in Tabelle einhängen
        });

        // Klick-Events für alle löschen-Buttons setzen
        document.querySelectorAll(".deleteProductBtn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const sku = btn.dataset.sku;                      // SKU aus data Attribut
                if (sku) {
                    deleteProduct(sku);                           // Produkt löschen
                } else {
                    alert("Dieses Produkt hat keine gültige Kennung.");
                }
            });
        });
    } catch (err) {                                              // Netzwerkfehler
        console.error("Netzwerkfehler Produkte:", err);
        msg.textContent = "Netzwerkfehler beim Laden der Produkte.";
    }
}

// Produkt löschen
async function deleteProduct(sku) {
    if (!confirm("Produkt wirklich löschen?")) {                 // Sicherheitsfrage
        return;
    }

    const token = getToken();
    const msg   = document.getElementById("productsMessage");

    if (!token) {
        logout();
        return;
    }

    try {
        const res = await fetch(API_BASE + "/product/" + encodeURIComponent(sku), {
            method: "DELETE",
            headers: {
                "X-Auth-Token": token,
                "Accept": "application/json"
            }
        });

        if (!res.ok) {
            const text = await res.text();
            console.error("Produkt löschen Fehler:", res.status, text);
            msg.textContent = "Produkt konnte nicht gelöscht werden.";
            if (res.status === 401 || res.status === 403) {
                logout();
            }
            return;
        }

        loadProducts();                                           // Liste neu laden
    } catch (err) {
        console.error("Netzwerkfehler Produkt löschen:", err);
        msg.textContent = "Fehler beim Löschen.";
    }
}

// Wird ausgeführt wenn die Seite fertig geladen ist
document.addEventListener("DOMContentLoaded", () => {
    const token = getToken();

    if (!token) {
        logout();
        return;
    }

    const newBtn    = document.getElementById("newProductBtn");   
    const logoutBtn = document.getElementById("logoutBtn");       

    if (newBtn) {
        newBtn.addEventListener("click", () => {
            window.location.href = "index.php?page=product-form";
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }

    loadProducts();                                               
});
