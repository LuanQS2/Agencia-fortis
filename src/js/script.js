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
    ScrollReveal().reveal('#hero_principal', {
        origin: 'left',
        duration: 4000,
        distance: '20%'
    });
  
    ScrollReveal().reveal('#menu', {
        origin: 'right',
        duration: 4000,
        distance: '20%'
    });
  
    ScrollReveal().reveal('#About', {
        origin: 'bottom',
        duration: 4000,
        distance: '20%'
    });
  
    ScrollReveal().reveal('#differentials', {
        origin: 'right',
        duration: 5000,
        distance: '20%'
    });
  
    ScrollReveal().reveal('#political-marketing', {
      origin: 'top',
      duration: 4000,
      distance: '20%'
    });
  });
  
  document.addEventListener("DOMContentLoaded", function() {
    // Verifica se o usuário já aceitou os cookies
    if (!localStorage.getItem("cookiesAccepted")) {
        document.getElementById("cookie-consent-banner").style.display = "block"; // Exibe o banner
    }

    document.getElementById("accept-cookies").addEventListener("click", function() {
        localStorage.setItem("cookiesAccepted", true); // Salva a aceitação dos cookies
        document.getElementById("cookie-consent-banner").style.display = "none"; // Oculta o banner
    });
});
