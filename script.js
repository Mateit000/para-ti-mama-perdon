function verificarClave() {

    const contraseña = "tequieromama";
    const entrada = document.getElementById("clave").value;

    if (entrada === contraseña) {

    document.getElementById("login").style.display = "none";
    document.getElementById("contenido").style.display = "block";

    document.getElementById("musica").play();

} else {

        document.getElementById("error").innerHTML =
            "Contraseña incorrecta";
    }
}

function mostrarCorazon() {
    document.getElementById("corazon").innerHTML =
    "❤️ Gracias por todo y perdón por tan poco ❤️";
}