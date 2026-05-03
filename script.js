// 1. Nossas caixas de memória
let carrinho = [];
let valorTotal = 0;

// Caixas temporárias para lembrar qual açaí o cliente clicou antes de abrir o Modal
let produtoSendoMontadoNome = "";
let produtoSendoMontadoPreco = 0;

// 2. Esta função agora não joga no carrinho direto, ela ABRE A JANELA
function adicionarAoCarrinho(nomeProduto, precoProduto) {
    // Guarda o nome e preço do açaí escolhido
    produtoSendoMontadoNome = nomeProduto;
    produtoSendoMontadoPreco = precoProduto;

    // Muda o título e o preço lá dentro da janela do Modal
    document.getElementById("modal-titulo").innerText = "Montando: " + nomeProduto;
    document.getElementById("modal-preco-base").innerText = "A partir de R$ " + precoProduto.toFixed(2);

    // O truque: removemos a classe "oculta" para a janela aparecer na tela!
    document.getElementById("modal-complementos").classList.remove("oculta");
}

// 3. Função para fechar a janela (chamada no X)
function fecharModal() {
    // Colocamos a classe "oculta" de volta, fazendo a janela sumir
    document.getElementById("modal-complementos").classList.add("oculta");
}

// 4. A Inteligência do botão "Confirmar Adicionais" de dentro da Janela
document.querySelector('.btn-confirmar-modal').onclick = function() {
    
    let nomesDosComplementos = [];
    let valorDosComplementos = 0;

    // Procura todos os adicionais GRÁTIS que o cliente marcou
    let gratisMarcados = document.querySelectorAll('.add-gratis:checked');
    gratisMarcados.forEach(function(item) {
        nomesDosComplementos.push(item.value); // Guarda o nome (Ex: Leite Condensado)
    });

    // Procura todos os adicionais PAGOS que o cliente marcou
    let pagosMarcados = document.querySelectorAll('.add-pago:checked');
    pagosMarcados.forEach(function(item) {
        nomesDosComplementos.push(item.value); // Guarda o nome (Ex: Nutella)
        // Pega o preço extra e soma
        valorDosComplementos = valorDosComplementos + parseFloat(item.dataset.preco);
    });

    // Calcula o preço final (Açaí + Adicionais)
    let precoFinalDoItem = produtoSendoMontadoPreco + valorDosComplementos;

    // Monta o nome completão para aparecer no WhatsApp
    let nomeFinalParaCarrinho = produtoSendoMontadoNome;
    if (nomesDosComplementos.length > 0) {
        // Junta todos os complementos separados por vírgula
        nomeFinalParaCarrinho = nomeFinalParaCarrinho + " (Com: " + nomesDosComplementos.join(", ") + ")";
    }

    // Finalmente, joga o açaí montado na nossa gaveta oficial
    carrinho.push({
        nome: nomeFinalParaCarrinho,
        preco: precoFinalDoItem
    });

    // Soma no dinheiro total do caixa e atualiza o botão verde
    valorTotal = valorTotal + precoFinalDoItem;
    atualizarBotaoCarrinho();

    // Limpa todas as caixinhas marcadas para o próximo cliente/açaí
    let todosCheckboxes = document.querySelectorAll('input[type="checkbox"]');
    todosCheckboxes.forEach(function(box) {
        box.checked = false;
    });

    // Esconde a janela
    fecharModal();
};

// 5. A função ajudante que muda o texto do botão verde
function atualizarBotaoCarrinho() {
    let botaoElemento = document.getElementById("btn-carrinho");
    let quantidade = carrinho.length;
    let totalFormatado = valorTotal.toFixed(2);
    botaoElemento.innerHTML = `🛒 Fechar Pedido (${quantidade} itens) - R$ ${totalFormatado}`;
}

// 6. A função que empacota tudo e manda pro WhatsApp
function finalizarPedido() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio! Adicione um açaí primeiro.");
        return;
    }

    let mensagem = "Olá! Gostaria de fazer o seguinte pedido:\n\n";

    carrinho.forEach(function(item) {
        mensagem = mensagem + "- " + item.nome + " (R$ " + item.preco.toFixed(2) + ")\n";
    });

    mensagem = mensagem + "\n*Total do Pedido: R$ " + valorTotal.toFixed(2) + "*";

    let mensagemFormatada = encodeURIComponent(mensagem);
    let telefoneWhatsApp = "5551981962819"; // <-- LEMBRE DE COLOCAR SEU NÚMERO AQUI PARA TESTAR

    let linkWhatsApp = `https://wa.me/${telefoneWhatsApp}?text=${mensagemFormatada}`;
    window.open(linkWhatsApp, "_blank");
}