const MOBILE_BREAKPOINT = 1100;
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

function init() {
    initHeaderActions();
    initSliderControls();
    initTabControls();
    initAppBar();
    initLanguagesMenu();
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
            navigationSelection.classList.remove("hidden");
            navigationSelection.style.setProperty("transform", `translateX(${actionRect.x}px)`);
            navigationSelection.style.setProperty("width", `${actionRect.width}px`);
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

    const controls = document.querySelectorAll(".slider-control");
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
    const controls = document.querySelectorAll(".slider-control");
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
    const slides = document.querySelectorAll(".slide");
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
