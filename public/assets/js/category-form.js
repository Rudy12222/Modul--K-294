const API_BASE = "api-proxy.php?path=";

function logout() {
    // nur für Frontend API Logout braucht man nicht
    localStorage.removeItem("token");
    window.location.href = "index.php?page=login";
}

function getIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

async function loadCategory(id) {
    const msg = document.getElementById("categoryMessage");

    try {
        const res = await fetch(API_BASE + "/category/" + encodeURIComponent(id), {
            method: "GET",
            headers: {
                "Accept": "application/json",
            },
        });

        if (!res.ok) {
            const text = await res.text();
            console.error("Kategorie laden Fehler:", res.status, text);
            if (msg) msg.textContent = "Kategorie konnte nicht geladen werden.";
            if (res.status === 401 || res.status === 403) logout();
            return;
        }

        const c = await res.json();
        document.getElementById("categoryId").value   = c.category_id || c.id || id;
        document.getElementById("categoryName").value = c.name || "";
    } catch (err) {
        console.error("Netzwerkfehler Kategorie laden:", err);
        if (msg) msg.textContent = "Fehler beim Laden.";
    }
}

async function saveCategory(e) {
    e.preventDefault();

    const msg      = document.getElementById("categoryMessage");
    const formData = new FormData(e.target);
    const id       = formData.get("id");   

    const body = {
        active: 1,
        name: formData.get("name"),
    };

    msg.textContent = "Speichere ...";

    const method = id ? "PATCH" : "POST";
    const url    = id
        ? API_BASE + "/category/" + encodeURIComponent(id)
        : API_BASE + "/category";

    try {
        const res = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify(body),
        });

        if (!res.ok) {
            const text = await res.text();
            console.error("Kategorie speichern Fehler:", res.status, text);
            msg.textContent = "Speichern fehlgeschlagen: " + text;
            if (res.status === 401 || res.status === 403) logout();
            return;
        }

        // 201 oder 204 ist ok
        window.location.href = "index.php?page=categories";
    } catch (err) {
        console.error("Netzwerkfehler Kategorie speichern:", err);
        msg.textContent = "Fehler beim Speichern.";
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    const form      = document.getElementById("categoryForm");
    const cancelBtn = document.getElementById("cancelCategoryBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const id        = getIdFromUrl();

    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }

    if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
            window.location.href = "index.php?page=categories";
        });
    }

    if (form) {
        form.addEventListener("submit", saveCategory);
    }

    if (id) {
        await loadCategory(id);
    }
});
