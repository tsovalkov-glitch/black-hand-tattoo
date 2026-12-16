// =========================================
// BLACK HAND TATTOO
// =========================================

const $ = (selector) => document.querySelector(selector);

// =========================================
// Фотографии студии
// =========================================

const works = [

    ["411_0", "Змея на предплечье"],

    ["393_1", "Графика на животе"],

    ["413_0", "Ксеноморф"],

    ["416_0", "Ботанический мотив на руке"],

    ["397_2", "Орнамент на бедре"],

    ["391_1", "Надпись на груди"],

    ["417_0", "Роза"],

    ["419_0", "Оливковая ветвь"],

    ["407_0", "Птицы"],

    ["385_0", "Скорпион"],

    ["376_2", "Бабочка"],

    ["388_1", "Композиция вдоль позвоночника"],

    ["376_1", "Олень на спине"],

    ["379_0", "Миниатюры на кисти"]

];

const path = (index) => {
    return `photos/${works[index][0]}.webp`;
};

// =========================================
// Элементы сайта
// =========================================

const dialog = $("#lightbox");

const cover = $("#cover");

const menu = $("#menu");

const largeImage = $("#largeImage");

const grid = $("#grid");

const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let current = 0;

let slide = 0;

// =========================================
// Просмотр фотографий
// =========================================

function show(index) {

    current = (index + works.length) % works.length;

    const [id, title] = works[current];

    largeImage.src = path(current);

    largeImage.alt = title;

    $("#source").href =
        "https://t.me/black_hand_tattoo/" +
        id.split("_")[0];

    if (!dialog.open) {
        dialog.showModal();
    }

    if (!reduced.matches) {

        largeImage.animate(

            [
                {
                    opacity: 0,
                    transform: "scale(0.97)"
                },

                {
                    opacity: 1,
                    transform: "scale(1)"
                }
            ],

            {
                duration: 300,
                easing: "ease-out"
            }

        );

    }

}

// =========================================
// Создание галереи
// =========================================

function populate(end) {

    for (let i = grid.children.length; i < end; i++) {

        const button = document.createElement("button");

        const image = document.createElement("img");

        image.src = path(i);

        image.alt = works[i][1];

        image.loading = "lazy";

        image.decoding = "async";

        button.setAttribute(
            "aria-label",
            `Увеличить фотографию: ${works[i][1]}`
        );

        button.appendChild(image);

        button.addEventListener("click", () => {
            show(i);
        });

        grid.appendChild(button);

    }

}

// Отображаем первые шесть фотографий

populate(6);

// Кнопка показать ещё

$("#more").addEventListener("click", () => {

    populate(works.length);

    $("#more").hidden = true;

    grid.children[6].focus({
        preventScroll: true
    });

});

// =========================================
// Стили татуировок
// =========================================

const styles = [

    ["Графика", 1],

    ["Ботаника", 3],

    ["Леттеринг", 5],

    ["Миниатюры", 10]

];

styles.forEach(([title, index]) => {

    const button = document.createElement("button");

    button.innerHTML = `

        ${title}

        <svg class="arrow" aria-hidden="true">
            <use href="#arrow"></use>
        </svg>

    `;

    button.addEventListener("click", () => {
        show(index);
    });

    $("#choices").appendChild(button);

});

// =========================================
// Кнопки галереи
// =========================================

$("#close").addEventListener("click", () => {
    dialog.close();
});

$("#galleryPrev").addEventListener("click", () => {
    show(current - 1);
});

$("#galleryNext").addEventListener("click", () => {
    show(current + 1);
});

dialog.addEventListener("click", (event) => {

    if (event.target === dialog) {
        dialog.close();
    }

});

// =========================================
// Слайдер главного экрана
// =========================================

const slides = [12, 2, 13];

function moveSlide(delta) {

    slide = (
        slide + delta + slides.length
    ) % slides.length;

    const index = slides[slide];

    cover.src = path(index);

    cover.alt = works[index][1];

    $("#counter").textContent =
        String(slide + 1).padStart(2, "0") +
        " / " +
        String(slides.length).padStart(2, "0");

    if (!reduced.matches) {

        cover.animate(

            [
                {
                    opacity: 0.1,
                    transform: "scale(1.04)"
                },

                {
                    opacity: 1,
                    transform: "scale(1)"
                }
            ],

            {
                duration: 650,
                easing: "ease-out"
            }

        );

    }

}

$("#heroPrev").addEventListener("click", () => {
    moveSlide(-1);
});

$("#heroNext").addEventListener("click", () => {
    moveSlide(1);
});

// =========================================
// Мобильное меню
// =========================================

function toggleMenu(open) {

    $("#links").classList.toggle("open", open);

    menu.setAttribute(
        "aria-expanded",
        String(open)
    );

    menu.setAttribute(
        "aria-label",
        open ? "Закрыть меню" : "Открыть меню"
    );

    menu.textContent = open ? "×" : "☰";

}

menu.addEventListener("click", () => {

    const isOpen = $("#links")
        .classList.contains("open");

    toggleMenu(!isOpen);

});

document.addEventListener("click", (event) => {

    if (!event.target.closest("#menu")) {
        toggleMenu(false);
    }

});

// =========================================
// Управление клавиатурой
// =========================================

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        toggleMenu(false);
    }

    if (dialog.open) {

        if (event.key === "ArrowRight") {
            show(current + 1);
        }

        if (event.key === "ArrowLeft") {
            show(current - 1);
        }

    } else if (event.target.closest(".slider")) {

        if (event.key === "ArrowRight") {
            moveSlide(1);
        }

        if (event.key === "ArrowLeft") {
            moveSlide(-1);
        }

    }

});

// =========================================
// Свайпы на телефоне
// =========================================

let touchStartX = 0;

let touchStartY = 0;

largeImage.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;

    touchStartY = event.changedTouches[0].screenY;

}, {
    passive: true
});

largeImage.addEventListener("touchend", (event) => {

    const difference =
        event.changedTouches[0].screenX - touchStartX;

    const verticalDifference =
        event.changedTouches[0].screenY - touchStartY;

    if (
        Math.abs(difference) > 50 &&
        Math.abs(difference) > Math.abs(verticalDifference)
    ) {

        if (difference < 0) {
            show(current + 1);
        } else {
            show(current - 1);
        }

    }

}, {
    passive: true
});

// =========================================
// Анимации при прокрутке
// =========================================

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.05
    }

);

document.querySelectorAll(
    "section:not(.hero) > *"
).forEach((element) => {

    observer.observe(element);

});

// =========================================
// Параллакс
// =========================================

let animationRequested = false;

window.addEventListener("scroll", () => {

    if (
        reduced.matches ||
        animationRequested
    ) {
        return;
    }

    animationRequested = true;

    window.requestAnimationFrame(() => {

        if (window.scrollY < window.innerHeight) {

            $(".scene").style.transform =
                `translateY(${window.scrollY * 0.09}px)`;

        }

        animationRequested = false;

    });

}, {
    passive: true
});