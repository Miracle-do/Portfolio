import { useEffect, useState } from 'react'

/** Écrit puis efface chaque mot à tour de rôle (effet « machine à écrire »). */
export function useTypewriter(words, { type = 75, erase = 38, hold = 1500, pause = 350 } = {}) {
  const [state, setState] = useState({ i: 0, n: 0, del: false })
  const key = words.join('|')

  useEffect(() => {
    setState({ i: 0, n: 0, del: false })
  }, [key])

  useEffect(() => {
    const word = words[state.i % words.length] || ''
    let delay = state.del ? erase : type
    let next
    if (!state.del && state.n === word.length) {
      delay = hold
      next = { ...state, del: true }
    } else if (state.del && state.n === 0) {
      delay = pause
      next = { i: (state.i + 1) % words.length, n: 0, del: false }
    } else {
      next = { ...state, n: state.n + (state.del ? -1 : 1) }
    }
    const id = setTimeout(() => setState(next), delay)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, key])

  const word = words[state.i % words.length] || ''
  return word.slice(0, state.n)
}

/** Écrit un seul texte, une fois, après un délai. */
export function useTypeOnce(text, { delay = 0, speed = 55, enabled = true } = {}) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!enabled) return undefined
    let i = 0
    let id
    const start = setTimeout(() => {
      id = setInterval(() => {
        i += 1
        setN(i)
        if (i >= text.length) clearInterval(id)
      }, speed)
    }, delay)
    return () => {
      clearTimeout(start)
      clearInterval(id)
    }
  }, [text, delay, speed, enabled])
  return text.slice(0, n)
}
