document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // 👤 PERFIL → LOGIN
    // =========================
    const perfil = document.getElementById("perfil");

    if (perfil) {
        perfil.addEventListener("click", function () {
            window.location.href = "paginas/login.html";
        });
    }

    // =========================
    // 🛒 CARRINHO CONTADOR
    // =========================
    let contador = 0;
    const contadorSpan = document.getElementById("contador");

    // =========================
    // 🏭 FUNÇÃO GERADORA DE PRODUTO
    // =========================
    function criarProduto(nome, preco, img, desc) {
        return `
            <div class="produto">

                <img src="${img}" alt="${nome}">

                <h2>${nome}</h2>

                <p class="descricao">${desc}</p>

                <p class="preco">${preco}</p>

                <button class="btn-comprar">Comprar</button>
                <button class="btn-carrinho">Adicionar ao carrinho</button>

            </div>
        `;
    }

    // =========================
    // 📦 LISTA DE PRODUTOS
    // =========================
    const lista = document.getElementById("lista-produtos");

    lista.innerHTML += criarProduto(
        "KSW Azul Claro",
        "R$ 1.299,00",
        "imagens/ksw_bike.jpg",
        "Leve e rápida para cidade"
    );

    lista.innerHTML += criarProduto(
        "Speed Preta",
        "R$ 10.000,00",
        "imagens/speed_preta.jpg",
        "Ideal para corridas"
    );

    lista.innerHTML += criarProduto(
        "Mountain Pro",
        "R$ 1.899,00",
        "imagens/bike2.jpg",
        "Ideal para trilhas"
    );

    // =========================
    // 🛒 CARRINHO FUNCIONANDO
    // =========================
    setTimeout(() => {

        const botoesCarrinho = document.querySelectorAll(".btn-carrinho");

        botoesCarrinho.forEach(botao => {
            botao.addEventListener("click", function () {
                contador++;
                contadorSpan.textContent = contador;
                alert("Produto adicionado ao carrinho!");
            });
        });

    }, 100);

});