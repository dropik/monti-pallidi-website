const MOBILE_BREAKPOINT = 1100;
const LAPTOP_BREAKPOINT = 1550;
const DESKTOP_HEADER_HEIGHT = 137;
const MOBILE_HEADER_HEIGHT = 93;

window.onload = function () {
    if (window.location.href.includes("?locale")) {
        window.location.replace(window.location.origin + window.location.pathname);
    }
}

window.addEventListener("DOMContentLoaded", () => {
    init();
});

function getHeaderHeight() {
    if (window.outerWidth <= MOBILE_BREAKPOINT) {
        return MOBILE_HEADER_HEIGHT;
    } else {
        return DESKTOP_HEADER_HEIGHT;
    }
}

const slidesState = {
    activeControl: 0,
    maxSlides: 2,
    listeners: [],
    update: (activeControl) => {
        slidesState.activeControl = activeControl;
        slidesState.listeners.forEach((listener) => listener());
    },
    autoChange: {
        interval: null,
        start: () => {
            if (slidesState.autoChange.interval === null) {
                slidesState.autoChange.interval = slidesInterval();
            }
        },
        stop: () => {
            if (slidesState.autoChange.interval !== null) {
                clearInterval(slidesState.autoChange.interval);
                slidesState.autoChange.interval = null;
            }
        },
    },
};

const tabsState = {
    activeTab: 0,
    listeners: [],
    update: (activeTab) => {
        tabsState.activeTab = activeTab;
        tabsState.listeners.forEach((listener) => listener());
    },
};

const appBarState = {
    scrollTop: 0,
    isMainSectionVisible: true,
    mobileShow: false,
    listeners: [],
    update: (scrollTop, isMainSectionVisible, mobileShow) => {
        appBarState.scrollTop = scrollTop;
        appBarState.isMainSectionVisible = isMainSectionVisible;
        appBarState.mobileShow = mobileShow;
        appBarState.listeners.forEach((listener) => listener());
    },
};

const languagesMenuState = {
    isOpen: false,
    listeners: [],
    update: (isOpen) => {
        languagesMenuState.isOpen = isOpen;
        languagesMenuState.listeners.forEach((listener) => listener());
    },
};

const dialogState = {
    isOpen: false,
    card: undefined,
    freeSpace: undefined,
    listeners: [],
    update: (isOpen, card, freeSpace) => {
        dialogState.isOpen = isOpen;
        dialogState.card = card;
        dialogState.freeSpace = freeSpace;
        dialogState.listeners.forEach(listener => listener());
    },
};

const formState = {
    name: "",
    email: "",
    body: "",
    recaptchaToken: "",
    status: "compiling",
    listeners: [],
    update: (name, email, body, recaptchaToken, status) => {
        formState.name = name;
        formState.email = email;
        formState.body = body;
        formState.recaptchaToken = recaptchaToken;
        formState.status = status;
        formState.listeners.forEach(listener => listener());
    },
};

const errorState = {
    message: "",
    show: false,
    listeners: [],
    update: (message, show) => {
        errorState.message = message;
        errorState.show = show;
        errorState.listeners.forEach(listener => listener());
    },
};

function init() {
    initHeaderActions();
    initSliderControls();
    initTabControls();
    initAppBar();
    initLanguagesMenu();
    initCards();
    initRoomCards();
    initFormComponents();
    initSnackbar();
    initAppearables();
}

function initHeaderActions() {
    const actions = Array.from(document.querySelectorAll("header .actions .button"))
        .filter(action => action.dataset && action.dataset.target);
    actions.forEach((action) => {
        if (action.dataset === undefined || action.dataset.target === undefined) {
            return;
        }

        const target = document.querySelector(`#${action.dataset.target}`);
        if (!target) {
            return;
        }

        action.addEventListener("click", (_) => {
            const bodyRect = document.body.getBoundingClientRect();
            const rect = target.getBoundingClientRect();
            const offset = rect.y - bodyRect.y - getHeaderHeight();
            window.scrollTo({
                top: offset,
                left: 0,
                behavior: "smooth",
            });
            appBarState.update(appBarState.scrollTop, appBarState.isMainSectionVisible, false);
        });
    });

    const navigationSelection = document.querySelector("header .actions .navigation-selection");
    if (navigationSelection) {
        const firstAction = actions[0];
        const actionRect = firstAction.getBoundingClientRect();
        navigationSelection.style.setProperty("height", `${firstAction.clientHeight}px`);
        navigationSelection.style.setProperty("transform", `translateX(${actionRect.x}px)`);
    }

    const targets = actions.map(action => document.querySelector(`#${action.dataset.target}`));
    window.addEventListener("scroll", () => {
        renderActionButtons(actions, targets, navigationSelection);
    });
}

