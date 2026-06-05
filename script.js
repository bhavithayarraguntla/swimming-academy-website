// ==========================
// MOBILE MENU TOGGLE
// ==========================

const mobileMenuBtn =
document.getElementById("mobileMenuBtn");

const navLinks =
document.getElementById("navLinks");

if (mobileMenuBtn && navLinks) {

    mobileMenuBtn.addEventListener(
        "click",
        () => {

            navLinks.classList.toggle(
                "active"
            );

            const spans =
                mobileMenuBtn.querySelectorAll(
                    "span"
                );

            if (
                navLinks.classList.contains(
                    "active"
                )
            ) {

                spans[0].style.transform =
                    "rotate(45deg) translate(5px,5px)";

                spans[1].style.opacity =
                    "0";

                spans[2].style.transform =
                    "rotate(-45deg) translate(6px,-6px)";

                document.body.style.overflow =
                    "hidden";

            } else {

                resetMenu();
            }
        }
    );

    // Close menu on nav click

    document
        .querySelectorAll(
            ".nav-links a"
        )
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    navLinks.classList.remove(
                        "active"
                    );

                    resetMenu();
                }
            );
        });

    function resetMenu() {

        const spans =
            mobileMenuBtn.querySelectorAll(
                "span"
            );

        spans[0].style.transform =
            "none";

        spans[1].style.opacity =
            "1";

        spans[2].style.transform =
            "none";

        document.body.style.overflow =
            "auto";
    }
}

// ==========================
// AUTO CLOSE MENU ON RESIZE
// ==========================

window.addEventListener(
    "resize",
    () => {

        if (
            window.innerWidth > 768
        ) {

            navLinks.classList.remove(
                "active"
            );

            document.body.style.overflow =
                "auto";

            const spans =
                mobileMenuBtn.querySelectorAll(
                    "span"
                );

            spans[0].style.transform =
                "none";

            spans[1].style.opacity =
                "1";

            spans[2].style.transform =
                "none";
        }
    }
);

// ==========================
// SMOOTH SCROLLING
// ==========================

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach(anchor => {

        anchor.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                const target =
                    document.querySelector(
                        this.getAttribute(
                            "href"
                        )
                    );

                if (target) {

                    const offsetTop =
                        target.offsetTop -
                        70;

                    window.scrollTo({
                        top: offsetTop,
                        behavior:
                            "smooth"
                    });
                }
            }
        );
    });

// ==========================
// FORM SUBMISSION
// ==========================

const enrollForm =
document.getElementById(
    "enrollForm"
);

if (enrollForm) {

    enrollForm.addEventListener(
        "submit",
        e => {

            e.preventDefault();

            alert(
                "Thank you! We will contact you soon for your FREE trial class."
            );

            enrollForm.reset();
        }
    );
}

// ==========================
// NAVBAR SCROLL EFFECT
// ==========================

window.addEventListener(
    "scroll",
    () => {

        const navbar =
            document.querySelector(
                ".navbar"
            );

        if (
            window.scrollY > 50
        ) {

            navbar.style.background =
                "rgba(255,255,255,0.98)";

            navbar.style.backdropFilter =
                "blur(10px)";

            navbar.style.boxShadow =
                "0 2px 10px rgba(0,0,0,0.1)";
        } else {

            navbar.style.background =
                "white";

            navbar.style.boxShadow =
                "none";
        }
    }
);

// ==========================
// SCROLL ANIMATION
// ==========================

const observerOptions = {

    threshold: 0.1,

    rootMargin:
        "0px 0px -80px 0px"
};

const observer =
new IntersectionObserver(
    entries => {

        entries.forEach(
            entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.style.opacity =
                        "1";

                    entry.target.style.transform =
                        "translateY(0)";
                }
            }
        );
    },
    observerOptions
);

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const animatedElements =
            document.querySelectorAll(
                `
            .program-card,
            .testimonial-card,
            .gallery-item,
            .stat-item,
            .price-card,
            .faq-item,
            .coach-card
        `
            );

        animatedElements.forEach(
            el => {

                el.style.opacity =
                    "0";

                el.style.transform =
                    "translateY(30px)";

                el.style.transition =
                    "all 0.6s ease";

                observer.observe(el);
            }
        );
    }
);

// ==========================
// ACTIVE NAVBAR LINK
// ==========================

