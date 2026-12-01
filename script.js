
const hero = document.querySelector(".hero");

if (hero) {
    hero.addEventListener("mousemove", (event) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 12;
        const y = (event.clientY / window.innerHeight - 0.5) * 12;

        hero.style.setProperty("--move-x", `${x}px`);
        hero.style.setProperty("--move-y", `${y}px`);
    });

    hero.addEventListener("mouseleave", () => {
        hero.style.setProperty("--move-x", "0px");
        hero.style.setProperty("--move-y", "0px");
    });
}

// Interactive 3D Menu Card Effect

const menuCards = document.querySelectorAll(".menu-card");

menuCards.forEach((card) => {

    card.addEventListener("mousemove", (event) => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
    });

});

// 3D About Image Effect

const aboutImage = document.querySelector(".about-image");

if (aboutImage) {

    aboutImage.addEventListener("mousemove", (event) => {

        const rect = aboutImage.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        aboutImage.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    aboutImage.addEventListener("mouseleave", () => {
        aboutImage.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });

}
// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".about, .menu, .experience, .reservation, .contact"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});