function renderActionButtons(actions, targets, navigationSelection) {
    const rects = targets.map(target => target.getBoundingClientRect());
    const bodyRect = document.body.getBoundingClientRect();
    const headerHeight = getHeaderHeight();
    actions.forEach(action => action.classList.remove("active"));
    for (let i = rects.length - 1; i >= 0; i--) {
        const offset = rects[i].y - bodyRect.y - headerHeight;
        if (window.scrollY >= offset - 1) {
            const action = actions[i];
            const actionRect = action.getBoundingClientRect();
            action.classList.add("active");
            setTimeout(() => {
                navigationSelection.classList.remove("hidden");
                navigationSelection.style.setProperty("transform", `translateX(${actionRect.x}px)`);
                navigationSelection.style.setProperty("width", `${actionRect.width}px`);
            }, 1);
            break;
        }
        if (i == 0) {
            navigationSelection.classList.add("hidden");
        }
    }
}

function initSliderControls() {
    slidesState.listeners.push(renderControls);
    slidesState.listeners.push(renderSlides);

    const controls = document.querySelectorAll("#rifugio .slider-control");
    controls.forEach((control) => {
        if (
            control.dataset === undefined ||
            control.dataset.slide === undefined
        ) {
            return;
        }

        control.addEventListener("click", (_) => {
            const index = Number.parseInt(control.dataset.slide);
            slidesState.autoChange.stop();
            slidesState.update(index);
            slidesState.autoChange.start();
        });
    });

    const rifugio = document.querySelector("#rifugio");
    tryStartAutoChange(rifugio);
    window.addEventListener("scroll", (_) => {
        tryStartAutoChange(rifugio);
    });
}

function tryStartAutoChange(rifugio) {
    const boundingRect = rifugio.getBoundingClientRect();
    const topOffset = boundingRect.top - window.innerHeight;
    const bottomOffset = boundingRect.bottom - window.innerHeight;
    if (topOffset <= 0 && bottomOffset >= -window.innerHeight) {
        slidesState.autoChange.start();
    } else {
        slidesState.autoChange.stop();
    }
}

function renderControls() {
    const controls = document.querySelectorAll("#rifugio .slider-control");
    controls.forEach((control) => {
        if (
            control.dataset === undefined ||
            control.dataset.slide === undefined
        ) {
            return;
        }

        const index = Number.parseInt(control.dataset.slide);
        if (index === slidesState.activeControl) {
            control.classList.add("active");
        } else {
            control.classList.remove("active");
        }
    });
}

function renderSlides() {
    const slides = document.querySelectorAll("#rifugio .slide");
    slides.forEach((slide) => {
        if (
            slide.dataset === undefined ||
            slide.dataset.slide === undefined
        ) {
            return;
        }

        const index = Number.parseInt(slide.dataset.slide);
        if (index === slidesState.activeControl) {
            slide.classList.add("active");
        } else {
            slide.classList.remove("active");
        }
    });
}

function slidesInterval() {
    return setInterval(() => {
        const nextControl =
            (slidesState.activeControl + 1) % slidesState.maxSlides;
        slidesState.update(nextControl);
    }, 5000);
}

