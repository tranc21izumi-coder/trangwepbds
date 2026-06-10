document.addEventListener("DOMContentLoaded", () => {

    const mainImage = document.getElementById("mainImage");
    const thumbs = document.querySelectorAll(".thumb");
    const btnLeft = document.querySelector(".gallery-btn.left");
    const btnRight = document.querySelector(".gallery-btn.right");

    if (!mainImage || thumbs.length === 0) {
        console.log("Gallery không tìm thấy");
        return;
    }

    let currentIndex = 0;

    const images = Array.from(thumbs).map(img => img.src);

    function showImage(index) {

        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;

        currentIndex = index;

        mainImage.src = images[currentIndex];

        thumbs.forEach(t => t.classList.remove("active"));
        thumbs[currentIndex].classList.add("active");
    }

    thumbs.forEach((thumb, index) => {

        thumb.addEventListener("click", () => {
            showImage(index);
        });

    });

    btnLeft.addEventListener("click", () => {
        showImage(currentIndex - 1);
    });

    btnRight.addEventListener("click", () => {
        showImage(currentIndex + 1);
    });

    let startX = 0;

    mainImage.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
    });

    mainImage.addEventListener("touchend", (e) => {

        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;

        if (diff > 50) {
            showImage(currentIndex + 1);
        }

        if (diff < -50) {
            showImage(currentIndex - 1);
        }

    });

});