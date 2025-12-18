const API_BASE = "api-proxy.php?path=";

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const msg  = document.getElementById("loginMessage");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        msg.textContent = "Anmeldung läuft...";

        const formData = new FormData(form);
        const body = {
            username: formData.get("username"),
            password: formData.get("password"),
        };

        try {
            const res = await fetch(API_BASE + "/authenticate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                body: JSON.stringify(body),
            });

            if (!res.ok) {
                const text = await res.text();
                console.error("Login HTTP Fehler:", res.status, text);
                msg.textContent = "Login fehlgeschlagen.";
                return;
            }

            const data = await res.json();
            console.log("Login Antwort:", data);

            const token = data.token;
            if (!token) {
                msg.textContent = "Kein Token erhalten.";
                return;
            }

            localStorage.setItem("token", token);

            window.location.href = "index.php?page=products";
        } catch (err) {
            console.error("Login Netzwerkfehler:", err);
            msg.textContent = "Fehler bei der Anmeldung (Netzwerk).";
        }
    });
});
