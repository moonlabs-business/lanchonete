// Numero do WhatsApp que recebe os pedidos (codigo do pais + DDD + numero)
const NUMERO_WHATSAPP = "5544997184805";

// Categorias do cardapio, cada uma com seus produtos
const categorias = [
  {
    id: "lanches",
    nome: "🍔 Lanches",
    produtos: [
      {
        emoji: "🍔",
        nome: "X-Trovão",
        descricao: "Hambúrguer, queijo, alface, tomate e molho especial.",
        preco: 22.90,
        opcoes: ["Sem alface", "Sem tomate", "Sem carne", "Sem molho", "Queijo extra"]
      },
      {
        emoji: "🥓",
        nome: "Bacon Dark",
        descricao: "Dois hambúrgueres, muito bacon crocante e cheddar cremoso.",
        preco: 27.90,
        opcoes: ["Sem bacon", "Sem cheddar", "Sem cebola", "Ponto da carne bem passado", "Bacon extra"]
      },
      {
        emoji: "🌱",
        nome: "Veggie Sol",
        descricao: "Hambúrguer de grão-de-bico, rúcula, abobrinha grelhada e pesto.",
        preco: 21.00,
        opcoes: ["Sem rúcula", "Sem abobrinha", "Sem pesto", "Sem hambúrguer", "Pão integral"]
      },
      {
        emoji: "🌭",
        nome: "Hot Dog Duplo",
        descricao: "Duas salsichas, purê, batata palha, milho e vinagrete.",
        preco: 16.50,
        opcoes: ["Sem vinagrete", "Sem milho", "Sem batata palha", "Sem purê", "Molho verde"]
      }
    ]
  },
  {
    id: "frango",
    nome: "🍗 Frango",
    produtos: [
      {
        emoji: "🍗",
        nome: "Frango Crocante",
        descricao: "Filé de frango empanado, maionese, picles e cebola roxa.",
        preco: 24.50,
        opcoes: ["Sem picles", "Sem cebola", "Sem maionese", "Sem frango", "Molho picante"]
      },
      {
        emoji: "🔥",
        nome: "Frango Hot",
        descricao: "Frango empanado com molho hot, queijo e alface americana.",
        preco: 25.90,
        opcoes: ["Sem molho hot", "Sem queijo", "Sem alface", "Molho extra", "Maionese da casa"]
      },
      {
        emoji: "🍛",
        nome: "Balde de Frango",
        descricao: "Oito pedaços de frango empanado com molho à escolha.",
        preco: 39.90,
        opcoes: ["Molho barbecue", "Molho mostarda e mel", "Molho picante", "Sem molho"]
      },
      {
        emoji: "🍟",
        nome: "Nuggets (10un)",
        descricao: "Dez nuggets de frango crocantes para dividir (ou não).",
        preco: 18.90,
        opcoes: ["Molho barbecue", "Molho cheddar", "Molho picante", "Sem molho"]
      }
    ]
  },
  {
    id: "drinks",
    nome: "🥤 Drinks",
    produtos: [
      {
        emoji: "🥤",
        nome: "Refrigerante",
        descricao: "Lata gelada de 350 ml. Escolha o seu sabor.",
        preco: 6.00,
        opcoes: ["Cola", "Guaraná", "Laranja", "Sem gelo", "Com limão"]
      },
      {
        emoji: "🍋",
        nome: "Limonada Suave",
        descricao: "Limão espremido na hora com um toque de hortelã.",
        preco: 9.50,
        opcoes: ["Sem açúcar", "Sem hortelã", "Com gelo extra", "Com gengibre"]
      },
      {
        emoji: "🍓",
        nome: "Milk-shake",
        descricao: "Cremoso, batido na hora, com chantilly por cima.",
        preco: 15.90,
        opcoes: ["Morango", "Chocolate", "Baunilha", "Sem chantilly", "Calda extra"]
      },
      {
        emoji: "🧃",
        nome: "Suco Natural",
        descricao: "Suco de fruta da estação, sem conservantes.",
        preco: 8.50,
        opcoes: ["Laranja", "Abacaxi", "Maracujá", "Sem açúcar", "Sem gelo"]
      }
    ]
  }
];

