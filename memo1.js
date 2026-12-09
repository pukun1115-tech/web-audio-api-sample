/** @type {AudioContext} */
const audio_ctx = new AudioContext();
/** @type {Record<string, AudioBuffer>} */
const sound_buffers = {};

/**
 * @param {string} name
 * @param {string} path
 * @returns {Promise<AudioBuffer>}
 */
async function load_sound(name, path) {
    const response = await fetch(path);
    if (!response.ok) {
        throw new Error(`Failed to fetch audio from "${path}": ${response.status} ${response.statusText}`);
    }

    const array_buffer = await response.arrayBuffer();
    const buffer = await audio_ctx.decodeAudioData(array_buffer);

    sound_buffers[name] = buffer;
    return buffer;
}
