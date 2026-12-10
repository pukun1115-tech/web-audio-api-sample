/** @type {AudioContext | webkitAudioContext | null} */
let audio_ctx = null;

async function play_audio() {
    if (audio_ctx === null) {
        audio_ctx = new (AudioContext || webkitAudioContext)();
    }
    if (audio_ctx.state === "suspended") {
        await audio_ctx.resume();
    }

    const now = audio_ctx.currentTime();

    const osc = audio_ctx.createOscillator();
    const gain = audio_ctx.createGain();

    //"sine" | "square" | "sawtooth" | "triangle"
    osc.type = document.getElementById("wave").value;
    osc.frequency.setValueAtTime(440, now);

    gain.gain.setValueAtTime(1.0, now);

    osc.connect(gain);
    gain.connect(audio_ctx.destination);

    osc.start();
    osc.stop(now + 4);
}

document.getElementById("play").addEventListener("pointerdown", () => {
    play_audio();
});
