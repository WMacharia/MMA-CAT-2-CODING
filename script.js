const video = document.getElementById("wildlifeVideo");
const button = document.getElementById("toggleBtn");
const rewindBtn = document.getElementById("rewindBtn");
const forwardBtn = document.getElementById("forwardBtn");

button.addEventListener("click", function () {

    if (video.style.display === "none") {
        video.style.display = "inline-block";
        video.play();
    } else {

        if (video.paused) {
            video.play();
        } else {
            video.style.display = "none";
        }

    }

});