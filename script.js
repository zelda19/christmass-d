const booth = document.querySelector("main");
const tree = document.querySelector("#tree");
const capy = document.querySelector("#capy");
const sound = document.querySelector("#sound");
const audio = document.querySelector("audio");
const shutter = document.querySelector("#shutter");
const frame = document.querySelector("#frame");
const countdown = document.querySelector("#countdown");
const photo = document.querySelector("#photo");
const save = document.querySelector("#save");
const message = document.querySelector("#message");
const wide = matchMedia("(min-aspect-ratio: 6/5)");

document.addEventListener("DOMContentLoaded", () => {
    if (typeof film === "undefined") {
        message.textContent = "The photos didn’t load. Please reopen the booth.";
        return;
    }
    frame.textContent = "×3";
    shutter.disabled = false;
});

tree.onclick = () => {
    tree.ariaPressed = tree.ariaPressed === "false";
};

let squeeze;
capy.onclick = () => {
    clearTimeout(squeeze);
    capy.classList.add("squeezed");
    squeeze = setTimeout(() => capy.classList.remove("squeezed"), 240);
};

sound.onclick = () => {
    audio.muted = !audio.muted;
    sound.ariaPressed = !audio.muted;
};

function showStrip() {
    const strip = wide.matches ? film.landscape : film.portrait;
    photo.src = tree.ariaPressed === "true" ? strip.colour : strip.warm;
    save.href = photo.src;
}

shutter.onclick = async () => {
    shutter.disabled = tree.disabled = true;
    message.textContent = "";
    if (!audio.muted && !sound.disabled) {
        audio.play().catch(() => { sound.disabled = true; });
    }

    for (const number of [3, 2, 1]) {
        countdown.textContent = number;
        await new Promise(resolve => setTimeout(resolve, 600));
    }

    showStrip();
    try {
        await photo.decode();
    } catch {
        countdown.textContent = "";
        message.textContent = "The photos didn’t load. Tap the shutter to try again.";
        shutter.disabled = tree.disabled = false;
        return;
    }

    wide.addEventListener("change", showStrip);
    booth.classList.add("printed");
    save.focus({ preventScroll: true });
};
