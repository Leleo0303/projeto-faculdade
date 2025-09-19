// Este é o nosso "banco de dados" com as informações de cada categoria.
const data = {
    // Dados da categoria AMD.
    amd: [
        {
            // O título curto que aparece no cartão.
            title: "Processadores AMD Ryzen",
            // A descrição curta que aparece no cartão.
            description: "Conheça a linha de CPUs que revolucionou o mercado com alto desempenho e multitarefa.",
            // O link da imagem pequena do cartão.
            image: "https://via.placeholder.com/300x200.png?text=Ryzen",
            // A descrição completa que vai aparecer no pop-up.
            fullDescription: "Os processadores AMD Ryzen são a espinha dorsal de muitas máquinas de alto desempenho, desde PCs para jogos até estações de trabalho profissionais. Com arquiteturas como Zen 3 e Zen 4, eles oferecem um excelente equilíbrio entre desempenho por núcleo e multitarefa.",
            // O link da imagem grande que vai aparecer no pop-up.
            fullImage: "https://via.placeholder.com/800x400.png?text=AMD+Ryzen+Detail"
        },
        {
            title: "Placas de Vídeo AMD Radeon",
            description: "Gráficos de ponta para jogos e criação de conteúdo. As GPUs Radeon são conhecidas por seu ótimo custo-benefício.",
            image: "https://via.placeholder.com/300x200.png?text=Radeon",
            fullDescription: "As placas de vídeo AMD Radeon, como a série RX 7000, oferecem um desempenho gráfico poderoso, com recursos como a tecnologia de upscaling FSR (FidelityFX Super Resolution), que melhora o desempenho dos jogos sem sacrificar a qualidade visual.",
            fullImage: "https://via.placeholder.com/800x400.png?text=AMD+Radeon+Detail"
        },
    ],
    // Dados da categoria Intel.
    intel: [
        {
            title: "Processadores Intel Core",
            description: "A família de processadores mais popular do mundo, oferecendo inovação e desempenho por décadas.",
            image: "https://via.placeholder.com/300x200.png?text=Intel+Core",
            fullDescription: "A Intel domina o mercado de PCs há anos com sua linha Core, que inclui modelos como o Core i5, i7 e i9. Com a arquitetura híbrida de performance e eficiência, a Intel oferece um desempenho sólido para uma ampla gama de tarefas.",
            fullImage: "https://via.placeholder.com/800x400.png?text=Intel+Core+Detail"
        },
        {
            title: "Placas Gráficas Intel Arc",
            description: "A entrada da Intel no mercado de GPUs dedicadas, focada em entregar gráficos de alta qualidade.",
            image: "https://via.placeholder.com/300x200.png?text=Intel+Arc",
            fullDescription: "As placas de vídeo Intel Arc são a nova aposta da empresa no mercado de GPUs. A série Arc A7, por exemplo, oferece um desempenho competitivo em jogos 1080p e 1440p, com o suporte para a tecnologia de upscaling XeSS.",
            fullImage: "https://via.placeholder.com/800x400.png?text=Intel+Arc+Detail"
        },
    ],
    // Dados da categoria NVIDIA.
    nvidia: [
        {
            title: "Placas de Vídeo NVIDIA GeForce",
            description: "Líder de mercado em GPUs de alto desempenho para jogos e IA. A série GeForce é sinônimo de poder gráfico.",
            image: "https://via.placeholder.com/300x200.png?text=GeForce",
            fullDescription: "A NVIDIA GeForce domina o mercado com tecnologias como Ray Tracing e DLSS, que proporcionam gráficos incrivelmente realistas e um aumento significativo no desempenho. As séries RTX 30 e RTX 40 são as escolhas mais populares para gamers e profissionais.",
            fullImage: "https://via.placeholder.com/800x400.png?text=NVIDIA+GeForce+Detail"
        },
        {
            title: "NVIDIA CUDA e IA",
            description: "A plataforma de computação paralela da NVIDIA que impulsiona a inteligência artificial em diversas indústrias.",
            image: "https://via.placeholder.com/300x200.png?text=NVIDIA+CUDA",
            fullDescription: "A tecnologia CUDA permite que as GPUs da NVIDIA sejam usadas para computação geral, não apenas para gráficos. Isso as torna ferramentas essenciais para o desenvolvimento de inteligência artificial, aprendizado de máquina e simulações científicas.",
            fullImage: "https://via.placeholder.com/800x400.png?text=NVIDIA+CUDA+Detail"
        }
    ]
};

