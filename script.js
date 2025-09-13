//your JS code here. If required.

const buttonsContainer=document.getElementById("buttons");

const buttonsArray=["applause","boo","gasp","tada","victory","wrong","stop"]

const tempDom=document.createDocumentFragment()

for(let name of buttonsArray){
    createButtons(name)
}

buttonsContainer.appendChild(tempDom)

const buttons=document.querySelectorAll(".btn");
console.log(buttons)

for(let btn of buttons){
    btn.addEventListener("click",playAudio)
}

const playlist={}

//C:\Users\Nithish kumar\OneDrive\Desktop\Acciojobs\sounds\applause.mp3

function playAudio(event){
    if(event.target.id=="stop"){
        stopAudio()
    }

    const audio=new Audio(`sounds/${event.target.id}.mp3`)
    //console.log(audio)

    playlist[event.target.id]=audio;
    stopAudio()
    audio.play()
}

function stopAudio(){
    for(let key in playlist){
        const audio=playlist[key]
        audio.pause()
        audio.currentTime=0;
    }
}

function createButtons(name){
    const button=document.createElement("button");
    button.textContent=name;
    button.classList.add("btn")
    button.setAttribute("id",name)
    tempDom.appendChild(button)
}

