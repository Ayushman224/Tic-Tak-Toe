let boxes=document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msgcontainer = document.querySelector(".msg-container");
let newbtn = document.querySelector("#new-btn");
let msg = document.querySelector("#msg");

let count=0;
let turn0=true;
const winPattern = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) =>{
    box.addEventListener("click",() =>{
        if(turn0){
            box.innerText="X";
            turn0=false;
        }
        else{
            box.innerText="O";
            turn0=true;
        }
        box.disabled=true;
        count++;

        checkWinner();
    });
});

const checkWinner=()=>{
    for(pattern of winPattern){
        //console.log(pattern);
    let posVal=boxes[pattern[0]].innerText;
    let pos1Val=boxes[pattern[1]].innerText;
    let pos2Val=boxes[pattern[2]].innerText;
    if(posVal!="" && pos1Val!=""&& pos2Val!=""){
        if(posVal===pos1Val && pos1Val===pos2Val){
            console.log("winner", pos1Val );  //each posvalu are equal we can write 1,2 any on thwm
            showWinner(pos1Val);
        }
    }
}
};
const disableBoxes =()=>{
    for(let box of boxes){
        box.disabled=true;
    }

};
const enableBoxes =()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }

};
const showWinner=(winner)=>{
    msg.innerText=`congrats the winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
};

const resetbtn=()=>{
     count = 0;
  turn0 = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
}
newbtn.addEventListener("click", resetbtn);
resetBtn.addEventListener("click", resetbtn);