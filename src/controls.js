const shortcuts = {h:'/', p:'/projects/', n:'/notes/', r:'/random/', w:'/now/'}
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.target.matches('input, select, textarea')) return
  const destination = shortcuts[event.key]
  if (event.altKey && destination) {
    event.preventDefault()
    location.assign(import.meta.env.BASE_URL + destination.slice(1))
  } else if (event.key === '/' && document.querySelector('input[type=search]')) {
    event.preventDefault()
    document.querySelector('input[type=search]').focus()
  }
})

for (const plot of document.querySelectorAll('.plot')) {
  const points = plot.querySelector('polyline').points
  const marker = document.createElementNS(plot.namespaceURI, 'circle')
  marker.setAttribute('r', '6')
  marker.setAttribute('fill', 'currentColor')
  plot.append(marker)

  const slider = document.createElement('input')
  slider.type = 'range'
  slider.min = 0
  slider.max = points.length - 1
  slider.value = 300
  slider.setAttribute('aria-label', 'Explore the curve')
  const coordinates = document.createElement('output')
  plot.after(slider, coordinates)

  function update() {
    const point = points.getItem(slider.valueAsNumber)
    marker.setAttribute('cx', point.x)
    marker.setAttribute('cy', point.y)
    const x = (point.x - 300) / 50
    const y = (150 - point.y) / 50
    coordinates.textContent = `x = ${x.toFixed(2)}   y = ${y.toFixed(2)}`
    slider.setAttribute('aria-valuetext', coordinates.textContent)
  }
  function inspect(event) {
    const bounds = plot.getBoundingClientRect()
    slider.value = Math.round((event.clientX - bounds.left) / bounds.width * slider.max)
    update()
  }
  plot.onpointerdown = plot.onpointermove = inspect
  slider.oninput = update
  update()
}
