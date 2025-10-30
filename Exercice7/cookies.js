function set_cookie() {
    const d = new Date();
    d.setTime(d.getTime() + 24 * 60 * 60 * 1000); // +1 day
    const expires = "expires=" + d.toUTCString();

    document.cookie = `prenom=Jean; ${expires}; path=/`;
    document.cookie = `age=25; ${expires}; path=/`;
    document.cookie = `ville=Paris; ${expires}; path=/`;
}

function ReadCookie() {
    const div = document.getElementById("div1");
    div.innerHTML = "";

    const wanted = ["prenom", "age", "ville"];
    const pairs = document.cookie.split("; ");
    let output = "<h3>Cookies trouvés :</h3><ul>";
    let found = false;

    for (const pair of pairs) {
        if (!pair) continue;
        const eq = pair.indexOf("=");
        const name  = eq > -1 ? pair.slice(0, eq).trim() : pair.trim();
        const value = eq > -1 ? pair.slice(eq + 1) : "";

        if (wanted.includes(name)) {
            output += `<li><strong>${name}</strong> : ${value}</li>`;
            found = true;
        }
    }
    output += "</ul>";
    div.innerHTML = found ? output : "<p style='color:red;'>Aucun cookie trouvé.</p>";
}

function clear() {
    const pairs = document.cookie.split("; ");

    for (const pair of pairs) {
        if (!pair) continue;
        const eq = pair.indexOf("=");
        const name = eq > -1 ? pair.slice(0, eq).trim() : pair.trim();

        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=`;
    }

    document.getElementById("div1").innerHTML =
        "<p style='color:green; font-weight:bold;'>Tous les cookies ont été supprimés !</p>";
}