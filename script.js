// ATENÇÃO: COLOQUE A DATA DE INÍCIO DO NAMORO AQUI (Ano, Mês - 1, Dia)
// Exemplo: 1 de Janeiro de 2023 -> new Date(2023, 0, 1)
const DATA_INICIO_NAMORO = new Date(2025, 7, 13); 

// Função que calcula e atualiza os dias
function atualizarContador() {
    const hoje = new Date();
    
    // Calcula a diferença em milissegundos
    const diffEmMilissegundos = hoje - DATA_INICIO_NAMORO;
    
    // Converte milissegundos para dias
    // 1000ms * 60s * 60min * 24h = milissegundos em um dia
    const diasJuntos = Math.floor(diffEmMilissegundos / (1000 * 60 * 60 * 24));
    
    // Atualiza o elemento no HTML
    const elementoContador = document.getElementById('dias-juntos');
    if (elementoContador) {
        elementoContador.textContent = diasJuntos.toLocaleString('pt-BR');
    }

    // Atualiza o ano no rodapé
    const elementoAnoInicio = document.getElementById('ano-inicio');
    if (elementoAnoInicio) {
        elementoAnoInicio.textContent = DATA_INICIO_NAMORO.getFullYear();
    }
}

// Chama a função para rodar imediatamente ao carregar
atualizarContador();

// Define um intervalo para rodar a cada 1 hora para manter o contador atualizado
setInterval(atualizarContador, 1000 * 60 * 60);

document.addEventListener('DOMContentLoaded', function () {
    const imageModal = new bootstrap.Modal(document.getElementById('photoModal'));
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');

    document.querySelectorAll('.photo-card img').forEach(img => {
        img.addEventListener('click', function () {
            const cardBody = this.nextElementSibling;
            const captionText = cardBody.querySelector('.card-text').textContent;

            modalImage.src = this.src;
            modalCaption.textContent = captionText;

            imageModal.show();
        });
    });
});