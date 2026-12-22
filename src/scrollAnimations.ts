import { gsap } from './gsap'

export function animate() {
  const context = gsap.context(
    () => {
      gsap.utils.toArray<HTMLElement>('[data-experience-row]').forEach((row) => {
        const line = row.querySelector<HTMLElement>('[data-experience-line]')
        const period = row.querySelector<HTMLElement>('[data-experience-period]')
        const pieces = row.querySelectorAll<HTMLElement>('[data-experience-piece]')
        const highlights = row.querySelectorAll<HTMLElement>('[data-experience-highlight]')

        gsap
          .timeline({
            scrollTrigger: { trigger: row, start: 'top 85%', once: true },
            defaults: { ease: 'power3.out' },
          })
          .from(line, { scaleX: 0, duration: 0.9 })
          .from(period, { autoAlpha: 0, y: 12, duration: 0.55 }, '-=0.75')
          .from(pieces, { autoAlpha: 0, y: 22, stagger: 0.1, duration: 0.7 }, '-=0.5')
          .from(highlights, { autoAlpha: 0, y: 12, stagger: 0.07, duration: 0.5 }, '-=0.35')
      })

      gsap.fromTo(
        '[data-contact-wash]',
        { clipPath: 'circle(0% at 88% 12%)' },
        {
          clipPath: 'circle(150% at 88% 12%)',
          ease: 'none',
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 92%',
            end: 'top 34%',
            scrub: 0.75,
          },
        },
      )

      gsap
        .timeline({
          scrollTrigger: { trigger: '#contact', start: 'top 58%', once: true },
          defaults: { ease: 'power3.out' },
        })
        .from('[data-contact-eyebrow]', { y: 16, duration: 0.5 })
        .from('[data-contact-word]', { yPercent: 12, stagger: 0.035, duration: 0.7 }, '-=0.25')
        .from('[data-contact-detail]', { y: 20, stagger: 0.09, duration: 0.55 }, '-=0.38')
        .from('[data-contact-orbit]', { scale: 0.65, duration: 0.8 }, '-=0.7')

      gsap.to('[data-contact-orbit]', {
        y: 88,
        rotate: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })
    },
    document.querySelector('main') ?? document.body,
  )
  return () => context.revert()
}
