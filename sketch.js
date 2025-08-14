//globals

let newX
let newY
let shift = 5
let strokeShift = 1
let newStroke
let r
let g
let b 
let newR
let newG
let newB




function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
  x = random(0,width)
  y = random(0,height)
  r = random(255)  
  g = random(255)
  b = random(255)

}



function draw(){
  for(ii=0;ii<100;ii++){
  drawLine()
  }
}



function drawLine() {



let newR = random(r-strokeShift,r+strokeShift)
let newG = random(g-strokeShift,g+strokeShift)
let newB = random(b-strokeShift,b+strokeShift)


if(newR>255){
  newR = 255
}
if(newR<0) {
newR= 0
}
if(newG>255){
  newG = 255
}
if(newG<0) {
newG = 0
}if(newB>255){
  newB = 255
}
if(newB<0) {
  newB = 0
}

stroke(newR,newG,newB)







let newX = random(x-shift,x+shift)
let newY = random(y-shift, y+shift)




if(newX>width){
    newX=width
}
if(newX<0) {
  newX = 0
}

if(newY>height){
  newY = height
}
if(newY<0) {
  newY = 0
}
line(x,y,newX,newY)
x=newX
y=newY
r=newR
g=newG
b=newB
}
