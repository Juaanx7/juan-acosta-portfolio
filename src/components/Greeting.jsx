import { useLayoutEffect, useState } from 'react'

function TypedLine({ text, length, cursor }) {
  return <>
    <span className={length === null ? undefined : 'greeting-reserved'}>{text}</span>
    {length !== null && <span aria-hidden="true" className={cursor ? 'typing has-cursor' : 'typing'}>{text.slice(0, length)}</span>}
  </>
}

export default function Greeting({ greeting, name }) {
  const [length, setLength] = useState(null)
  const total = greeting.length + name.length

  useLayoutEffect(() => {
    const motion = window.matchMedia?.('(prefers-reduced-motion: no-preference)')
    if (!motion?.matches) return

    let timer
    let count = 0
    function finish() {
      clearTimeout(timer)
      setLength(null)
    }
    function type() {
      setLength(count)
      if (count === total) {
        timer = setTimeout(finish, 200)
      } else {
        count += 1
        timer = setTimeout(type, 1500 / total)
      }
    }
    type()
    motion.addEventListener('change', finish)
    return () => {
      clearTimeout(timer)
      motion.removeEventListener('change', finish)
    }
  }, [total])

  return <>
    <p className="greeting"><TypedLine text={greeting} length={length} cursor={length <= greeting.length}/></p>
    <h1 id="name"><TypedLine text={name} length={length === null ? null : Math.max(0, length - greeting.length)} cursor={length > greeting.length}/></h1>
  </>
}