// Pega os elementos da página para poder trabalhar com eles.
const cardsContainer = document.getElementById('tech-cards-container'); // O espaço na página onde os cartões vão aparecer.
const navButtons = document.querySelectorAll('.nav-button'); // Pega todos os botões de categoria (AMD, Intel, NVIDIA).
const modal = document.getElementById('modal'); // Pega a janela pop-up.
const closeBtn = document.querySelector('.close-btn'); // Pega o botão de fechar (o 'X').

// Esta função cria e mostra os cartões na tela.
function renderCards(category) {
    // Adiciona uma classe para iniciar a animação de desaparecimento dos cartões antigos.
    cardsContainer.classList.add('fade-out');

    // Espera 0.3 segundos (300ms) para que a animação de saída termine.
    setTimeout(() => {
        // Remove todos os cartões antigos do contêiner.
        cardsContainer.innerHTML = '';
        // Pega os itens da categoria que foi clicada.
        const items = data[category];

        // Se a categoria não tiver itens, mostra uma mensagem.
        if (!items) {
            cardsContainer.innerHTML = '<p style="text-align:center;">Nenhum item encontrado nesta categoria.</p>';
        } else {
            // Para cada item da categoria, a gente cria um novo cartão.
            items.forEach(item => {
                const card = document.createElement('div'); // Cria uma nova caixa para o cartão.
                card.classList.add('tech-card', `${category}-border`); // Adiciona a classe de estilo e a cor da borda do cartão.
                // Coloca o conteúdo dentro do cartão, como a imagem e os textos.
                card.innerHTML = `
                    <img src="${item.image}" alt="${item.title}" class="card-image">
                    <div class="card-description">
                        <h3 class="${category}-title-color">${item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                `;
                // Adiciona um comando para quando a pessoa clicar no cartão.
                card.addEventListener('click', () => {
                    openModal(item); // Chama a função para abrir o pop-up.
                });
                cardsContainer.appendChild(card); // Adiciona o cartão na página.
            });
        }

        // Tira a classe de 'saída' e adiciona a de 'entrada' para começar a animação dos novos cartões.
        cardsContainer.classList.remove('fade-out');
        cardsContainer.classList.add('fade-in');

        // Depois de meio segundo, remove a classe de 'entrada' para que a animação não se repita.
        setTimeout(() => {
            cardsContainer.classList.remove('fade-in');
        }, 500); // O tempo da animação é 500 milissegundos.
    }, 300); // Espera 300 milissegundos para a animação de saída acontecer.
}

// Esta função abre a janela pop-up (modal) com as informações completas.
function openModal(item) {
    document.getElementById('modal-image').src = item.fullImage || item.image; // Coloca a imagem grande no pop-up.
    document.getElementById('modal-title').textContent = item.title; // Coloca o título no pop-up.
    document.getElementById('modal-description').textContent = item.fullDescription; // Coloca a descrição completa no pop-up.
    modal.classList.add('show'); // Adiciona a classe para mostrar o pop-up na tela.
}

// Esta função fecha o pop-up quando o botão "X" é clicado.
closeBtn.addEventListener('click', () => {
    modal.classList.remove('show'); // Tira a classe para esconder o pop-up.
});

// Esta função fecha o pop-up se a pessoa clicar em qualquer lugar fora dele.
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});

// Para cada botão de categoria (AMD, Intel, NVIDIA), a gente adiciona um comando de clique.
navButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Primeiro, tira a cor azul de todos os botões.
        navButtons.forEach(btn => {
            btn.classList.remove('amd-active', 'intel-active', 'nvidia-active');
        });
        // Pega o nome da categoria que está no botão.
        const category = button.dataset.category;
        // Depois, deixa o botão que foi clicado com a cor certa.
        button.classList.add(`${category}-active`);

        // E por fim, chama a função para mostrar os cartões daquela categoria.
        renderCards(category);
    });
});

// Quando o site termina de carregar, a gente faz isso.
document.addEventListener('DOMContentLoaded', () => {
    const defaultCategory = 'amd'; // Define a categoria inicial do site como "amd".
    // Encontra o botão da categoria inicial (AMD).
    const defaultButton = document.querySelector(`.nav-button[data-category="${defaultCategory}"]`);
    if (defaultButton) { // Se o botão da AMD existir...
        defaultButton.classList.add(`${defaultCategory}-active`); // ...deixa ele com a cor laranja.
        renderCards(defaultCategory); // ...e mostra os cartões da AMD.
    }
});