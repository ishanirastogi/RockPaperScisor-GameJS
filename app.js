let userscore=0;
let compscore=0;

let choices = document.querySelectorAll(".choice")

const msg = document.querySelector("#msg");

let userscoreElem=document.querySelector("#user-score")
let compscoreElem=document.querySelector("#comp-score")


const GenCompchoice = () => {
const options = ["Rock","Paper","Scissor"];
const randIdx = Math.floor( Math.random() * 3);
return options[randIdx];
}


let DrawGame =()=>{
    console.log("Game was Draw");
    msg.innerText= "GAME WAS DRAW!"
    msg.style.backgroundColor="yellow"
}



let ShowWinner=(userwin,userchoice,CompChoice)=>{
    if(userwin){
        userscore++;
        userscoreElem.innerText=userscore;
       console.log("youwin");
        msg.innerText=`YOU ARE WIN! ${userchoice} beats  ${CompChoice}`
        msg.style.backgroundColor="Green"
    }else{
        compscore++;
        compscoreElem.innerText=compscore;
       console.log("you losse");
   msg.innerText=`OH NO!YOU ARE LOOSE! ${userchoice} beats ${CompChoice}`
   msg.style.backgroundColor="red"
    }
}

const Playgame=(userchoice)=>{
console.log("userchoice=>",userchoice);
// To Generate a comaputer choice
const CompChoice  =  GenCompchoice();
console.log("CompChoice=>",CompChoice);

if(userchoice===CompChoice){
    //Draw Game
    DrawGame()
}else{
    let userwin=true;
if(userchoice === "Rock"){
    //scissor,paper
    userwin= CompChoice==="Paper"?false:true;
}else if(userchoice ==="Paper"){
        //scissor,paper
      userwin = CompChoice==="Scissor"?false:true; 
    }else {
        userwin = CompChoice==="Rock"?false:true;
    }
ShowWinner(userwin,userchoice,CompChoice);
}
};


choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userchoice = choice.getAttribute("id");
        Playgame(userchoice);
    });
});