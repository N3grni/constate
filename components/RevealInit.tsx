'use client'

import { useEffect } from 'react'

export default function RevealInit() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          el.classList.add('in')
          if (el.hasAttribute('data-stagger')) {
            ;[...el.children].forEach((child, i) => {
              (child as HTMLElement).style.transitionDelay = `${i * 70}ms`
            })
          }
          io.unobserve(el)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    document
      .querySelectorAll<HTMLElement>('.reveal, [data-stagger]')
      .forEach((el) => io.observe(el))

    return () => io.disconnect()
  }, [])

  return null
}
