

const container = document.querySelector(".container")
const paragraph = document.createElement("p")
paragraph.textContent="Hey! I'm red"
paragraph.style.color='red'
container.appendChild(paragraph)

const h3 = document.createElement("h3")
h3.textContent="I'm a blue h3";
h3.style.color='blue'
container.appendChild(h3)

const content = document.createElement("div")
content.classList.add("content")
const h1 = document.createElement("h1")
h1.textContent="im inside div"
content.appendChild(h1)
const p=document.createElement("p")
p.textContent='me too'
content.appendChild(p)
container.appendChild(content)
