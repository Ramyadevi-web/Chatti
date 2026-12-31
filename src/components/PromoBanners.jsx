import { useEffect, useState } from 'react'
import { FALL_MENU , THEENMURA_MENU } from '../config'
import './PromoBanners.css'

/**
 * Promo banner(s) shown on first load / page refresh, with one common close icon.
 * Desktop: side by side (horizontal images). Mobile: stacked (vertical images).
 *
 * Images  -> public/images/banners/   (names below)
 * Menu images -> public/menu/        (names below)
 * 
 * 
 */

const BANNERS = [
  // {
  //   name: 'Theenmura',
  //   desktop: '/images/banners/theenmura-desktop.webp',
  //   mobile: '/images/banners/theenmura-mobile.webp',
  //   label: 'Menu',
  //    href: THEENMURA_MENU, // opens the Theenmura menu,
  //    btnClass: 'gold',
  // },
  // {
  //   name: 'Kerala Fall Comforts',
  //   desktop: '/images/banners/fall-desktop.webp',
  //   mobile: '/images/banners/fall-mobile.webp',
  //   label: 'Menu',
  //   href: FALL_MENU, // opens the Fall menu
  // },
]




// module-level flag: shows once per page load / refresh, not again when moving between pages
let alreadyShown = false

export default function PromoBanners() {
  const [open, setOpen] = useState(() => !alreadyShown && BANNERS.length > 0)

  useEffect(() => { alreadyShown = true }, [])

  // useEffect(() => {
  //   if (!open) return
  //   const prev = document.body.style.overflow
  //   document.body.style.overflow = 'hidden'
  //   const onKey = (e) => e.key === 'Escape' && setOpen(false)
  //   window.addEventListener('keydown', onKey)
  //   return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  // }, [open])

  useEffect(() => {
  if (!open || !BANNERS.length) return
  const prev = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  const onKey = (e) => e.key === 'Escape' && setOpen(false)
  window.addEventListener('keydown', onKey)
  return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
}, [open])

 if (!open || !BANNERS.length) return null


  return (
    <div className="pb-overlay" role="dialog" aria-modal="true" aria-label="Offers" onClick={() => setOpen(false)}>
      <div className="pb-modal" onClick={(e) => e.stopPropagation()}>
        <button className="pb-close" onClick={() => setOpen(false)} aria-label="Close banners">×</button>
        <div className="pb-scroll">
        <div className={`pb-grid ${BANNERS.length === 1 ? 'single' : ''}`}>
              {BANNERS.map((b) => (
            <div className="pb-card" key={b.name}>
              <picture>
                <source media="(max-width: 768px)" srcSet={b.mobile} />
                <img src={b.desktop} alt={b.name} decoding="async" />
              </picture>
              {b.href && (
                <a className={`pb-menu ${b.btnClass || ''}`} href={b.href} target="_blank" rel="noopener noreferrer">
                  {b.label}
                </a>
              )}
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  )
}