let categoriaAtual = categorias[0].id;
let carrinho = [];          // itens ja adicionados
let produtoAtual = null;    // produto aberto na janela de personalizar
let quantidadeAtual = 1;

// Elementos da pagina
const abas = document.getElementById("abas");
const listaProdutos = document.getElementById("lista-lanches");
const painelCarrinho = document.getElementById("carrinho");
const fundo = document.getElementById("fundo");
const itensCarrinho = document.getElementById("itens-carrinho");
const contador = document.getElementById("contador");
const totalEl = document.getElementById("total");
const botaoZap = document.getElementById("botao-whatsapp");
const nomeCliente = document.getElementById("nome-cliente");
const observacao = document.getElementById("observacao");
const btnCarrinho = document.getElementById("abrir-carrinho");

const modal = document.getElementById("modal");
const modalFundo = document.getElementById("modal-fundo");
const modalTitulo = document.getElementById("modal-titulo");
const listaOpcoes = document.getElementById("lista-opcoes");
const qtdEl = document.getElementById("qtd");
const aviso = document.getElementById("aviso");

function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.classList.add("mostrar");
  setTimeout(() => aviso.classList.remove("mostrar"), 1800);
}

// ---------- Abas de categorias ----------
function desenharAbas() {
  abas.innerHTML = "";
  categorias.forEach(cat => {
    const botao = document.createElement("button");
    botao.className = "aba" + (cat.id === categoriaAtual ? " ativa" : "");
    botao.textContent = cat.nome;
    botao.addEventListener("click", () => {
      categoriaAtual = cat.id;
      desenharAbas();
      desenharProdutos();
    });
    abas.appendChild(botao);
  });
}

// ---------- Cardapio (cartoes quadrados) ----------
function desenharProdutos() {
  listaProdutos.innerHTML = "";
  const categoria = categorias.find(c => c.id === categoriaAtual);

  categoria.produtos.forEach((produto, indice) => {
    const div = document.createElement("div");
    div.className = "lanche vidro";
    div.style.animationDelay = (indice * 0.08) + "s";
    div.innerHTML = `
      <div class="emoji">${produto.emoji}</div>
      <div class="info">
        <h2>${produto.nome}</h2>
        <p>${produto.descricao}</p>
        <div class="linha-preco">
          <span class="preco">${formatarPreco(produto.preco)}</span>
          <button class="btn-add" aria-label="Adicionar ${produto.nome}">+</button>
        </div>
      </div>
    `;
    div.addEventListener("click", () => abrirModal(produto));
    listaProdutos.appendChild(div);
  });
}

// ---------- Janela de personalizar ----------
function abrirModal(produto) {
  produtoAtual = produto;
  quantidadeAtual = 1;
  qtdEl.textContent = 1;
  modalTitulo.textContent = `${produto.emoji} ${produto.nome}`;

  listaOpcoes.innerHTML = "";
  produto.opcoes.forEach(opcao => {
    const label = document.createElement("label");
    label.className = "chip";
    label.innerHTML = `<input type="checkbox" value="${opcao}"><span>${opcao}</span>`;
    listaOpcoes.appendChild(label);
  });

  modal.classList.add("aberto");
  modalFundo.classList.add("aberto");
}

function fecharModal() {
  modal.classList.remove("aberto");
  modalFundo.classList.remove("aberto");
}

document.getElementById("fechar-modal").addEventListener("click", fecharModal);
modalFundo.addEventListener("click", fecharModal);

document.getElementById("mais").addEventListener("click", () => {
  if (quantidadeAtual < 20) quantidadeAtual++;
  qtdEl.textContent = quantidadeAtual;
});
document.getElementById("menos").addEventListener("click", () => {
  if (quantidadeAtual > 1) quantidadeAtual--;
  qtdEl.textContent = quantidadeAtual;
});

