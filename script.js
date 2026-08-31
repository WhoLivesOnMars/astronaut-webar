const scene = document.querySelector("a-scene");

const startScreen =
    document.querySelector("#start-screen");

const startButton =
    document.querySelector("#start-button");

const imageTarget =
    document.querySelector("#image-target");

const character =
    document.querySelector("#character");

const trackingMessage =
    document.querySelector("#tracking-message");

const animationControls =
    document.querySelector("#animation-controls");

const idleButton =
    document.querySelector("#idle-button");

const walkButton =
    document.querySelector("#walk-button");

const jumpButton =
    document.querySelector("#jump-button");


startButton.addEventListener("click", async () => {
    startButton.disabled = true;
    startButton.textContent = "Ouverture de la caméra…";

    try {
        if (!scene.hasLoaded) {
            await new Promise((resolve) => {
                scene.addEventListener("loaded", resolve, {
                    once: true
                });
            });
        }

        const mindarSystem =
            scene.systems["mindar-image-system"];

        await mindarSystem.start();

        startScreen.style.display = "none";

        trackingMessage.classList.add("visible");
        animationControls.classList.add("visible");
    } catch (error) {
        console.error(error);

        startButton.disabled = false;
        startButton.textContent = "Réessayer";

        alert(
            "Impossible d’ouvrir la caméra. " +
            "Vérifiez les autorisations du navigateur."
        );
    }
});


imageTarget.addEventListener("targetFound", () => {
    trackingMessage.textContent = "Image détectée";
    trackingMessage.classList.add("found");
});


imageTarget.addEventListener("targetLost", () => {
    trackingMessage.textContent =
        "Pointez la caméra vers l’image Astronaut";

    trackingMessage.classList.remove("found");
});


function playAnimation(name, selectedButton) {
    character.setAttribute(
        "animation-mixer",
        `clip: ${name}; loop: repeat; crossFadeDuration: 0.25`
    );

    document
        .querySelectorAll("#animation-controls button")
        .forEach((button) => {
            button.classList.remove("active");
        });

    selectedButton.classList.add("active");
}


idleButton.addEventListener("click", () => {
    playAnimation("Idle", idleButton);
});


walkButton.addEventListener("click", () => {
    playAnimation("Marche", walkButton);
});


jumpButton.addEventListener("click", () => {
    playAnimation("Saut", jumpButton);
});