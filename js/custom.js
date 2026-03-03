$(function () {
    'use strict'

    // MENU + SMOOTHSCROLL (digabung jadi satu)
    $('.navbar .nav-link').on('click', function(event) {
        var $anchor = $(this);
        var target = $anchor.attr('href');

        // Tutup navbar collapse (mobile)
        $(".navbar-collapse").collapse('hide');

        // Smooth scroll ke section
        if (target && $(target).length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: $(target).offset().top - 49
            }, 1000);
        }
    });

    // NAVBAR SCROLL EFFECT
    $(window).on('scroll', function() {
        var b = $(window).scrollTop();
        if (b > 72) {
            $(".navbar").addClass("scroll");
        } else {
            $(".navbar").removeClass("scroll");
        }
    });

    // TESTIMONIALS CAROUSEL
    $('#testimonials-carousel').owlCarousel({
        loop: true,
        margin: 10,
        responsiveClass: true,
        responsive: {
            0:    { items: 1 },
            900:  { items: 2 },
            1200: { items: 3, loop: false }
        }
    });

});