document.getElementById("adicionar").addEventListener("click", () => {
  const extras = [...listaOpcoes.querySelectorAll("input:checked")].map(i => i.value);

  // Se ja existe o mesmo produto com as mesmas opcoes, so soma a quantidade
  const chave = produtoAtual.nome + "|" + extras.join(",");
  const existente = carrinho.find(item => item.chave === chave);
  if (existente) {
    existente.quantidade += quantidadeAtual;
  } else {
    carrinho.push({
      chave,
      nome: produtoAtual.nome,
      emoji: produtoAtual.emoji,
      preco: produtoAtual.preco,
      extras,
      quantidade: quantidadeAtual
    });
  }

  fecharModal();
  atualizarCarrinho();
  mostrarAviso(`${produtoAtual.nome} adicionado!`);
  btnCarrinho.classList.remove("pulo");
  void btnCarrinho.offsetWidth; // reinicia a animacao
  btnCarrinho.classList.add("pulo");
});

// ---------- Carrinho ----------
function abrirCarrinho() {
  painelCarrinho.classList.add("aberto");
  fundo.classList.add("aberto");
}
function fecharCarrinho() {
  painelCarrinho.classList.remove("aberto");
  fundo.classList.remove("aberto");
}
btnCarrinho.addEventListener("click", abrirCarrinho);
document.getElementById("fechar-carrinho").addEventListener("click", fecharCarrinho);
fundo.addEventListener("click", fecharCarrinho);

document.getElementById("limpar").addEventListener("click", () => {
  carrinho = [];
  atualizarCarrinho();
});

function mudarQuantidade(indice, delta) {
  carrinho[indice].quantidade += delta;
  if (carrinho[indice].quantidade <= 0) carrinho.splice(indice, 1);
  atualizarCarrinho();
}

function calcularTotal() {
  return carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
}

function atualizarCarrinho() {
  itensCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    itensCarrinho.innerHTML = '<p class="vazio">Seu carrinho está vazio 🍽️</p>';
  }

  carrinho.forEach((item, indice) => {
    const div = document.createElement("div");
    div.className = "item";
    const extras = item.extras.length ? item.extras.join(", ") : "Sem personalização";
    div.innerHTML = `
      <div class="item-topo">
        <span class="item-nome">${item.emoji} ${item.nome}</span>
        <span>${formatarPreco(item.preco * item.quantidade)}</span>
      </div>
      <div class="item-extras">${extras}</div>
      <div class="item-base">
        <div class="mini-qtd">
          <button data-acao="menos">−</button>
          <span>${item.quantidade}</span>
          <button data-acao="mais">+</button>
        </div>
        <button class="remover" data-acao="remover">Remover</button>
      </div>
    `;
    div.querySelector('[data-acao="menos"]').addEventListener("click", () => mudarQuantidade(indice, -1));
    div.querySelector('[data-acao="mais"]').addEventListener("click", () => mudarQuantidade(indice, 1));
    div.querySelector('[data-acao="remover"]').addEventListener("click", () => mudarQuantidade(indice, -item.quantidade));
    itensCarrinho.appendChild(div);
  });

  const totalItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0);
  contador.textContent = totalItens;
  totalEl.textContent = formatarPreco(calcularTotal());

  botaoZap.disabled = carrinho.length === 0;
  botaoZap.textContent = carrinho.length === 0 ? "Carrinho vazio" : "Enviar pedido pelo WhatsApp";
}

// ---------- Enviar pelo WhatsApp ----------
botaoZap.addEventListener("click", () => {
  if (carrinho.length === 0) return;

  let mensagem = "Olá! Quero fazer um pedido:\n";
  if (nomeCliente.value.trim() !== "") {
    mensagem = `Olá! Meu nome é ${nomeCliente.value.trim()} e quero fazer um pedido:\n`;
  }

  carrinho.forEach(item => {
    mensagem += `\n${item.quantidade}x ${item.nome} - ${formatarPreco(item.preco * item.quantidade)}`;
    if (item.extras.length > 0) {
      mensagem += `\n   (${item.extras.join(", ")})`;
    }
  });

  mensagem += `\n\nTotal: ${formatarPreco(calcularTotal())}`;
  if (observacao.value.trim() !== "") {
    mensagem += `\nObservação: ${observacao.value.trim()}`;
  }

  const link = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
  window.open(link, "_blank");
});

// Tecla Esc fecha as janelas
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    fecharModal();
    fecharCarrinho();
  }
});

// Inicio
desenharAbas();
desenharProdutos();
atualizarCarrinho();