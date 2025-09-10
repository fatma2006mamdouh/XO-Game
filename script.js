
// تعريف المتغيرات 

const cells=document.querySelectorAll('#cell')
const title=document.querySelector('.title')
const xPlayer=document.getElementById('xplayer')
const oPlayer=document.getElementById('oplayer')
const restartBtn=document.getElementById('restartBtn')
const confused = document.querySelector(".v-holder video");
let isDefaultVideoPlayed = false;

// Initialize Variables For The Game
let player ="X"
let isPuseGame=false
let isStartGame=false

// Array Of inputCells Conditions
const inputcells=['','','',
                  '','','' ,
                  '','','' ]

// Array Of win Conditions
const winConditions=[
    [0,1,2],[3,4,5],[6,7,8],  //Rows
    [0,3,6],[1,4,7],[2,5,8],  //Columns
    [0,4,8],[2,4,6]           //Diagonals  
]

//Add Event Listeners To Each Click

cells.forEach((cell,index)=>{
    cell.addEventListener('click',() => tapCell(cell,index))  //!
})
//!
function tapCell(cell,index){
    if(cell.textContent=='' && !isPuseGame){
        isStartGame=true
        updateCells(cell,index) //!
        //Do arandom pick if there are no results
        if(!checkedWinner()){
            changePlayer()  //*
            randomPick()
        }
    }
    
 if (!xPlayer.classList.contains("palyer-active") && 
            !oPlayer.classList.contains("palyer-active") &&
            !isDefaultVideoPlayed) {
            
            confused.setAttribute("src", 'imgs/xPlayer.mp4');
            confused.removeAttribute("loop");

            isDefaultVideoPlayed = true; 
        }
}

//!
function updateCells(cell,index) {
    cell.textContent=player
    inputcells[index]=player
    cell.style.color=(player=='X')?'#1892EA':'#A737FF'
}


//*
function changePlayer(){
    player=(player=='X')?'O':'X';
}
function randomPick(){
    //Puse The Game To Allow Computer To Pick
    isPuseGame=true
    setTimeout(()=>{
        let randomIndex
        do{
            randomIndex=Math.floor(Math.random()*inputcells.length)
        }while(inputcells[randomIndex]!='')
            updateCells(cells[randomIndex],randomIndex,player)
            
            if(!checkedWinner()){
                changePlayer()
                isPuseGame=false
                return
            }
            player=(player=='X')?'O':'X';
    },1000)
}


function checkedWinner(){
    for(const [a,b,c] of winConditions ){
        if(
            inputcells[a]==player&&
            inputcells[b]==player&&
            inputcells[c]==player
        ){
            declareWinning([a,b,c])
            return true
        }
    }

    //Check Adraw 
    if(inputcells.every(cell=> cell!='')){
        declareDraw()
        return true
    }
}

function  declareWinning(winIndecies){
    title.textContent=`${player} Win`
    isPuseGame=true
    
    //highlight Winning Cell
    winIndecies.forEach((index)=>{
        cells[index].style.background='#2A2343';
    })
    restartBtn.style.visibility='visible'
}

function declareDraw(){
    title.textContent="Draw !"
    isPuseGame=true
    restartBtn.style.visibility='visible'
} 

//Function To Choose Between X and O
function choosePlayer(playerSelected){
    if(!isStartGame){
        player=playerSelected

        if(player=='X'){
            xPlayer.classList.add('palyer-active')
            oPlayer.classList.remove('palyer-active')
             confused.setAttribute("src", 'imgs/xPlayer.mp4');
             confused.removeAttribute("loop");
        }else{
            oPlayer.classList.add('palyer-active')
            xPlayer.classList.remove('palyer-active')
             confused.setAttribute("src", 'imgs/oPlayer.mp4');
             confused.removeAttribute("loop");
        }
    }
    return true;
    
}
  
restartBtn.addEventListener('click',()=>{
    restartBtn.style.visibility='hidden'
    inputcells.fill('') //!
    location.reload()
})
