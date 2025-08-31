import { useState, useRef, Fragment } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import soundPlayer from './sound-player'
import { emojiList } from './emoji-list'

export default function App() {
  const [isPlaying, setPlaying] = useState(false)
  const intervalTimeConterRef = useRef(null)
  const intervalSoundPlayerRef = useRef(null)
  const maxSoundFileSize = 360
  const loopInterval = 200
  let counter = 1

  const getUnixTime = () => {
    const unixTime = Math.floor(Date.now() / 10000)
    return unixTime % maxSoundFileSize
  }

  const getPlay = () => {
    if(Math.random() <= 0.2){
      return true
    }
    return false
  }

  const getPitch = () => {
    if(Math.random() <= 0.5){
      if(Math.random() <= 0.5){
        return 1.15
      }
      return 1.075
    }
    return 1.0
  }

  const getGain = () => {
    const gainLIst = [0.1, 0.2, 0.3, 0.4, 0.5, 0.7, 0.9]
    const index = Math.floor(Math.random() * gainLIst.length)
    return gainLIst[index]
  }

  const notify = (gain) => {
    const index = Math.floor(Math.random() * emojiList.length)
    const emoji = emojiList[index]
    const emojiString = emoji.repeat(gain * 10 * 1.5)
    toast(emojiString, {
      className: "transparent-toast",
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: false,
      progress: undefined,
      closeButton: false,
      theme: "light",
    })
  }

  const onSoundPlay = () => {    
    setPlaying(true)
    counter = getUnixTime()
    intervalTimeConterRef.current = setInterval(() => {
      counter = getUnixTime()
    }, 1000)

    intervalSoundPlayerRef.current = setInterval(() => {
      if (getPlay()) {
        let randomIndex = Math.floor(Math.random() * 10) + counter
        if(randomIndex >= maxSoundFileSize){
          randomIndex -= maxSoundFileSize
        }
        const gain = getGain()
        soundPlayer.play(randomIndex, getPitch(), gain)
        notify(gain)
      }
    }, loopInterval)
  }

  return (
    <Fragment>
      {isPlaying ? (
        <div className="animated-gradient">
        </div>
      ) : (
        <div className="ui_area">
          <button onClick={() => onSoundPlay()}>SOUND ON</button>
        </div>
      )}
      <ToastContainer />
    </Fragment>
  )
}