function initTabControls() {
    tabsState.listeners.push(renderTabControls);
    tabsState.listeners.push(renderTabs);
    tabsState.listeners.push(renderHtml);

    const controls = document.querySelectorAll(".activity-tabs .button");
    controls.forEach((control) => {
        if (
            control.dataset === undefined ||
            control.dataset.tab === undefined
        ) {
            return;
        }

        control.addEventListener("click", (_) => {
            const index = Number.parseInt(control.dataset.tab);
            tabsState.update(index);
        });
    });

    const tabs = document.querySelectorAll(".tab");
    tabs.forEach((tab) => {
        if (tab.dataset === undefined || tab.dataset.tab === undefined || tab.dataset.cards === undefined) {
            return;
        }

        const cards = Number.parseInt(tab.dataset.cards);

        const tabState = {
            tab: tab.dataset.tab,
            activeCard: 0,
            listeners: [],
        };
        tabState.update = (activeCard, aboutToClick) => {
            tabState.activeCard = activeCard;
            tabState.aboutToClick = aboutToClick;
            tabState.listeners.forEach(listener => listener());
        }

        tabState.listeners.push(() => renderActivityCards(tabState));

        const leftNavigations = tab.querySelectorAll(".navigation-left");
        leftNavigations.forEach((nav) => {
            nav.addEventListener("click", (_) => {
                let nextCard = tabState.activeCard - 1;
                if (nextCard < 0) {
                    nextCard = cards - 1;
                }
                tabState.update(tabState.activeCard, { nextCard, direction: "left" });
                setTimeout(() => tabState.update(nextCard, undefined), 1);
            });
        });
        const rightNavigations = tab.querySelectorAll(".navigation-right");
        rightNavigations.forEach((nav) => {
            nav.addEventListener("click", (_) => {
                var nextCard = (tabState.activeCard + 1) % cards;
                tabState.update(tabState.activeCard, { nextCard, direction: "right" });
                setTimeout(() => tabState.update(nextCard, undefined), 1);
            });
        });

        renderActivityCards(tabState);
    });
}

function renderTabControls() {
    const controls = document.querySelectorAll(".activity-tabs .button");
    controls.forEach((control) => {
        if (
            control.dataset === undefined ||
            control.dataset.tab === undefined
        ) {
            return;
        }

        const index = Number.parseInt(control.dataset.tab);
        if (index === tabsState.activeTab) {
            control.classList.add("active");
        } else {
            control.classList.remove("active");
        }
    });
}

function renderTabs() {
    const tabs = document.querySelectorAll(".tab-container .tab");
    tabs.forEach((tab) => {
        if (tab.dataset === undefined || tab.dataset.tab === undefined || tab.dataset.cards === undefined) {
            return;
        }

        const index = Number.parseInt(tab.dataset.tab);
        if (index === tabsState.activeTab) {
            tab.classList.add("active");
        } else {
            tab.classList.remove("active");
        }
    });
}

function renderHtml() {
    const html = document.querySelector("html");
    if (tabsState.activeTab === 1) {
        html.classList.add("winter");
    } else {
        html.classList.remove("winter");
    }
}

function renderActivityCards(tab) {
    const cards = document.querySelectorAll(`.tab-container .tab[data-tab="${tab.tab}"] .activity-card`);
    cards.forEach((card) => {
        if (card.dataset === undefined || card.dataset.activityCard === undefined) {
            return;
        }
        card.classList.remove("right");
        card.classList.remove("left");
        const index = Number.parseInt(card.dataset.activityCard);
        if (index === tab.activeCard) {
            card.classList.add("active");
        } else {
            card.classList.remove("active");
            if (tab.aboutToClick) {
                if (index === tab.aboutToClick.nextCard) {
                    if (tab.aboutToClick.direction === "left") {
                        card.classList.add("left");
                    } else if (tab.aboutToClick.direction === "right") {
                        card.classList.add("right");
                    }
                }
            }
        }
    })
}

function initAppBar() {
    appBarState.listeners.push(renderAppBar);
    appBarState.listeners.push(renderToggleButton);

    const mainSection = document.querySelector("#main");
    appBarState.update(
        window.scrollY,
        checkMainSectionVisible(mainSection),
        false
    );

    window.addEventListener("scroll", (event) => {
        if (!appBarState.mobileShow) {
            appBarState.update(
                window.scrollY,
                checkMainSectionVisible(mainSection),
                appBarState.mobileShow
            );
        }
    });

    const showAppBarButton = document.querySelector("#showAppBar");
    showAppBarButton.addEventListener("click", (_) => {
        appBarState.update(
            window.scrollY,
            checkMainSectionVisible(mainSection),
            !appBarState.mobileShow
        );
        languagesMenuState.update(false);
    });
}

const APP_BAR_STATE_CHANGE_OFFSET = 100;

