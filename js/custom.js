
$('.banner-section .owl-carousel').owlCarousel({
            loop:true,
            margin:10,
            nav:true,
            autoplay:true,
            autoplayspeed:2000,
            items:1,
            
         })
        
         $('.middle-section .owl-carousel').owlCarousel({
            loop:true,
            margin:20,
            nav:true,
            autoplay:true,
            autoplayspeed:3000,
            responsive:{
                0:{
                    items:1
                },
                600:{
                    items:3
                },
                1000:{
                    items:4
                }
            }
         });


$('.last-section .owl-carousel').owlCarousel({
            loop:true,
            margin:20,
            nav:true,
            autoplay:true,
            autoplayspeed:500,
            items:6,
            responsive:{
                0:{
                    items:1
                },
                600:{
                    items:3
                },
                1000:{
                    items:6
                }
            }
         });
