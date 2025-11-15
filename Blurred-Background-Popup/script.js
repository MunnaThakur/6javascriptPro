const containerEl = document.querySelector(".container");
const btnEl = document.querySelector(".btn");
const containerPopupEl = document.querySelector(".popup-container");
const closeIcon = document.querySelector(".close-icon");

btnEl.addEventListener('click',(e)=>{
    containerEl.classList.add("active");
    containerPopupEl.classList.remove('active')
})

closeIcon.addEventListener("click",(e)=>{
    containerPopupEl.classList.add("active");
    containerEl.classList.remove("active");
})