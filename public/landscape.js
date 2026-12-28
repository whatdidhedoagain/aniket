const ctx = document.querySelector('canvas').getContext('2d')
let seed = 12
function random() {
  seed = seed * 16807 % 2147483647
  return seed / 2147483647
}
function box(x,y,w,h,color) {
  ctx.fillStyle = color
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), h)
}
const sky = ctx.createLinearGradient(0,0,0,77)
sky.addColorStop(0,'#222343')
sky.addColorStop(.45,'#645183')
sky.addColorStop(.8,'#ed8892')
sky.addColorStop(1,'#ffbb84')
box(0,0,432,104,sky)
for(let i=0;i<110;i++) box(random()*432,random()*49,1,1,'#ffecca')
for(let i=-19;i<=19;i++){
  const radius = Math.sqrt(380-i*i)
  box(317-radius,43+i,2*radius,1,'#ffe3a0')
}
for(let i=0;i<55;i++) box(random()*432,39+random()*26,random()*28,1,'#ffa79088')
function ridge(heights,color,trees) {
  let noise = 0
  for(let x=0;x<432;x++){
    const t = x/432*(heights.length-1)
    const index = Math.floor(t)
    noise = noise*.85+random()*3-1.5
    const y = heights[index]+(heights[index+1]-heights[index])*(t-index)+noise
    box(x,y,1,104,color)
    if(random()<.17) {
      const height = Math.floor(random()*trees)
      for(let j=0;j<height;j++){
        const width = Math.floor(j*.18*(.6+random()*.6))
        box(x-width,y-height+j,2*width+1,2,color)
      }
    }
  }
}
ridge([51,38,58,42,64,30,53,67,48,28,45],'#785080',0)
ridge([38,55,49,66,40,58,72,65,39,28],'#453969',10)
box(0,76,432,28,'#956c9f')
for(let i=0;i<450;i++){
  const x = random()*432
  box(x,76+random()*28,random()*14,1,Math.abs(x-312)<random()*32?'#ffbb91':'#594f89')
}
ridge([38,61,73,62,79,87,125,130,112,81,52],'#242345',22)
ridge([25,75,90,83,105,123,140,130,97,61],'#13172e',37)
