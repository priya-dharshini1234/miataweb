/* MOBILE ACCORDION LOGIC */
const accordionBtns = document.querySelectorAll(".accordion-btn");

accordionBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const content = btn.nextElementSibling;
        const symbol = btn.querySelector(".symbol");

        if (content.style.display === "block") {
            content.style.display = "none";
            symbol.textContent = "+";
        } else {
            content.style.display = "block";
            symbol.textContent = "-";
        }
    });
});
