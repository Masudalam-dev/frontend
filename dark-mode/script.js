$(".header__button").on ("click", () => {
    $(".header__button").toggleClass("dark-theme");
    $("body").toggleClass("dark-theme");

})

$(".footer__btn").on ("click", () => {
    $("body").toggleClass("dark-theme");
    
    $(".footer__btn").toggleClass("btn-transform");
})