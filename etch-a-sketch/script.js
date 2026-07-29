console.log("test")
const container = document.querySelector(".container");

function createdivs(size){
    for(let i=0;i<size;i++){
        for(let j=0;j<size;j++){
            const div = document.createElement("div");
            div.classList.add("square");
            container.appendChild(div);
            div.addEventListener("mouseenter", ()=>{
                div.setAttribute("data-hovered", "true");
            });
        }
    }
    
}

createdivs(16);