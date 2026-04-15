// After 3.5 seconds hide preloader and show content
$(document).ready(function () {
  setTimeout(function () {
    $(".wrapper").fadeOut("slow", function () {
      $(".content").fadeIn("slow");
    });
  }, 3500);
});
