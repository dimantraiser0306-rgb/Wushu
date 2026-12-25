import "@fontsource-variable/oswald";
import "../scss/main.scss";

import Swiper from "swiper";
import { Navigation, Pagination, EffectFade } from "swiper/modules";

// 2. импортируем стили свипера
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

// 3. slider
const swiper = new Swiper(".mySwiper", {
    modules: [Navigation, EffectFade], // Обязательно регистрируем модули
    spaceBetween: 30,
    effect: "fade",
    fadeEffect: {
        crossFade: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});

// анимация появления блока advantages
const advantages = document.querySelectorAll(".advantages__block-reasons");

const advantagesObserve = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("advantages__block-reasons-visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.2,
    },
);

advantages.forEach((advantage) => {
    advantagesObserve.observe(advantage);
});

// анимация появления proof__description
const proofDescription = document.querySelector(".proof__description");
const liDescription = document.querySelectorAll(".li__description");

// const blockReasons = document.querySelectorAll(".advantages__block-reasons");

const blockReasonObserve = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            setTimeout(function () {
                liDescription.forEach((i) => i.classList.add("li__description--visible"));
            }, 500);
        }
    });
});
blockReasonObserve.observe(proofDescription);

// leafs move
const leaves = document.querySelectorAll(".leaf");

document.addEventListener("mousemove", (e) => {
    // Вычисляем отклонение курсора от центра экрана (от -0.5 до 0.5)
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;

    leaves.forEach((leaf) => {
        const speed = leaf.getAttribute("data-speed") || 20;
        const moveX = x * speed;
        const moveY = y * speed;

        leaf.style.setProperty("--move-x", `${moveX}px`);
        leaf.style.setProperty("--move-y", `${moveY}px`);
    });
});

// анимация текста с именем
const trainerInfoText = document.querySelectorAll(".trainer__info-wrap--text");
const trainerObserve = new IntersectionObserver(function (items) {
    items.forEach(function (item) {
        if (item.isIntersecting) {
            item.target.classList.add("trainer__info-wrap--text--visible");
        }
    });
});

trainerInfoText.forEach(function (element) {
    trainerObserve.observe(element);
});

// настройка навигации для телефона
const headerBlock = document.querySelector(".header__block");
const nav = document.querySelectorAll(".nav");
const menuBtn = document.querySelector(".menu__btn");
menuBtn.addEventListener("click", function () {
    headerBlock.classList.toggle("header__block-visible");
});

nav.forEach(function (item) {
    item.addEventListener("click", function () {
        headerBlock.classList.remove("header__block-visible");
    });
});

const title = document.querySelector(".title");
const matchMedia = window.matchMedia("(max-width: 650px)");
const oldParent = title.parentNode;
function titleMove(el) {
    if (el.matches) {
        nav[0].prepend(title);
    } else {
        oldParent.prepend(title);
    }
}
matchMedia.addEventListener("change", titleMove);
titleMove(matchMedia);

document.addEventListener("click", function (e) {
    const isMenuOpen = headerBlock.classList.contains("header__block-visible");
    const isClickInsideMenu = e.target.closest(".header__block");
    const isClickOnBtn = e.target.closest(".menu__btn");
    if (isMenuOpen && !isClickInsideMenu && !isClickOnBtn) {
        headerBlock.classList.remove("header__block-visible");
    }
});

// плавный скрол назад при нажатии на logo