function checkMainSectionVisible(mainSection) {
    const boundingRect = mainSection.getBoundingClientRect();
    const topOffset = boundingRect.top - window.innerHeight;
    const bottomOffset = boundingRect.bottom - window.innerHeight;
    if (
        topOffset <= 0 &&
        bottomOffset + window.innerHeight >= getHeaderHeight() + 1
    ) {
        return true;
    } else {
        return false;
    }
}

function renderAppBar() {
    const header = document.querySelector("header");

    if (!appBarState.isMainSectionVisible) {
        header.classList.add("shrinked");
    } else {
        header.classList.remove("shrinked");
    }

    if (
        appBarState.scrollTop > APP_BAR_STATE_CHANGE_OFFSET &&
        appBarState.isMainSectionVisible
    ) {
        header.classList.add("hidden");
    } else {
        header.classList.remove("hidden");
    }

    if (appBarState.mobileShow) {
        header.classList.add("show-actions");
    } else {
        header.classList.remove("show-actions");
    }
}

function renderToggleButton() {
    const toggleButtonIcon = document.querySelector(
        "#showAppBar .toggle-button-icon"
    );
    if (appBarState.mobileShow) {
        toggleButtonIcon.classList.remove("fa-bars");
        toggleButtonIcon.classList.add("fa-xmark");
    } else {
        toggleButtonIcon.classList.remove("fa-xmark");
        toggleButtonIcon.classList.add("fa-bars");
    }
}

function initLanguagesMenu() {
    languagesMenuState.listeners.push(renderLanguagesMenu);

    const button = document.querySelector("#languagesMenuButton");
    button.addEventListener("click", (_) => {
        languagesMenuState.update(!languagesMenuState.isOpen);
    });

    window.addEventListener("scroll", (_) => {
        languagesMenuState.update(false);
    });

    const backdrop = document.querySelector(".backdrop");
    backdrop.addEventListener("click", (_) => {
        languagesMenuState.update(false);
    });
}

function renderLanguagesMenu() {
    const menu = document.querySelector(".languages-menu");
    const backdrop = document.querySelector(".backdrop");
    const button = document.querySelector("#languagesMenuButton");
    const caretIcon = button.querySelector(".fa-solid");
    if (languagesMenuState.isOpen) {
        menu.classList.add("show");
        backdrop.classList.add("show");
        button.classList.add("toggle");
        caretIcon.classList.remove("fa-caret-down");
        caretIcon.classList.add("fa-caret-up");
    } else {
        menu.classList.remove("show");
        backdrop.classList.remove("show");
        button.classList.remove("toggle");
        caretIcon.classList.remove("fa-caret-up");
        caretIcon.classList.add("fa-caret-down");
    }
}

