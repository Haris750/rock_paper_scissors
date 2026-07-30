const clearbtn = document.querySelector(".clearbtn");
const container = document.querySelector(".container");

function createdivs(size){
    for(let i=0;i<size;i++){
        for(let j=0;j<size;j++){
            const boxsize=960/size;
            const div = document.createElement("div");
            div.classList.add("square");
            div.style.width = `${boxsize}px`;
            div.style.height = `${boxsize}px`;
            div.style.border = "1px solid black";
            div.style.boxSizing = "border-box"; 
            container.appendChild(div);
            div.addEventListener("mouseenter", ()=>{
                div.setAttribute("data-hovered", "true");
            });
        }
    }
    
}

createdivs(16);


clearbtn.addEventListener("click", ()=>{
    
    let input = prompt("enter the size less than 100");
    let number = parseInt(input);
    if(number===null){
        alert("u canceled")
    }
    else if(number>100){
        alert("cannot be greater than 100");
    }
    else if(isNaN(number)){
        alert("not a number");
    }
    else{
        clear();
        createdivs(number);
    }

})

function clear(){
    while(container.firstChild){
        container.removeChild(container.firstChild);
    }; 
}