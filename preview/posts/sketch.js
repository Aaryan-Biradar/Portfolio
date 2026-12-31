const pad = document.querySelector('#pad')
const pen = pad.getContext('2d')
const output = document.querySelector('#pixels').getContext('2d')
let left, topEdge, right, bottom

function clearSketch() {
  pen.clearRect(0,0,560,560)
  output.clearRect(0,0,28,28)
  left = topEdge = 560
  right = bottom = 0
}
function stroke(event) {
  if (!pad.hasPointerCapture(event.pointerId)) return
  const rect = pad.getBoundingClientRect()
  const point = (v, size) => Math.max(0,Math.min(560,v*560/size))
  const x = point(event.clientX-rect.left,rect.width)
  const y = point(event.clientY-rect.top,rect.height)
  pen.lineTo(x,y)
  pen.stroke()
  left = Math.min(left,x)
  right = Math.max(right,x)
  topEdge = Math.min(topEdge,y)
  bottom = Math.max(bottom,y)
  const size = Math.max(48,right-left,bottom-topEdge)+20
  output.clearRect(0,0,28,28)
  output.drawImage(pad,(left+right-size)/2,(topEdge+bottom-size)/2,size,size,2,2,24,24)
  output.globalCompositeOperation = 'source-in'
  output.fillStyle = '#fff'
  output.fillRect(0,0,28,28)
  output.globalCompositeOperation = 'source-over'
}
pen.lineWidth = 14
pen.lineJoin = pen.lineCap = 'round'
pad.onpointerdown = event => {
  if (!event.isPrimary || event.button !== 0) return
  pad.setPointerCapture(event.pointerId)
  pen.beginPath()
  stroke(event)
}
pad.onpointermove = stroke
document.querySelector('#clear').onclick = clearSketch
clearSketch()