function initCards() {
    const backdrop = document.querySelector("#dialogBackdrop");
    if (backdrop) {
        backdrop.addEventListener("click", () => closeDialog(backdrop));
    }

    const cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
        const parent = card.parentElement;
        const moreContainer = card.querySelector(".more-container");

        const expandableClass = card.classList.contains("fully-expandable")
            ? "fullyExpandable"
            : (card.classList.contains("locally-expandable") ? "locallyExpandable" : "notExpandable");

        card.addEventListener("click", (event) => {
            if (card.classList.contains("expanding")) {
                return;
            }
            if (expandableClass === "notExpandable") {
                return;
            }
            if (dialogState.isOpen || dialogState.card || dialogState.freeSpace) {
                return;
            }

            event.stopPropagation();

            const scaleFactor = window.innerWidth <= MOBILE_BREAKPOINT ? 1 : 1.01;
            const rect = card.getBoundingClientRect();
            const originalWidth = rect.width / scaleFactor;
            const originalHeight = rect.height / scaleFactor;
            const freeSpace = document.createElement("div");
            freeSpace.style.setProperty("width", `${originalWidth}px`);
            freeSpace.style.setProperty("height", `${originalHeight}px`);
            freeSpace.style.setProperty("flex-shrink", "0");
            if (expandableClass === "fullyExpandable" || window.innerWidth > MOBILE_BREAKPOINT) {
                parent.insertBefore(freeSpace, card);
            }

            card.classList.add("expanding");
            card.style.setProperty("width", `${rect.width}px`);
            if (window.innerWidth <= MOBILE_BREAKPOINT) {
                card.style.setProperty("height", `${rect.height}px`);
            }
            card.style.setProperty("transform", `translateX(${rect.x}px) translateY(${rect.y}px)`);
            dialogState.update(true, card, freeSpace);
            if (expandableClass === "fullyExpandable" || window.innerWidth > MOBILE_BREAKPOINT) {
                backdrop.classList.remove("hidden");
                if (expandableClass === "locallyExpandable") {
                    backdrop.classList.add("light");
                }
                document.body.classList.add("show-dialog");
            }

            setTimeout(() => {
                card.classList.add("expanded");
                const buttonText = card.querySelector(".icon-button span");
                if (buttonText) {
                    const text = buttonText.innerHTML;
                    const font = getCanvasFont(buttonText);
                    buttonText.style.setProperty("width", `calc(${getTextWidth(text, font)}px + 0.75rem)`);
                }

                let newWidth = originalWidth;
                if (expandableClass === "fullyExpandable") {
                    newWidth = Math.min(MOBILE_BREAKPOINT, window.innerWidth - remToPx(8));
                } else if (expandableClass === "locallyExpandable") {
                    newWidth = 550;
                }

                let newHeight = originalHeight;
                const image = card.querySelector(".image-container");
                if (image && expandableClass === "fullyExpandable") {
                    const imageRect = image.getBoundingClientRect();
                    const originalImageHeight = imageRect.height;
                    const newImageHeight = Math.min(window.innerWidth <= LAPTOP_BREAKPOINT ? 375 : 550, (window.innerWidth - remToPx(8)) / 2);
                    const imageHeightIncrease = newImageHeight - originalImageHeight;
                    newHeight += imageHeightIncrease;
                }

                if (moreContainer) {
                    const firstChild = moreContainer.firstElementChild;
                    if (firstChild) {
                        const childRect = firstChild.getBoundingClientRect();
                        moreContainer.style.setProperty("height", `${childRect.height}px`);
                        newHeight += childRect.height;
                    }
                }

                if (window.innerWidth <= MOBILE_BREAKPOINT) {
                    if (expandableClass === "fullyExpandable") {
                        newWidth = window.innerWidth;
                        newHeight = window.innerHeight;
                        card.style.setProperty("height", `${newHeight}px`);
                    } else if (expandableClass === "locallyExpandable") {
                        newWidth = originalWidth;
                    }
                }

                card.style.setProperty("width", `${newWidth}px`);

                let x = rect.x;
                let y = rect.y;

                if (expandableClass === "fullyExpandable") {
                    x = (window.innerWidth - newWidth) / 2;
                    y = (window.innerHeight - newHeight) / 2;
                } else if (expandableClass === "locallyExpandable") {
                    const centerX = rect.x + rect.width / 2;
                    x = Math.max(remToPx(2), centerX - newWidth / 2);
                    if (x + newWidth > window.innerWidth - remToPx(2)) {
                        x = window.innerWidth - remToPx(2) - newWidth;
                    }

                    y = Math.max(remToPx(2), rect.y);
                    if (y + newHeight > window.innerHeight - remToPx(2)) {
                        y = window.innerHeight - remToPx(2) - newHeight;
                    }
                }
                card.style.setProperty("transform", `translateX(${x}px) translateY(${y}px)`);
            }, 1);
        });

        card.addEventListener("transitionend", (event) => {
            if (!dialogState.isOpen) {
                if (event.target === card && event.elapsedTime > 0.1 &&
                    event.propertyName === "width" ||

                    window.innerWidth <= MOBILE_BREAKPOINT &&
                    expandableClass === "locallyExpandable" &&
                    event.target === moreContainer &&
                    event.elapsedTime > 0.1 &&
                    event.propertyName === "height") {

                    card.classList.remove("expanded");
                    setTimeout(() => {
                        card.classList.remove("shrinking");
                        card.style.removeProperty("width");
                        card.style.removeProperty("height");
                        card.style.removeProperty("transform");
                        card.style.setProperty("position", "relative");
                        if (dialogState.freeSpace) {
                            dialogState.freeSpace.remove();
                        }
                        if (backdrop) {
                            backdrop.style.removeProperty("opacity");
                            backdrop.classList.remove("light");
                            backdrop.classList.add("hidden");
                        }
                        document.body.classList.remove("show-dialog");
                        setTimeout(() => {
                            card.classList.remove("expanding");
                            card.style.removeProperty("position");
                            dialogState.update(false, undefined, undefined);
                        }, 100);
                    }, 1);
                }
            }
        });

        const goBack = card.querySelector(".go-back");
        if (goBack) {
            goBack.addEventListener("click", () => closeDialog(backdrop));
        }

        const imageContainer = card.querySelector(".image-container");
        if (imageContainer) {
            let currentSlide = 0;
            const controls = Array.from(imageContainer.querySelectorAll(".slider-control"))
                .filter(control => control.dataset && control.dataset.slide);
            controls.forEach(control => {
                if (!control.dataset || !control.dataset.slide) {
                    return;
                }

                const index = Number.parseInt(control.dataset.slide);

                control.addEventListener("click", () => {
                    imageContainer.classList.remove(`slide-${currentSlide}`);
                    imageContainer.classList.add(`slide-${index}`);
                    const currentControl = controls[currentSlide];
                    currentControl.classList.remove("active");
                    control.classList.add("active");
                    currentSlide = index;
                });
            });

            const dragThreshold = 50;
            let currentDrag = 0;
            let imageChanged = false;
            let prevX = 0;
            let touchStarted = false;
            imageContainer.addEventListener("touchstart", (event) => {
                if (!dialogState.isOpen) {
                    return;
                }

                if (touchStarted) {
                    return;
                }

                prevX = event.touches[0].screenX;
                touchStarted = true;
            });

            imageContainer.addEventListener("touchmove", (event) => {
                if (!touchStarted) {
                    return;
                }

                if (imageChanged) {
                    return;
                }

                const diff = event.touches[0].screenX - prevX;
                currentDrag += diff;
                prevX = event.touches[0].screenX;

                if (Math.abs(currentDrag) >= dragThreshold) {
                    if (currentDrag < 0) {    // drag to the right
                        if (currentSlide === controls.length - 1) {
                            return;
                        }

                        imageContainer.classList.remove(`slide-${currentSlide}`);
                        imageContainer.classList.add(`slide-${currentSlide + 1}`);
                        controls[currentSlide].classList.remove("active");
                        controls[currentSlide + 1].classList.add("active");
                        currentSlide++;
                        imageChanged = true;
                    } else {        // drag to the left
                        if (currentSlide === 0) {
                            return;
                        }

                        imageContainer.classList.remove(`slide-${currentSlide}`);
                        imageContainer.classList.add(`slide-${currentSlide - 1}`);
                        controls[currentSlide].classList.remove("active");
                        controls[currentSlide - 1].classList.add("active");
                        currentSlide--;
                        imageChanged = true;
                    }
                }
            });

            imageContainer.addEventListener("touchend", (event) => {
                if (event.touches.length === 0) {
                    touchStarted = false;
                    prevX = 0;
                    currentDrag = 0;
                    imageChanged = false;
                }
            });

            imageContainer.addEventListener("touchcancel", (event) => {
                if (event.touches.length === 0) {
                    touchStarted = false;
                    prevX = 0;
                    currentDrag = 0;
                    imageChanged = false;
                }
            });
        }

        window.addEventListener("resize", () => {
            if (window.innerWidth > MOBILE_BREAKPOINT) {
                return;
            }

            const card = dialogState.card;
            if (!dialogState.isOpen || !card) {
                return;
            }

            card.style.setProperty("width", `${window.innerWidth}px`);
            card.style.setProperty("height", `${window.innerHeight}px`);
        });

        const links = card.querySelectorAll("a");
        links.forEach(link => {
            link.addEventListener("click", (e) => {
                e.stopPropagation();
            });
        });
    });
}

