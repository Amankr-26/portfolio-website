// Simple jQuery animations & effects
$(document).ready(function () {
    // 1. Fade-in + slide-up animation for all .card sections
    $(".card").each(function (index) {
        const card = $(this);
        setTimeout(function () {
            card.addClass("visible");
        }, 200 * index); // delay for staggered effect
    });

    // 2. Small click animation for buttons
    $(".btn").on("mousedown", function () {
        $(this).css("transform", "scale(0.96)");
    });

    $(document).on("mouseup mouseleave", function () {
        $(".btn").css("transform", "");
    });

    // 3. Navbar glow effect on scroll
    $(window).on("scroll", function () {
        const header = $(".site-header");
        if ($(this).scrollTop() > 20) {
            header.addClass("scrolled");
        } else {
            header.removeClass("scrolled");
        }
    });
});
