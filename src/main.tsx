import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Base UI registers non-passive touchstart listeners internally.
// This patch makes unqualified touch listeners passive so Chrome stops warning.
// We only upgrade the default — any listener that already passes `passive: false`
// explicitly is left alone, so the library can still call preventDefault if it ever needs to.
;(function patchPassiveTouchListeners() {
  const original = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function(
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions,
  ) {
    if (type === 'touchstart' || type === 'touchmove') {
      if (options === undefined || options === true || options === false) {
        const capture = options === true;
        options = { capture, passive: true };
      } else if (options.passive === undefined) {
        options = { ...options, passive: true };
      }
    }
    return original.call(this, type, listener, options);
  };
}());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
