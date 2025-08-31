const soundFileMaxSize = 360
const audioContext = new window.AudioContext()

let soundBuffers = null
const loadingCallbacks = []
let loadSoundBufferDone = false

const bufferloader = (callbacks) => {
  const bufferData = []
  for (let i = 1; i < soundFileMaxSize+1; i++) {
    const url = './sounds/' + String(i) + '.mp3'
    const callback = fetch(url)
      .then(response => response.arrayBuffer())
      .then(arrayBuffer => audioContext.decodeAudioData(arrayBuffer))
      .then(audioBuffer => {
        bufferData[i] = audioBuffer
      })
      .catch(err => {
        console.error(err)
      })
    callbacks.push(callback)
  }

  const getBufferData = (index) => {
    return bufferData[index]
  }

  return {
    getBufferData
  }
}

const loadSoundBuffers = async () => {
  soundBuffers = bufferloader(loadingCallbacks)
  await Promise.allSettled(loadingCallbacks)
  loadSoundBufferDone = true
}

loadSoundBuffers()

const play = (index, pitch, gain) => {
  const source = audioContext.createBufferSource()
  source.buffer = soundBuffers.getBufferData(index)
  source.playbackRate.value = pitch

  const gainNode = audioContext.createGain()
  gainNode.gain.value = gain
  source.connect(gainNode).connect(audioContext.destination)
  source.start()
}

const getSoundFileMaxSize = () => {
  return soundFileMaxSize
}

export default {
  play,
  getSoundFileMaxSize
}