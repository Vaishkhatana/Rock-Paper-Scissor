let userScore = 0
let computerScore = 0

let choices = document.querySelectorAll(".box")

let message = document.querySelector("#h2")

let userScorePara = document.querySelector(".userscore")

let compScorePara = document.querySelector(".compscore")


const genComChoice = ()=>{
    let options = ["rock", "paper","scissor"]
    let ranIdx  = Math.floor(Math.random()*3)
    return options[ranIdx]

}

const drawGame = ()=>{
    console.log("its a draw")
    message.innerText = "It was Draw."
    message.style.backgroundColor = "black"
}

const showwinner = (userwin)=>{
    if(userwin === true){
        userScore++
        userScorePara.innerText = userScore
        console.log("user win")
        message.innerText = "You win! " 
        message.style.backgroundColor = "green"
        
        //+ userChoice + " beats " + comChoice
    }
    else{
        computerScore++
        compScorePara.innerText = computerScore
        console.log("computer win")
        message.innerText = "You Lost. " 
        message.style.backgroundColor = " red "
        //+ comChoice +"beats"+ userChoice
    }

}

const playgame = (userChoice)=>{
    console.log("user choice is " , userChoice)
    let comChoice = genComChoice()
    console.log("computer choice is " , comChoice)
    if(userChoice === comChoice){
        // console.log("its a draw")
        drawGame()

    }
    else{
        let userwin = true
        if(userChoice === "rock"){
            if(comChoice === "paper"){
                userwin = false
            }
            else{
                userwin = true
            }
        }
        else if(userChoice === "paper"){
            if(comChoice === "rock"){
                userwin = true
            }
            else{
                userwin = false
            }
        }
        else{
            if(comChoice === "rock"){
                userwin = false
            }
            else{
                userwin = true
            }
        }

        showwinner(userwin)
    }


}

choices.forEach((box)=>{
    // console.log(box)
    box.addEventListener("click" , ()=>{
        const userChoice = box.getAttribute("id")
        // console.log("box is clicked", userChoice )
        playgame(userChoice)

    })
})

