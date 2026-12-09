/** @type {AudioContext} */
const audio_ctx = new AudioContext();

function play_audio() {
    if (audio_ctx.state === "suspended") {
        audio_ctx.resume();
    }
}

window.addEventListener("click", () => {
    play_audio();
});
