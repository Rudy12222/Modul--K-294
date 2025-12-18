const API_BASE = "api-proxy.php?path=";

// Token aus LocalStorage holen
function getToken() {
    return localStorage.getItem("token");
}

// Einfaches Logout im Frontend
function logout() {
    localStorage.removeItem("token");
    window.location.href = "index.php?page=login";
}

// SKU für Produkt aus URL holen
function getSkuFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

// Kategorien laden und Dropdown füllen
async function loadCategories() {
    const token  = getToken();
    const select = document.getElementById("productCategory");
    const msg    = document.getElementById("productMessage");

    if (!token) {
        logout();
        return;
    }

    if (!select) {
        console.error("Kein <select id=\"productCategory\"> gefunden.");
        return;
    }

    if (msg) msg.textContent = "Lade Kategorien...";
    select.innerHTML = "";

    try {
        const res = await fetch(API_BASE + "/categories", {
            method: "GET",
            headers: {
                "X-Auth-Token": token,
                "Accept": "application/json",
            },
        });

        if (!res.ok) {
            const text = await res.text();
            console.error("Kategorien für Produktformular Fehler:", res.status, text);
            if (msg) msg.textContent = "Kategorien konnten nicht geladen werden.";
            if (res.status === 401 || res.status === 403) logout();
            return;
        }

        const categories = await res.json();
        console.log("Kategorien:", categories);

        if (msg) msg.textContent = "";

        // Wenn keine Kategorien vorhanden sind
        if (!Array.isArray(categories) || categories.length === 0) {
            const opt = document.createElement("option");
            opt.value = "";
            opt.textContent = "(Keine Kategorien vorhanden)";
            opt.disabled = true;
            opt.selected = true;
            select.appendChild(opt);
            return;
        }

        // Platzhalter
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "-- Kategorie wählen --";
        placeholder.disabled = true;
        placeholder.selected = true;
        select.appendChild(placeholder);

        // Optionen einfügen
        categories.forEach((c) => {
            const opt = document.createElement("option");
            const id  = c.category_id ?? c.id ?? c.id_category;
            opt.value = id;
            opt.textContent = c.name || ("Kategorie " + id);
            select.appendChild(opt);
        });
    } catch (err) {
        console.error("Netzwerkfehler Kategorien für Produktformular:", err);
        if (msg) msg.textContent = "Netzwerkfehler beim Laden der Kategorien.";
    }
}

// Produkt laden zum Bearbeiten
async function loadProduct(sku) {
    const token = getToken();
    const msg   = document.getElementById("productMessage");

    if (!token) {
        logout();
        return;
    }
    if (!sku) return; // neues Produkt

    try {
        const res = await fetch(API_BASE + "/product/" + encodeURIComponent(sku), {
            method: "GET",
            headers: {
                "X-Auth-Token": token,
                "Accept": "application/json",
            },
        });

        if (!res.ok) {
            const text = await res.text();
            console.error("Produkt laden Fehler:", res.status, text);
            if (msg) msg.textContent = "Produkt konnte nicht geladen werden.";
            if (res.status === 401 || res.status === 403) logout();
            return;
        }

        const p = await res.json();
        console.log("Produkt:", p);

        document.getElementById("productId").value          = sku; // id als sku nutzen
        document.getElementById("productName").value        = p.name || "";
        document.getElementById("productDescription").value = p.description || "";
        if (p.price != null) {
            document.getElementById("productPrice").value = p.price;
        }

        if (p.id_category != null) {
            document.getElementById("productCategory").value = p.id_category;
        }
    } catch (err) {
        console.error("Netzwerkfehler Produkt laden:", err);
        if (msg) msg.textContent = "Fehler beim Laden.";
    }
}

// Produkt speichern (neu oder update)
async function saveProduct(e) {
    e.preventDefault();

    const token = getToken();
    const msg   = document.getElementById("productMessage");

    if (!token) {
        logout();
        return;
    }

    const formData    = new FormData(e.target);
    let sku           = formData.get("id");  // hidden für Edit
    const name        = formData.get("name") || "";
    const description = formData.get("description") || "";
    const price       = parseFloat(formData.get("price") || "0");
    const categoryId  = parseInt(formData.get("category_id") || "0", 10);

    // Wenn kein sku vorhanden ist (halt neues Produkt), aus dem Namen bauen
    if (!sku) {
        sku = name.trim().toUpperCase().replace(/\s+/g, "_");
        if (!sku) {
            if (msg) msg.textContent = "Bitte einen Produktnamen eingeben.";
            return;
        }
    }

    const body = {
        active: 1,
        id_category: categoryId,
        name: name,
        image: "https://campus.csbe.ch/uek294/images/katze.webp",
        description: description,
        price: price,
        stock: 0,
    };

    if (msg) msg.textContent = "Speichere Produkt ...";

    try {
        const res = await fetch(API_BASE + "/product/" + encodeURIComponent(sku), {
            method: "PUT", // create + update
            headers: {
                "X-Auth-Token": token,
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            const text = await res.text();
            console.error("Produkt speichern Fehler:", res.status, text);
            if (msg) msg.textContent = "Speichern fehlgeschlagen: " + text;
            if (res.status === 401 || res.status === 403) logout();
            return;
        }

        window.location.href = "index.php?page=products";
    } catch (err) {
        console.error("Netzwerkfehler Produkt speichern:", err);
        if (msg) msg.textContent = "Fehler beim Speichern.";
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    const token = getToken();
    if (!token) {
        logout();
        return;
    }

    const form      = document.getElementById("productForm");
    const cancelBtn = document.getElementById("cancelBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const sku       = getSkuFromUrl();

    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }

    if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
            window.location.href = "index.php?page=products";
        });
    }

    if (form) {
        form.addEventListener("submit", saveProduct);
    }

    // Erst Kategorien laden dann Produktdaten
    await loadCategories();
    if (sku) {
        await loadProduct(sku);
    }
});
