var itens = [];

var form = document.getElementById("form");
var descricao = document.getElementById("descricao");
var categoria = document.getElementById("categoria");
var quantidade = document.getElementById("quantidade");
var valor = document.getElementById("valor");
var corpo = document.getElementById("corpo");
var qtdItens = document.getElementById("qtdItens");
var valorTotal = document.getElementById("valorTotal");
var maisCaro = document.getElementById("maisCaro");
var vazio = document.getElementById("vazio");
var tabela = document.getElementById("tabela");

function carregarDados() {
    var dados = localStorage.getItem("itens");
    if (dados) {
        itens = JSON.parse(dados);
    }
    renderizar();
}

function salvarDados() {
    var json = JSON.stringify(itens);
    localStorage.setItem("itens", json);
}

function validarCampos() {
    var desc = descricao.value;
    var cat = categoria.value;
    var qtd = quantidade.value;
    var val = valor.value;

    if (desc === "") {
        alert("Preencha a descrição.");
        return false;
    }
    if (cat === "") {
        alert("Preencha a categoria.");
        return false;
    }
    if (qtd === "" || Number(qtd) <= 0) {
        alert("Quantidade deve ser maior que zero.");
        return false;
    }
    if (val === "" || Number(val) <= 0) {
        alert("Valor deve ser maior que zero.");
        return false;
    }
    return true;
}

function adicionarItem() {
    var item = {
        id: Date.now(),
        descricao: descricao.value,
        categoria: categoria.value,
        quantidade: Number(quantidade.value),
        valorUnitario: Number(valor.value)
    };
    itens.push(item);
    salvarDados();
    renderizar();
    limparForm();
}

function limparForm() {
    descricao.value = "";
    categoria.value = "";
    quantidade.value = "";
    valor.value = "";
}

function removerItem(id) {
    var novosItens = [];
    for (var i = 0; i < itens.length; i++) {
        if (itens[i].id !== id) {
            novosItens.push(itens[i]);
        }
    }
    itens = novosItens;
    salvarDados();
    renderizar();
}

function calcularTotal() {
    var total = 0;
    for (var i = 0; i < itens.length; i++) {
        var subtotal = itens[i].quantidade * itens[i].valorUnitario;
        total = total + subtotal;
    }
    return total;
}

function buscarMaisCaro() {
    if (itens.length === 0) {
        return null;
    }
    var maior = itens[0];
    for (var i = 1; i < itens.length; i++) {
        if (itens[i].valorUnitario > maior.valorUnitario) {
            maior = itens[i];
        }
    }
    return maior;
}

function formatarMoeda(numero) {
    return "R$ " + numero.toFixed(2).replace(".", ",");
}

function atualizarResumo() {
    qtdItens.textContent = itens.length;
    var total = calcularTotal();
    valorTotal.textContent = formatarMoeda(total);
    var itemCaro = buscarMaisCaro();
    if (itemCaro) {
        maisCaro.textContent = itemCaro.descricao;
    } else {
        maisCaro.textContent = "-";
    }
}

function renderizar() {
    corpo.innerHTML = "";

    if (itens.length === 0) {
        vazio.style.display = "block";
        tabela.style.display = "none";
    } else {
        vazio.style.display = "none";
        tabela.style.display = "table";

        for (var i = 0; i < itens.length; i++) {
            var item = itens[i];
            var subtotal = item.quantidade * item.valorUnitario;

            var tr = document.createElement("tr");

            var tdDesc = document.createElement("td");
            tdDesc.textContent = item.descricao;
            tr.appendChild(tdDesc);

            var tdCat = document.createElement("td");
            tdCat.textContent = item.categoria;
            tr.appendChild(tdCat);

            var tdQtd = document.createElement("td");
            tdQtd.textContent = item.quantidade;
            tr.appendChild(tdQtd);

            var tdValor = document.createElement("td");
            tdValor.textContent = formatarMoeda(item.valorUnitario);
            tr.appendChild(tdValor);

            var tdSubtotal = document.createElement("td");
            tdSubtotal.textContent = formatarMoeda(subtotal);
            tr.appendChild(tdSubtotal);

            var tdAcao = document.createElement("td");
            var btn = document.createElement("button");
            btn.textContent = "Remover";
            btn.className = "btn-remover";
            btn.setAttribute("data-id", item.id);
            btn.onclick = function() {
                var id = Number(this.getAttribute("data-id"));
                removerItem(id);
            };
            tdAcao.appendChild(btn);
            tr.appendChild(tdAcao);

            corpo.appendChild(tr);
        }
    }

    atualizarResumo();
}

form.onsubmit = function(e) {
    e.preventDefault();
    if (validarCampos()) {
        adicionarItem();
    }
};

carregarDados();
