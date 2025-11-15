const tabs = document.querySelector('.tabs');
const btns = document.querySelectorAll('.button');
const content = document.querySelectorAll('.text');

tabs.addEventListener("click",(event)=>{
    const id = event.target.dataset.id;
    
    if(id){
        btns.forEach((btn)=>{
            btn.classList.remove("live");
        })
        event.target.classList.add('live');

        content.forEach((text)=>{
            text.classList.remove("live");
        })
        const element = document.getElementById(id);
        element.classList.add("live");
    }
})

