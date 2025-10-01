
// import '../js/click';
// import '../js/tabs'
// import Swiper from 'swiper';
// import {Pagination, Autoplay } from 'swiper/modules';

// import 'swiper/css';
// import 'swiper/css/pagination';
// import 'swiper/css/autoplay';
// import '../style.css';


// const swiper = new Swiper('.swiper', {
//     modules: [Pagination, Autoplay],
//     autoplay:true,
//     pagination:{
//         el: '.swiper-pagination',
//     }
// })


  document.addEventListener("DOMContentLoaded", () => {
    const swiper = new Swiper('.swiper', {
      loop: true,
    //   autoplay: {
    //       delay: 3000,
    //     //   disableOnInteraction: false, 

    //   },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
    });
  });


