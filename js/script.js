$('.solutioncard').slick({
  centerMode: true,
  centerPadding: '60px',
  slidesToShow: 2,
  prevArrow:'<buttom><i class="fa-solid fa-arrow-left prev"></i></buttom>',
  nextArrow:'<buttom><i class="fa-solid fa-arrow-right next"></i> </buttom>',

  responsive: [
    {
      breakpoint: 768,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 3
      }
    },
    {
      breakpoint: 480,
      settings: {
        arrows: false,
        centerMode: true,
        centerPadding: '40px',
        slidesToShow: 1
      }
    }
  ]
});




const toggle = document.querySelector('.switch input');

toggle.addEventListener('change', () => {
  if (toggle.checked) {
    console.log('Yearly');
  } else {
    console.log('Monthly');
  }
});



jQuery(document).ready(function($) {
    $('.counter').counterUp({
      delay: 10,
      time: 2000
    });
});





$(document).on('ready', function () {
    // initialization of aos
    AOS.init({
      duration: 650,
      once: true
    });
  });