const botao = document.getElementById("btn-login");

if (botao) {
    botao.addEventListener("click", function () {

        alert("Login realizado com sucesso!");

        window.location.href = "../index.html";

    });
}