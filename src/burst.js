// Molecule burst on every click or tap
const colors = ['#38e8d0','#ff5d73','#ffc15e','#e8f6ff']
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) addEventListener('pointerdown', e => {
  const box = document.createElement('div')
  box.className = 'burst'; box.style.left = `${e.clientX}px`; box.style.top = `${e.clientY}px`
  box.innerHTML = '<b></b>' + Array.from({ length:6 }, (_, i) => `<i style="--a:${i*60}deg;--c:${colors[i%4]}"><s></s></i>`).join('')
  document.body.append(box); setTimeout(() => box.remove(), 700)
})
