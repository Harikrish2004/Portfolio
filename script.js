document.addEventListener("DOMContentLoaded", function () {

    const categoryCards = document.querySelectorAll(".category-card");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    const categoriesSection = document.querySelector(".portfolio-categories");
    const gallery = document.querySelector(".portfolio-gallery");
    const welcome = document.getElementById("portfolioWelcome");
    const backButton = document.getElementById("portfolioBack");

    // Initially show categories only
    gallery.style.display = "none";
    welcome.style.display = "block";

    categoryCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const selectedCategory = card.dataset.filter;

            // Hide all categories
            categoriesSection.style.display = "none";

            // Hide welcome message
            welcome.style.display = "none";

            // Show gallery
            gallery.style.display = "grid";

            // Show back button
            backButton.classList.add("show");

            // Display selected category images
            portfolioItems.forEach(function (item) {

                if (item.classList.contains(selectedCategory)) {
                    item.classList.add("show");
                } else {
                    item.classList.remove("show");
                }

            });

            // Scroll to gallery
            gallery.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

    // Back to categories
    backButton.addEventListener("click", function () {

        categoriesSection.style.display = "grid";
        gallery.style.display = "none";

        welcome.style.display = "block";

        backButton.classList.remove("show");

        portfolioItems.forEach(function (item) {
            item.classList.remove("show");
        });

        categoriesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});