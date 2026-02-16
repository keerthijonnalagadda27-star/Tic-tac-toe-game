let buttons=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newgamebutton=document.querySelector("#newgamebtn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#winmsg");

let turno=true;

const winPatterns=[[0,3,6],[0,1,2],[0,4,8],[3,4,5],[6,7,8],[2,5,8],[2,4,6],[1,4,7]];

const resetGame=()=>{
    turno=true;
    enableBtns();
    msgContainer.classList.add("hide");

}


buttons.forEach((button)=>{
    button.addEventListener("click",()=>{
        console.log("Box was clicked");
        if(turno===true){
            button.innerText="O";
            button.style.color="blue";
            turno=false;
        }else{
            button.innerText="X";
            button.style.color="red";
            turno=true;
            
        }   
        button.disabled=true; 

        checkWinner();

    })
})
const diableBtns=()=>{
    for (let btn of buttons) {
        btn.disabled=true;
    }
}

const enableBtns=()=>{
    for (let btn of buttons) {
        btn.disabled=false;
        btn.innerText="";
    }
}


const showWinner=(winner)=>{
    msg.innerText=`Congratulations,Winner is ${winner} `;
    msgContainer.classList.remove("hide");

}

const checkTie=()=>{
    let filled=true;
    for(let btn of buttons) {
        if(btn.innerText==="") {
            filled=false;
            break;
        }
    }
    if(filled) {
        console.log("Game is DRAW!! ");
        msg.innerHTML="<b>It's a Draw</b>";
        msgContainer.classList.remove("hide");
    }

}


const checkWinner=()=>{
    let winnerFound = false;
    winPatterns.forEach(element => {
        let pos1Val=buttons[element[0]].innerText;
        let pos2Val=buttons[element[1]].innerText;
        let pos3Val=buttons[element[2]].innerText;
        
        if(pos1Val!=""&&pos2Val!=""&&pos3Val!=""){
            if(pos1Val===pos2Val&&pos2Val===pos3Val){
                winnerFound=true;
                console.log("Winner is",pos1Val);
                diableBtns();

                showWinner(pos1Val);

            }
        }
        

    });
    if(!winnerFound) {
        checkTie();
    }


};
newgamebutton.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);

