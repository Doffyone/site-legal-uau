const pages = [
    'Manga/Manga01.jpg',
    'Manga/Manga02.jpg',
    'Manga/Manga03.jpg',
    'Manga/Manga04.jpg',
    'Manga/Manga05.jpg',
    'Manga/Manga06.jpg',
    'Manga/Manga07.jpg',
    'Manga/Manga08.jpg',
    'Manga/Manga_error.jpg',
    'Manga/image_error.png'
]

let currentPage = 0;

const mangaPage = document.getElementById('manga-page')

function nextPage() {
    if (currentPage < pages.length - 1) {
        currentPage++;
        mangaPage.src = pages[currentPage];
    }
    if (currentPage === pages.length - 1) {
        verificar();
    }
}

function previousPage() {
    if (currentPage > 0) {
        currentPage--;
        mangaPage.src = pages[currentPage];
    }
}

function verificar() {
    const audio = document.getElementById('musica');
    audio.play().catch(error => {
        console.log('Erro ao tocar áudio:', error);
    });
    const novaAba = window.open('Manga/index.html', '_blank', 'resizable=yes');
    if (novaAba) {
        setTimeout(() => {
            console.log('Fechando janela original após 800ms');
            window.close();
        }, 800);
    } else {
        console.log('Erro: Não foi possível abrir a nova aba. Verifique o bloqueador de pop-ups.');
    }
}