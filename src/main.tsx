import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

function installLongPressMenuBlock() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return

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

installLongPressMenuBlock()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
