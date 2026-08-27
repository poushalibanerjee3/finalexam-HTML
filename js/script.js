let toggler=document.getElementById('toggler');
toggler.addEventListener('click',toggling);

function toggling()
{
    // alert("Clicked");
    document.querySelector('.navitems').classList.toggle('showNavlist')
}

 const sectorsSwiper = new Swiper(".sectors-slider", {
    slidesPerView: 3,
    spaceBetween: 0,

    loop: true,

    navigation: {
      nextEl: ".sector-arrow",
    },

    breakpoints: {
      0: {
        slidesPerView: 1,
      },

      576: {
        slidesPerView: 2,
      },

      992: {
        slidesPerView: 3,
      },
    },
  });