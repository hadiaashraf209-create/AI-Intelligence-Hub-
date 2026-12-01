
document.addEventListener("DOMContentLoaded", () => {

    console.log("AI Intelligence Hub is ready!");

    const toolCards = document.querySelectorAll(".tool-card");

    toolCards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
            card.style.cursor = "pointer";
        });
    });

    const toolLinks = document.querySelectorAll(".tool-card a");

    toolLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();

            const page = link.getAttribute("href");

            if (page && page !== "#") {
                window.location.href = page;
            }
        });
    });

});
