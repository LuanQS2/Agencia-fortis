document.addEventListener('DOMContentLoaded', () => {
    const articles = document.querySelectorAll('.card');
    const articlesPerPage = 6; // Quantidade de artigos por página
    const totalArticles = articles.length;
    const totalPages = Math.ceil(totalArticles / articlesPerPage); // Total de páginas
    const paginationContainer = document.getElementById('pagination');
    
    // Função para exibir os artigos da página atual
    function displayArticles(page) {
        const startIndex = (page - 1) * articlesPerPage;
        const endIndex = page * articlesPerPage;

        articles.forEach((article, index) => {
            if (index >= startIndex && index < endIndex) {
                article.style.display = 'block'; // Exibe o artigo
            } else {
                article.style.display = 'none'; // Oculta o artigo
            }
        });
    }

    // Função para gerar a navegação de páginas
    function generatePagination() {
        // Limpa a navegação existente
        paginationContainer.innerHTML = '';

        // Cria os botões de navegação
        for (let i = 1; i <= totalPages; i++) {
            const pageLink = document.createElement('a');
            pageLink.href = '#';
            pageLink.textContent = i;

            // Adiciona o evento de clique
            pageLink.addEventListener('click', (e) => {
                e.preventDefault();
                displayArticles(i);
                updatePagination(i);
            });

            paginationContainer.appendChild(pageLink);
        }
    }

    // Função para atualizar a navegação, marcando a página atual
    function updatePagination(currentPage) {
        const pageLinks = paginationContainer.querySelectorAll('a');

        pageLinks.forEach(link => {
            link.classList.remove('selected'); // Remove a classe 'selected' de todos os links
        });

        pageLinks[currentPage - 1].classList.add('selected'); // Adiciona a classe 'selected' ao link da página atual
    }

    // Exibe os artigos da primeira página e gera a navegação
    displayArticles(1);
    generatePagination();
    updatePagination(1); // Marca a primeira página como selecionada
});

$(document).ready(function() {
    // Alterna a classe 'active' no menu móvel
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    });
  
    const sections = $('section');
    const navItems = $('.nav-item');
  
    // Evento de rolagem para controle de estilo do cabeçalho
    $(window).on('scroll', function () {
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight();
  
        let activeSectionIndex = 0;
  
        // Altera a sombra do cabeçalho com base na rolagem
        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none'); // Seleciona o header
        } else {
            header.css('box-shadow', '5px 1px 5px rgba(0, 0, 0, 0.1)'); // Adiciona sombra
        }
  
        // Verifica qual seção está visível e ativa o item de navegação correspondente
        sections.each(function(i) {
            const section = $(this);
            const sectionTop = section.offset().top - 86;
            const sectionBottom = sectionTop + section.outerHeight();
  
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
                return false;
            }
        });
  
        // Atualiza o estado ativo da navegação
        navItems.removeClass('active');
        $(navItems[activeSectionIndex]).addClass('active');
    });
    
  ScrollReveal().reveal('.hero-principal', {
      origin: 'left',
      duration: 4000,
      distance: '20%'
  });

  ScrollReveal().reveal('#artigos', {
    origin: 'left',
    duration: 4000,
    distance: '200%'
});

ScrollReveal().reveal('#political-marketing', {
    origin: 'top',
    duration: 4000,
    distance: '20%'
  });
});