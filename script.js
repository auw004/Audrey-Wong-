var charEl = document.getElementById("character");
var barEl = document.getElementById("progressBar");

window.addEventListener("scroll", function () {
    var scrollTop = window.scrollY;
    var docHeight = document.body.scrollHeight - window.innerHeight;

    var percent = 0;
    if (docHeight > 0) {
        percent = scrollTop / docHeight;
    }

    var maxX = window.innerWidth - 150;
    var x = percent * maxX;
    charEl.style.transform = "translateX(" + x + "px)";

    barEl.style.width = (percent * 100) + "%";
});

