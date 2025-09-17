const slides = document.getElementById('slides');
const slideCount = slides.children.length;
let currentIndex = 0;

function changeSlide() {
    currentIndex = (currentIndex + 1) % slideCount;
    const offset = -currentIndex * 100; // Desloca 100% por slide
    slides.style.transform = `translateX(${offset}%)`;
}

// Altere o slide a cada 5 segundos
setInterval(changeSlide, 5000);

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
  
    // Animações ScrollReveal
    ScrollReveal().reveal('.hero-title', {
        origin: 'left',
        duration: 4000,
        distance: '20%'
    });
  
    ScrollReveal().reveal('.intro', {
      origin: 'top',
      duration: 3000,
      distance: '20%'
  });
  
    ScrollReveal().reveal('.beneficios', {
        origin: 'right',
        duration: 4000,
        distance: '50%'
    });
  
    ScrollReveal().reveal('#historia-fortis', {
        origin: 'bottom',
        duration: 5000,
        distance: '20%'
    })
  });
  


