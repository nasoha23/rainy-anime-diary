function showPage(id){

document.querySelectorAll(".page").forEach(p=>{
p.style.display="none"
})

document.getElementById(id).style.display="block"

}

function saveNote(){

let text=document.getElementById("note").value
localStorage.setItem("note",text)

}

document.getElementById("note").value=
localStorage.getItem("note") || ""

function loadImage(event){

let img=document.getElementById("preview")
img.src=URL.createObjectURL(event.target.files[0])

}