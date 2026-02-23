
let count = 0
let countEl= document.getElementById("count-el")
let saveEL = document.getElementById("number-saved")
console.log(saveEL)

function increment(){
    count +=1
   countEl.innerText = count
}
function decrement(){
    count -= 1
    countEl.innerText = count
}


function save(){
   let result =count + " - "
   
   saveEL.textContent +=result
   count=0
    countEl.innerText = 0
 console.log(count)
}
function reset (){
    count=0
    countEl.innerText=0
   saveEL.innerText=0
}


// let name = "ahmed"
// let greeting = "Hi, my name is "
// let welcomeing = "welcome back messioo "
// let myGreeting =  greeting + name

// console.log(myGreeting)


// let welcomeEL = welcomeing + name +"👋"

// document.getElementById("welcomeMS").innerText = welcomeEL