function closeDialog(backdrop) {
    const card = dialogState.card;
    const freeSpace = dialogState.freeSpace;
    if (card && freeSpace) {
        const originalRect = freeSpace.getBoundingClientRect();
        card.classList.add("shrinking");
        const scaleFactor = window.innerWidth <= MOBILE_BREAKPOINT ? 1 : 1.01;
        card.style.setProperty("width", `${originalRect.width * scaleFactor}px`);
        if (window.innerWidth <= MOBILE_BREAKPOINT) {
            card.style.setProperty("height", `${originalRect.height}px`);
        }
        card.style.setProperty("transform", `translateX(${originalRect.x}px) translateY(${originalRect.y}px)`);
        const buttonText = card.querySelector(".icon-button span");
        if (buttonText) {
            buttonText.style.removeProperty("width");
        }
        const moreContainer = card.querySelector(".more-container");
        if (moreContainer) {
            moreContainer.style.removeProperty("height");
        }
        if (backdrop) {
            backdrop.style.setProperty("opacity", "0");
        }
        dialogState.update(false, dialogState.card, dialogState.freeSpace);
    }
}

function initRoomCards() {
    const rows = document.querySelectorAll(".rooms-container > .row");
    rows.forEach(row => {
        const contents = Array.from(row.querySelectorAll(".content"));
        window.addEventListener("resize", () => {
            renderRoomCardGroup(contents);
        });
        renderRoomCardGroup(contents);
    });
}

