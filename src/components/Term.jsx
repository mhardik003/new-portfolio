'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { glossary } from '@/lib/glossary'

/**
 * An abbreviation with its meaning one hover, focus or tap away.
 *
 *   <Term>EPF</Term>
 *   <Term id="EPF">provident fund</Term>
 *
 * The card is portalled to `<body>` with fixed positioning, for two reasons:
 * `MdxTable` scrolls sideways and would clip an absolutely positioned child,
 * and a Term sits inside a `<p>`, where a block-level card is invalid HTML.
 *
 * Do not use it in a heading (`gen-sections.mjs` slugs the raw heading text) or
 * inside a link (a button within an anchor is invalid).
 */
const EDGE = 12 // Minimum gap between the card and the viewport edge.
const GAP = 6 // Gap between the card and the term.
const HOVER_GRACE = 150 // Time to travel from the term to the card.

// Closes whichever card is open, so two never show at once.
let closeActive = null

function lookUp(id, children) {
  const key = id ?? (typeof children === 'string' ? children.trim() : undefined)
  const known = Object.prototype.hasOwnProperty.call(glossary, key)

  if (!known && process.env.NODE_ENV !== 'production') {
    console.warn(`<Term>: no glossary entry for "${key}"`)
  }

  return known ? glossary[key] : null
}

export function Term({ id, children }) {
  const entry = lookUp(id, children)

  return entry ? <TermButton entry={entry}>{children}</TermButton> : children
}

function TermButton({ entry, children }) {
  const [open, setOpen] = useState(false)
  const descriptionId = useId()
  const buttonRef = useRef(null)
  const cardRef = useRef(null)
  const timerRef = useRef(null)
  // A click or tap pins the card, so moving the mouse away does not close it.
  const pinnedRef = useRef(false)

  const close = useCallback(() => {
    clearTimeout(timerRef.current)
    pinnedRef.current = false
    setOpen(false)
  }, [])

  function show() {
    clearTimeout(timerRef.current)
    setOpen(true)
  }

  function closeSoon() {
    clearTimeout(timerRef.current)
    if (!pinnedRef.current) {
      timerRef.current = setTimeout(close, HOVER_GRACE)
    }
  }

  useEffect(() => () => clearTimeout(timerRef.current), [])

  useEffect(() => {
    if (!open) return

    closeActive?.()
    closeActive = close

    const button = buttonRef.current
    const card = cardRef.current
    const scroller = button.closest('.overflow-x-auto')
    let frame

    function place() {
      const term = button.getBoundingClientRect()
      const viewWidth = document.documentElement.clientWidth
      const viewHeight = window.innerHeight
      const { offsetWidth: width, offsetHeight: height } = card

      const left = Math.max(
        EDGE,
        Math.min(
          term.left + term.width / 2 - width / 2,
          viewWidth - width - EDGE,
        ),
      )
      const below = term.bottom + GAP
      const fitsBelow = below + height + EDGE <= viewHeight
      const top = fitsBelow ? below : Math.max(EDGE, term.top - GAP - height)

      // Hide rather than close when the term scrolls out of sight: focusing an
      // off-screen term scrolls it into view, and closing would lose the card.
      const clip = scroller?.getBoundingClientRect()
      const inView =
        term.bottom > 0 &&
        term.top < viewHeight &&
        (!clip || (term.right > clip.left && term.left < clip.right))

      card.style.left = `${left}px`
      card.style.top = `${top}px`
      card.style.visibility = inView ? 'visible' : 'hidden'
    }

    function schedulePlace() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(place)
    }

    function onPointerDown(event) {
      if (!button.contains(event.target) && !card.contains(event.target)) {
        close()
      }
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') close()
    }

    place()
    // Capture, because scroll events from the table wrapper do not bubble.
    window.addEventListener('scroll', schedulePlace, true)
    window.addEventListener('resize', schedulePlace)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedulePlace, true)
      window.removeEventListener('resize', schedulePlace)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
      if (closeActive === close) closeActive = null
    }
  }, [open, close])

  function onClick(event) {
    // `detail` is 0 for Enter and Space. A keyboard user already has the card
    // open from focus, so the key toggles it; a first click or tap pins it.
    const isKeyboard = event.detail === 0
    if (open && (isKeyboard || pinnedRef.current)) {
      close()
    } else {
      pinnedRef.current = true
      show()
    }
  }

  function onFocus(event) {
    // Only keyboard focus: a tap also focuses, and is handled by `onClick`.
    if (event.currentTarget.matches(':focus-visible')) show()
  }

  function onBlur() {
    // Pressing on the card (to select its text) blurs the term. Keep it open.
    if (!cardRef.current?.matches(':hover')) close()
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-describedby={descriptionId}
        onClick={onClick}
        onFocus={onFocus}
        onBlur={onBlur}
        onPointerEnter={(event) => event.pointerType !== 'touch' && show()}
        onPointerLeave={(event) => event.pointerType !== 'touch' && closeSoon()}
        className="cursor-help select-text rounded-sm text-left align-baseline underline decoration-zinc-400 decoration-dotted underline-offset-4 outline-none hover:decoration-teal-500 focus-visible:ring-2 focus-visible:ring-teal-500 motion-safe:transition-[text-decoration-color] dark:decoration-zinc-500 dark:hover:decoration-teal-400"
      >
        {children}
      </button>
      {/* Always present, so a screen reader has the description the moment the
          term takes focus. `aria-describedby` works on hidden elements. */}
      <span id={descriptionId} hidden>
        {entry.name}. {entry.meaning}
      </span>
      {open &&
        createPortal(
          <div
            ref={cardRef}
            role="tooltip"
            onPointerEnter={() => clearTimeout(timerRef.current)}
            onPointerLeave={(event) =>
              event.pointerType !== 'touch' && closeSoon()
            }
            style={{ visibility: 'hidden' }}
            className="fixed left-0 top-0 z-50 w-72 max-w-[calc(100vw-1.5rem)] rounded-xl bg-white px-4 py-3 text-left shadow-lg shadow-zinc-800/10 ring-1 ring-zinc-900/10 dark:bg-zinc-800 dark:shadow-black/40 dark:ring-white/10"
          >
            <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">
              {entry.name}
            </p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              {entry.meaning}
            </p>
          </div>,
          document.body,
        )}
    </>
  )
}
