/** @type {AudioContext} */
const audio_ctx = new AudioContext();
/** @type {Record<string, AudioBuffer>} */
const audio_buffers = {};

/**
 * @param {string} name
 * @param {string} path
 * @returns {Promise<AudioBuffer>}
 */
async function load_audio(name, path) {
    const response = await fetch(path);
    if (!response.ok) {
        throw new Error(`Failed to fetch audio from "${path}": ${response.status} ${response.statusText}`);
    }

    const array_buffer = await response.arrayBuffer();
    const buffer = await audio_ctx.decodeAudioData(array_buffer);

    audio_buffers[name] = buffer;
    return buffer;
}

/**
 * @param {string} name
 */
function play_audio(name) {
    const buffer = audio_buffers[name];
    if (buffer === undefined) {
        return;
    }

    const source = audio_ctx.createBufferSource();
    source.buffer = buffer;

    source.connect(audio_ctx.destination);

    source.start(0);
}
