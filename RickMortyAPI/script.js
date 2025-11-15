document.addEventListener('DOMContentLoaded', () => {

    // 1. Selecionar os elementos que vamos usar
    const container = document.getElementById('personagens-container');
    const loadingIndicator = document.getElementById('loading-indicator');

    // Criar a função que busca os dados na API
    async function buscarPersonagens() {
        try {
            // Define o total de personagens
            const totalPersonagens = 826; // Numero total de personagens na API
            const quantosBuscar = 20;  //20 na tela

            // Criar um array de IDs aleatórios e únicos
            const idsAleatorios = [];
            while (idsAleatorios.length < quantosBuscar) {
                // Sorteia um número entre 1 e 826
                const id = Math.floor(Math.random() * totalPersonagens) + 1;
                
                // Adiciona ao array apenas se ele ainda não estiver lá
                if (!idsAleatorios.includes(id)) {
                    idsAleatorios.push(id);
                }
            }
            
            // Montar a URL da API com os IDs (ex: .../character/1,5,22,100)
            const apiUrl = `https://rickandmortyapi.com/api/character/${idsAleatorios.join(',')}`;

            // O 'fetch' (Buscar)
            const response = await fetch(apiUrl);

            if (!response.ok) {
                throw new Error(`Erro na API: ${response.status}`);
            }

            // Converter a resposta para JSON
            const data = await response.json();

            // Esconder o "Carregando..."
            loadingIndicator.style.display = 'none';

            // Chamar a função para mostrar os personagens na tela
            // Quando pedimos por IDs, a API retorna o array de personagens diretamente, e não dentro de um objeto "results".
            exibirPersonagens(data);

        } catch (error) {
            // Lidar com erros
            console.error('Falha ao buscar personagens:', error);
            // Mostra o erro na tela para o usuário
            loadingIndicator.innerHTML = '<p class="text-red-500">Falha ao carregar dados. Tente recarregar a página.</p>';
        }
    }

    //  Função para criar e exibir os cards
    function exibirPersonagens(personagens) {
        // Limpa o container
        container.innerHTML = '';

        // Loop (Laço de repetição)
        personagens.forEach(personagem => {

            // Criar um novo elemento HTML (uma 'div')
            const card = document.createElement('div');

            // Adicionar a classe de estilo do nosso CSS
            card.className = 'personagem-card';

            // 12. Definir o status (Vivo, Morto, etc.)
            let statusCor = '';
            if (personagem.status === 'Alive') {
                statusCor = 'status-alive'; // Classe 'status-alive'
            } else if (personagem.status === 'Dead') {
                statusCor = 'status-dead'; // Classe 'status-dead'
            } else {
                statusCor = 'status-unknown'; // Classe 'status-unknown'
            }

            // 13. Criar o HTML interno do Card
            card.innerHTML = `
                <img class="card-image" src="${personagem.image}" alt="Imagem de ${personagem.name}">
                
                <div class="card-content">
                    <h2 class="card-title" title="${personagem.name}">${personagem.name}</h2>
                    
                    <div class="card-status">
                        <!-- A variável 'statusCor' insere a classe correta aqui -->
                        <span class="status-dot ${statusCor}"></span>
                        <span>${personagem.status} - ${personagem.species}</span>
                    </div>
                    
                    <p class="card-location">
                        <strong>Última localização:</strong>
                        <span>${personagem.location.name}</span>
                    </p>
                </div>
            `;

            // Adicionar o card recem-criado ao container
            container.appendChild(card);
        });
    }

    // Chama a função principal e inicia tudo
    buscarPersonagens();

});