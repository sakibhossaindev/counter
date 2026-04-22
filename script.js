let one=document.querySelector(".one")
let two=document.querySelector(".two")
let three=document.querySelector(".three")

let count=0
// one javascript starts here
function  counterjs() {
    if (count <one.dataset.number ) {
        count++
  one.innerHTML=count 
  // CHANGE COLOR HERE
      one.style.color = getRandomColor();
    }
  else {
    clearInterval(stop)
  }
}

let stop=setInterval(
    ()=>{
   
     counterjs()
    }
    ,one.dataset.speed
)
function getRandomColor() {
    // Generates a random number between 0 and 360 (the color wheel)
    const hue = Math.floor(Math.random() * 360);
    // returns a string like "hsl(120, 70%, 60%)"
    return `hsl(${hue}, 70%, 60%)`;
}

// javascript two code starts here
let counttwo=0
// javascript one ends here
function counterjs2(){
    if (counttwo<two.dataset.number)
    {
        counttwo++
        two.innerHTML=count 

          // CHANGE COLOR HERE
      two.style.color = getRandomColor();
    }
    else {
        clearInterval(stop)
    }
   
}
let stoptwo=setInterval(()=>{
    counterjs2()
},two.dataset.speed)
// javascript two code ends here

// javascript three code starts here
let countthree=0
// javascript one ends here
function counterjs3(){
    if (countthree<three.dataset.number)
    {
        countthree++
        three.innerHTML=count 
          // CHANGE COLOR HERE
      three.style.color = getRandomColor();
    }
    else {
        clearInterval(stop)
    }
   
}
let stopthree=setInterval(()=>{
    counterjs3()
},three.dataset.speed)
// // javascript three code ends here