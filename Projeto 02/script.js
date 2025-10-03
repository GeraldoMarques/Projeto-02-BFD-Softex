let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function salvarProdutos() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Cadastro
const form = document.getElementById("formCadastro");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const nome = document.getElementById("nome").value;
    const preco = document.getElementById("preco").value;

    produtos.push({ nome, preco });
    salvarProdutos();

    alert("Produto cadastrado!");
    form.reset();
  });
}

// Lista
const tabela = document.getElementById("tabelaProdutos");
if (tabela) {
  function atualizarTabela() {
    tabela.innerHTML = "";
    produtos.forEach((p, i) => {
      tabela.innerHTML += `
        <tr>
          <td><input type="checkbox" class="selecionar" data-index="${i}"></td>
          <td contenteditable="true" onblur="editarNome(${i}, this.innerText)">${p.nome}</td>
          <td contenteditable="true" onblur="editarPreco(${i}, this.innerText)">${p.preco}</td>
          <td><button onclick="removerProduto(${i})">Excluir</button></td>
        </tr>
      `;
    });
  }
  atualizarTabela();

  window.removerProduto = function (i) {

    if (confirm("Tem certeza que deseja excluir este produto?")) {
      produtos.splice(i, 1);
      salvarProdutos();
      atualizarTabela();
    }
  };

  window.removerSelecionados = function () {


    const checkboxes = document.querySelectorAll(".selecionar:checked");
    if (checkboxes.length === 0) {
      alert("Nenhum produto selecionado.");
      return;
    }

    if (confirm("Tem certeza que deseja excluir os produtos selecionados?")) {


      // Pega os índices em ordem decrescente para não dar erro ao remover(dor de cabeça)
      const indices = Array.from(checkboxes).map(cb => parseInt(cb.dataset.index)).sort((a, b) => b - a);
      indices.forEach(i => produtos.splice(i, 1));
      salvarProdutos();
      atualizarTabela();
    }
  };

  window.editarNome = function (i, novoNome) {
    produtos[i].nome = novoNome;
    salvarProdutos();
  };

  window.editarPreco = function (i, novoPreco) {
    produtos[i].preco = novoPreco;
    salvarProdutos();
  };
}
