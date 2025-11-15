const num1 = Math.floor(Math.random()*10);
const num2 = Math.floor(Math.random()*10);

const formEl = document.querySelector('#form');
const questionEl = document.querySelector("#question");
const inputEl = document.querySelector("#input");
const scoreEl = document.getElementById('score');

let score = JSON.parse(localStorage.getItem("score"));
if(!score){
    score = 0
}
scoreEl.innerText = `Score: ${score}`

questionEl.innerText = `What is ${num1} multiply by ${num2} ?`
const correctAns = num1*num2;



formEl.addEventListener("submit", (event)=>{
    const userAns = +inputEl.value;
    if(userAns === correctAns){
        score++;
        updateLocalStorage()
    }else{
        score--;
        updateLocalStorage()
    }
})

function updateLocalStorage(){
    localStorage.setItem("score", JSON.stringify(score));
}