function renderRoomCardGroup(contents) {
    if (window.innerWidth <= MOBILE_BREAKPOINT) {
        contents.forEach(content => {
            content.style.removeProperty("min-height");
        });
        return;
    }

    let maxHeight = 0;
    let maxSizeContent = undefined;
    const unrestrictedContents = contents.filter(content => content.style.getPropertyValue("min-height") === "");
    unrestrictedContents.forEach(content => {
        const height = content.getBoundingClientRect().height;
        if (height > maxHeight) {
            maxHeight = height;
            maxSizeContent = content;
        }
    });
    contents.filter(content => content != maxSizeContent).forEach(content => {
        content.style.setProperty("min-height", `${maxHeight}px`);
    });
}

function initFormComponents() {
    const form = document.querySelector("#contactUs .form");
    if (!form) {
        return;
    }
    formState.listeners.push(() => renderForm(form));

    const sendEmailButton = form.querySelector("#sendEmail");
    if (sendEmailButton) {
        sendEmailButton.addEventListener("click", () => {
            if (sendEmailButton.classList.contains("disabled")) {
                return;
            }

            sendEmail();
            formState.update(formState.name, formState.email, formState.body, formState.recaptchaToken, "sending");
        });
        formState.listeners.push(() => renderSendEmailButton(sendEmailButton));
        renderSendEmailButton(sendEmailButton);
    }

    const nameField = form.querySelector("#name");
    if (nameField) {
        nameField.addEventListener("input", (event) => {
            formState.update(event.target.value, formState.email, formState.body, formState.recaptchaToken, "compiling");
        });
    }

    const emailField = form.querySelector("#email");
    if (emailField) {
        emailField.addEventListener("input", (event) => {
            formState.update(formState.name, event.target.value, formState.body, formState.recaptchaToken, "compiling");
        });
    }

    const bodyField = form.querySelector("#body");
    if (bodyField) {
        bodyField.addEventListener("input", (event) => {
            formState.update(formState.name, formState.email, event.target.value, formState.recaptchaToken, "compiling");
        });
    }

    const loader = form.querySelector(".loader");
    if (loader) {
        formState.listeners.push(() => renderLoader(loader));
    }

    const sentSuccessfullyMessage = document.querySelector("#contactUs .send-success-message");
    if (sentSuccessfullyMessage) {
        const formRect = form.getBoundingClientRect();
        formState.listeners.push(() => renderSendSuccessfullyMessage(formRect.height, sentSuccessfullyMessage));
    }
}

async function sendEmail() {
    try {
        const response = await fetch("/api/email", {
            method: "POST",
            mode: "same-origin",
            cache: "no-cache",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: formState.name,
                email: formState.email,
                body: formState.body,
                recaptchaToken: formState.recaptchaToken,
            }),
        });
        if (response.ok) {
            console.log("Email sent!");
            formState.update(formState.name, formState.email, formState.body, formState.recaptchaToken, "sent");
        } else {
            const json = await response.json();
            const errorMessage = `Error occured while sending email: ${JSON.stringify(json)}`;
            console.error(errorMessage);
            formState.update(formState.name, formState.email, formState.body, formState.recaptchaToken, "compiling");
            errorState.update(errorMessage, true);
        }
    } catch (exception) {
        const errorMessage = `Error occured while sending email: ${JSON.stringify(exception)}`;
        console.error(errorMessage);
        formState.update(formState.name, formState.email, formState.body, formState.recaptchaToken, "compiling");
        errorState.update(errorMessage, true);
    }
}

