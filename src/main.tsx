import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

function shouldBlockTouchMenus() {
  if (typeof window === 'undefined') return true
  if (import.meta.env.PROD) return true
  const host = window.location.hostname
  return host !== 'localhost' && host !== '127.0.0.1' && host !== '::1'
}

function installLongPressMenuBlock() {
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    !shouldBlockTouchMenus()
  ) {
    return
  }

  const isEditable = (target: EventTarget | null): target is HTMLElement => {
    if (!(target instanceof HTMLElement)) return false
    if (target.isContentEditable) return true
    return (
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target instanceof HTMLSelectElement
    )
  }

  document.addEventListener(
    'contextmenu',
    (event) => {
      if (isEditable(event.target)) return
      event.preventDefault()
    },
    { capture: true },
  )
}

function applyTouchMenuPolicy() {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.blockTouchMenus = shouldBlockTouchMenus() ? 'true' : 'false'
}

applyTouchMenuPolicy()
installLongPressMenuBlock()
 
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
