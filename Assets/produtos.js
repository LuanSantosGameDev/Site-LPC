document.addEventListener('DOMContentLoaded', () => {
    const listaProdutosSecao = document.getElementById('lista-produtos');
    const detalhesProdutoSecao = document.getElementById('detalhes-produto');
    const conteudoDetalhes = document.getElementById('conteudo-detalhes');
    const btnVoltar = document.getElementById('voltar-produtos');

    let todosOsProdutos = [];

    async function carregarProdutos() {
        try {
            const [produtosResponse, categoriasResponse] = await Promise.all([
                fetch('products.json'),
                fetch('products-categorys.json')
            ]);

            if (!produtosResponse.ok || !categoriasResponse.ok) {
                throw new Error('Erro ao carregar os arquivos JSON.');
            }

            todosOsProdutos = await produtosResponse.json();
            const categorias = await categoriasResponse.json();

            categorias.forEach(categoria => {
                const tituloCategoria = document.createElement('h2');
                tituloCategoria.textContent = categoria.categoria;
                tituloCategoria.id = categoria.categoria.toLowerCase().replace(/\s/g, '-');
                listaProdutosSecao.appendChild(tituloCategoria);

                const divProdutos = document.createElement('div');
                divProdutos.className = 'produtos-por-categoria';
                listaProdutosSecao.appendChild(divProdutos);

                const produtosDaCategoria = categoria.produtos.map(id =>
                    todosOsProdutos.find(p => p.id === id)
                );

                produtosDaCategoria.forEach(produto => {
                    if (produto) {
                        const cardProduto = document.createElement('div');
                        cardProduto.className = 'card-produto';

                        cardProduto.addEventListener('click', () => {
                            exibirDetalhesDoProduto(produto);
                        });

                        const imagemProduto = document.createElement('img');
                        imagemProduto.src = produto.imagem;
                        imagemProduto.alt = produto.nome;

                        const nomeProduto = document.createElement('h3');
                        nomeProduto.textContent = produto.nome;

                        const valorProduto = document.createElement('p');
                        valorProduto.textContent = produto.valor;

                        cardProduto.appendChild(imagemProduto);
                        cardProduto.appendChild(nomeProduto);
                        cardProduto.appendChild(valorProduto);

                        divProdutos.appendChild(cardProduto);
                    }
                });
            });
        } catch (error) {
            console.error('Houve um erro:', error);
        }
    }

    function exibirDetalhesDoProduto(produto) {
        listaProdutosSecao.classList.add('hidden');
        detalhesProdutoSecao.classList.remove('hidden');

        conteudoDetalhes.innerHTML = '';

        const titulo = document.createElement('h2');
        titulo.textContent = produto.nome;

        const carrossel = document.createElement('div');
        carrossel.className = 'carrossel';

        // Carrega as imagens do carrossel
        if (produto.imagens_carrossel && produto.imagens_carrossel.length > 0) {
            produto.imagens_carrossel.forEach(imagemSrc => {
                const img = document.createElement('img');
                img.src = imagemSrc;
                img.alt = produto.nome;
                carrossel.appendChild(img);
            });
        } else {
            // Se não houver carrossel, exibe a imagem principal
            const img = document.createElement('img');
            img.src = produto.imagem;
            img.alt = produto.nome;
            carrossel.appendChild(img);
        }

        const descricao = document.createElement('p');
        descricao.textContent = produto.descricao_detalhada;

        const valor = document.createElement('p');
        valor.textContent = `Preço: ${produto.valor}`;

        // Botão do WhatsApp
        const numeroWhatsApp = "5511999999999";
        const mensagem = `Olá, gostaria de mais informações sobre o produto: ${produto.nome}.`;
        const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

        const botaoWhatsApp = document.createElement('a');
        botaoWhatsApp.href = linkWhatsApp;
        botaoWhatsApp.target = '_blank';
        botaoWhatsApp.className = 'botao-whatsapp';
        botaoWhatsApp.innerHTML = '<i class="fab fa-whatsapp"></i> Contato via WhatsApp';

        conteudoDetalhes.appendChild(titulo);
        conteudoDetalhes.appendChild(carrossel);
        conteudoDetalhes.appendChild(descricao);
        conteudoDetalhes.appendChild(valor);
        conteudoDetalhes.appendChild(botaoWhatsApp);
    }

    btnVoltar.addEventListener('click', () => {
        detalhesProdutoSecao.classList.add('hidden');
        listaProdutosSecao.classList.remove('hidden');
    });

    carregarProdutos();
});