function renderForm(form) {
    if (formState.status === "sent") {
        form.classList.add("hidden");
    } else {
        form.classList.remove("hidden");
    }
}

function renderSendEmailButton(sendEmailButton) {
    sendEmailButton.classList.remove("hidden");

    if (!formState.name || formState.name === "") {
        sendEmailButton.classList.add("disabled");
        return;
    }
    if (!formState.email || formState.email === "") {
        sendEmailButton.classList.add("disabled");
        return;
    }
    if (!formState.body || formState.body === "") {
        sendEmailButton.classList.add("disabled");
        return;
    }
    if (!formState.recaptchaToken || formState.recaptchaToken === "") {
        sendEmailButton.classList.add("disabled");
        return;
    }
    if (formState.status === "sent") {
        sendEmailButton.classList.add("disabled");
        return;
    }

    sendEmailButton.classList.remove("disabled");

    if (formState.status === "sending") {
        sendEmailButton.classList.add("hidden");
    }
}

function renderLoader(loader) {
    if (formState.status === "sending") {
        loader.classList.remove("hidden");
    } else {
        loader.classList.add("hidden");
    }
}

function renderSendSuccessfullyMessage(formHeight, message) {
    if (formState.status === "sent") {
        message.classList.remove("hidden");
        message.style.setProperty("min-height", `${formHeight}px`);
    } else {
        message.classList.add("hidden");
        message.style.removeProperty("min-height");
    }
}

function onReCaptcha(response) {
    formState.update(formState.name, formState.email, formState.body, response, "compiling");
}

function onReCaptchaExpired() {
    formState.update(formState.name, formState.email, formState.body, "", formState.status);
}

function onReCaptchaError() {
    formState.update(formState.name, formState.email, formState.body, "", "compiling");
}

function initSnackbar() {
    const snackbar = document.querySelector(".snackbar");
    if (!snackbar) {
        return;
    }

    const snackbarMessage = snackbar.querySelector(".message");
    if (snackbarMessage) {
        errorState.listeners.push(() => renderSnackbar(snackbar, snackbarMessage));
    }

    const dismissButton = snackbar.querySelector(".button");
    if (dismissButton) {
        dismissButton.addEventListener("click", () => {
            errorState.update(errorState.message, false);
        });
    }
}

function renderSnackbar(snackbar, messageEl) {
    if (errorState.show) {
        if (!snackbar.classList.contains("show")) {
            messageEl.innerHTML = errorState.message;
            snackbar.classList.add("show");
        } else {
            snackbar.classList.remove("show");
            setTimeout(() => {
                messageEl.innerHTML = errorState.message;
                snackbar.classList.add("show");
            }, 300);
        }
    } else {
        snackbar.classList.remove("show");
    }
}

function initAppearables() {
    const appearables = document.querySelectorAll(".appearable");
    window.addEventListener("scroll", () => renderAppearables(appearables));
    renderAppearables(appearables);
}

function renderAppearables(appearables) {
    appearables.forEach(appearable => {
        const rect = appearable.getBoundingClientRect();
        if (rect.y <= window.innerHeight * 0.85) {
            appearable.classList.add("show");
        } else {
            appearable.classList.remove("show");
        }
    });
}

function getTextWidth(text, font) {
    // re-use canvas object for better performance
    const canvas = getTextWidth.canvas || (getTextWidth.canvas = document.createElement("canvas"));
    const context = canvas.getContext("2d");
    context.font = font;
    const metrics = context.measureText(text);
    return metrics.width;
}

function getCssStyle(element, prop) {
    return window.getComputedStyle(element, null).getPropertyValue(prop);
}

function getCanvasFont(el = document.body) {
    const fontWeight = getCssStyle(el, 'font-weight') || 'normal';
    const fontSize = getCssStyle(el, 'font-size') || '16px';
    const fontFamily = getCssStyle(el, 'font-family') || 'Times New Roman';

    return `${fontWeight} ${fontSize} ${fontFamily}`;
}

function remToPx(rem) {
    return rem * parseFloat(getComputedStyle(document.documentElement).fontSize);
}