window.addEventListener(
    "scroll",
    () => {

        const sections =
            document.querySelectorAll(
                "section[id]"
            );

        const scrollPosition =
            window.scrollY +
            120;

        sections.forEach(
            section => {

                const sectionTop =
                    section.offsetTop;

                const sectionHeight =
                    section.offsetHeight;

                const sectionId =
                    section.getAttribute(
                        "id"
                    );

                const navLink =
                    document.querySelector(
                        `.nav-links a[href="#${sectionId}"]`
                    );

                if (
                    navLink &&
                    scrollPosition >=
                        sectionTop &&
                    scrollPosition <
                        sectionTop +
                            sectionHeight
                ) {

                    document
                        .querySelectorAll(
                            ".nav-links a"
                        )
                        .forEach(
                            link => {

                                link.style.color =
                                    "#4b5563";

                                link.style.fontWeight =
                                    "normal";
                            }
                        );

                    navLink.style.color =
                        "#2563eb";

                    navLink.style.fontWeight =
                        "bold";
                }
            }
        );
    }
);

// ==========================
// FAQ TOGGLE
// ==========================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const faqQuestions =
            document.querySelectorAll(
                ".faq-question"
            );

        faqQuestions.forEach(
            question => {

                question.addEventListener(
                    "click",
                    function () {

                        const faqItem =
                            this.parentElement;

                        faqItem.classList.toggle(
                            "active"
                        );
                    }
                );
            }
        );
    }
);

// ==========================
// BUTTON HOVER EFFECT
// ==========================

const buttons =
document.querySelectorAll(
    ".btn"
);

buttons.forEach(button => {

    button.addEventListener(
        "mouseenter",
        () => {

            button.style.transform =
                "translateY(-2px)";

            button.style.boxShadow =
                "0 8px 20px rgba(0,0,0,0.15)";
        }
    );

    button.addEventListener(
        "mouseleave",
        () => {

            button.style.transform =
                "translateY(0)";

            button.style.boxShadow =
                "none";
        }
    );
});

// ==========================
// GALLERY CLICK
// ==========================

document
    .querySelectorAll(
        ".gallery-item"
    )
    .forEach(item => {

        item.addEventListener(
            "click",
            () => {

                const title =
                    item.querySelector(
                        ".gallery-overlay h3"
                    );

                console.log(
                    "Clicked:",
                    title.textContent
                );
            }
        );
    });

// ==========================
// LAZY IMAGE LOADING
// ==========================

if (
    "IntersectionObserver" in
    window
) {

    const imageObserver =
        new IntersectionObserver(
            (
                entries,
                observer
            ) => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            const img =
                                entry.target;

                            img.src =
                                img.dataset
                                    .src ||
                                img.src;

                            observer.unobserve(
                                img
                            );
                        }
                    }
                );
            }
        );

    document
        .querySelectorAll(
            "img"
        )
        .forEach(img => {

            imageObserver.observe(
                img
            );
        });
}

// ==========================
// COUNTER ANIMATION
// ==========================

function animateCounter(
    element,
    target,
    duration = 2000
) {

    let start = 0;

    const increment =
        target /
        (duration / 16);

    const timer =
        setInterval(() => {

            start += increment;

            if (
                start >= target
            ) {

                element.textContent =
                    target +
                    (
                        element.dataset
                            .suffix ||
                        ""
                    );

                clearInterval(
                    timer
                );

            } else {

                element.textContent =
                    Math.floor(
                        start
                    ) +
                    (
                        element.dataset
                            .suffix ||
                        ""
                    );
            }
        }, 16);
}

const counterObserver =
new IntersectionObserver(
    entries => {

        entries.forEach(
            entry => {

                if (
                    entry.isIntersecting &&
                    !entry.target.classList.contains(
                        "counted"
                    )
                ) {

                    entry.target.classList.add(
                        "counted"
                    );

                    const text =
                        entry.target.textContent;

                    const number =
                        parseInt(
                            text.replace(
                                /\D/g,
                                ""
                            )
                        );

                    const suffix =
                        text.replace(
                            /[0-9]/g,
                            ""
                        );

                    entry.target.dataset.suffix =
                        suffix;

                    animateCounter(
                        entry.target,
                        number
                    );
                }
            }
        );
    },
    {
        threshold: 0.5
    }
);

document
    .querySelectorAll(
        ".stat-number, .stat-value"
    )
    .forEach(counter => {

        counterObserver.observe(
            counter
        );
    });

console.log(
    "Swimming Academy Website Loaded Successfully!"
);

