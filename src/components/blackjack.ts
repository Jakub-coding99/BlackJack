import { betFunc, clearBetDOM, checkDeleted,betButtonStat,tokenCredit,availableTokens,resetToken } from "./bet.ts"
import  type {gameStatus,Card,Cards,createDOMOptions,User,ModalMSG,endGameType,betBtnStatus} from "./types.ts"



let allPlayerCards:Cards[] = []
let allDealerCards:Cards[] = []
let canDeal:boolean 

const buttons = {
  deal:document.querySelector<HTMLButtonElement>(".deal-btn"),
  hit:document.querySelector<HTMLButtonElement>(".hit-btn"),
  stand:document.querySelector<HTMLButtonElement>(".stand-btn"),
 
 
}
let gameStatus:gameStatus = "idle"

function updateUI() {
  // všechny tlačítka schovat
  for (let button of Object.values(buttons)) {
    button!.style.display = "none";
  }

  // DEAL button
  if (canDeal && gameStatus === "idle") {
    buttons.deal!.style.display = "flex";
  }

  // HIT / STAND
  if (gameStatus === "gameStarted" || gameStatus === "playerTurn") {
    buttons.hit!.style.display = "flex";
    buttons.stand!.style.display = "flex";
  }

  if (gameStatus === "dealerTurn") {
    buttons.hit!.style.display = "none";

  }


  if (gameStatus === "finished") {
    gameStatus = "idle";
    canDeal = false;
  }
}
  updateUI()


const playerCards = document.querySelector(".playerCards")!
const dealerCards = document.querySelector(".dealerCards")!


function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const shuffle = <T>(array: T[]): T[] => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j]!;
    array[j] = temp!;
  }
  return array;
};

const createDeck = ():Cards[] => {
    const deck:Cards[] = []
    const suits = ["♠", "♥", "♦", "♣"];
    const values = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
    
    suits.map(symbol => {
        for (let i   of values) {
            let cards:Cards = {card: i,symbol :symbol }
            deck.push(cards)
        }  
    }
)
  
  const shuffledDeck = shuffle(deck)
  return shuffledDeck

}

let deck = createDeck()

const dealCards =  (deck:Cards[]):Cards => {
  const randomCard = deck.pop()
  console.log(deck.length)
  return randomCard!

}

function checkScoreLogic(cardNumber:string,score:number) {
  if( cardNumber == "K" || cardNumber == "J" || cardNumber== "Q" ) {
    score += 10
   } else if (cardNumber == "A") {
        if (score + 11 > 21) {score += 1}
        else {
            score = score + 11
            }
    }
   else {score += Number(cardNumber)}
   return score
   

}

function checkScore (cards:Card[] | Card) {
  let score = 0
  if (!Array.isArray(cards)) {
    score = checkScoreLogic(cards.card,score)
     
  }
  else {
    cards.forEach(c => {
      score = checkScoreLogic(c.card,score)
     
    }
  )
  }
  return score
}

 
function printMessage(msg: ModalMSG) {
  const modal = document.querySelector<HTMLElement>(".gameStatusModal")!
  const msgDOM = document.querySelector<HTMLElement>(".gameStatus")!

  if (msg === "bet") {
    msgDOM.textContent = "Place your bet!"
    modal.style.display = "flex"
    return
  }

  if (msg === "win") msgDOM.textContent = "You are winner!"
  else if (msg === "lose") msgDOM.textContent = "Dealer is winner!"
  else if (msg === "tie") msgDOM.textContent = "It's a tie!"
  else if (msg === "outOfCredit")  {
    msgDOM.textContent = "Out of Credit!"
    const newGameBtn  =  document.querySelector(".outOfCredit")
    newGameBtn?.classList.add("active")
    
  }


  modal.style.display = "flex"
  modal.classList.add("fullScreen")
}

function hideMessage() {
  const modal = document.querySelector<HTMLElement>(".gameStatusModal")!
  modal.style.display = "none"
  modal.classList.remove("fullScreen")
}





function endGame(status: endGameType) {
  gameStatus = "finished"
  updateUI()
  clearBetDOM(status)

  if (document.querySelector("#hiddenCard")!.classList.contains("hidden")) {
    document.querySelector("#hiddenCard")!.classList.remove("hidden")
    score(allDealerCards,".score-dealer")
  }
   

  // deck reshuffle jen po skončené hře
  if (deck.length < 12) {
    deck = createDeck()
    console.log("Deck reshuffled after finished game")
  }
}








const logic = (dealerScore:number,playerScore:number):void => {


  if (dealerScore > 21) {
    
    printMessage("win")
    endGame("win")
    
      
  
  }
  else if (playerScore > 21) {
    printMessage("lose")
    endGame("lose")
      
  }

  else if (dealerScore == playerScore) {
    printMessage("tie")
    endGame("tie")
    
  }

  else if (dealerScore > playerScore) {
      printMessage("lose")
      endGame("lose")
  }
  else if (playerScore > dealerScore) {
      printMessage("win")
      endGame("win")
  }
  gameStatus = "finished"
  updateUI()
  
  
  
}



const appendContainer = (container:Element,number:Element,symbol:Element,symbol2:Element,cardContainer:Element) =>  {
        cardContainer.appendChild(number)
        cardContainer.appendChild(symbol)
        cardContainer.appendChild(symbol2)
        container.appendChild(cardContainer)

}


function createDOM(DOM:Cards[],container:Element,user:User,options:createDOMOptions) :void {
    const card = dealCards(deck)

    let cardNumber = document.createElement("span")
    cardNumber.classList.add("card-number")
    
    let cardSymbol = document.createElement("span")
    cardSymbol.classList.add("symbolUp")
    
    let cardSymbol2 = document.createElement("span")
    cardSymbol2.classList.add("symbolDown")

    cardNumber.textContent = card.card
    cardSymbol.textContent = card.symbol
    cardSymbol2.textContent = card.symbol
    let cardContainer = document.createElement("div")
    cardContainer.classList.add("card-container")
    
    if (card.symbol == "♦" || card.symbol ==  "♥") {
        cardContainer.style.color = "red"


    }

    if (card.symbol == "♠" || card.symbol ==   "♣") {
        cardContainer.style.color = "black"

        
    }
    
   
    DOM.push(card)

    if ("iteration" in options) {
      if (user == "dealer") {
        
        if (options.iteration == 1) {
          cardContainer.id = "hiddenCard"
          cardContainer.classList.add("hidden")
        }
       appendContainer(container,cardNumber,cardSymbol,cardSymbol2,cardContainer)
        score(allDealerCards[0],".score-dealer")
      }
      if (user == "player") {
        appendContainer(container,cardNumber,cardSymbol,cardSymbol2,cardContainer)
         score(allPlayerCards,".score-player")
       
      }
    }
  
    if ("nextCard" in options) {
        appendContainer(container,cardNumber,cardSymbol,cardSymbol2,cardContainer)
    }
  }
//DEALING CARDS
function start() {
  const scorePlayerDOM = document.querySelector(".score-player")
  const scoreDealerDOM = document.querySelector(".score-dealer")
  scorePlayerDOM?.classList.remove("hide")
  scoreDealerDOM?.classList.remove("hide")

 
  
  for(let i = 0; i< 2;i++) {
    createDOM(allPlayerCards,playerCards,"player",{iteration:i})
    createDOM(allDealerCards,dealerCards,"dealer",{iteration:i})
  }
   const playerScore = checkScore(allPlayerCards)
  if (playerScore === 21) {
    printMessage("win")
    const hiddenCard = document.querySelector("#hiddenCard")
    hiddenCard?.classList.remove("hidden")
    score(allDealerCards, ".score-dealer")
    gameStatus = "finished"
    endGame("win")
  }
}

function addCard(user:User) {
  if (user === "player") {
    createDOM(allPlayerCards,playerCards,"player",{nextCard:true})

  }
  else {
    createDOM(allDealerCards,dealerCards,"dealer",{nextCard:true})
  }
}

function score(cards:Cards | Cards[] ,DOM:string) {
  
  let score = checkScore(cards)
  const ScoreDOM = document.querySelector(DOM)
  ScoreDOM!.textContent = String(score)
  
   if (DOM === ".score-player") {
    document.querySelector(".playerScore")?.classList.remove("hide")
  } else if (DOM === ".score-dealer") {
    document.querySelector(".dealerScore")?.classList.remove("hide")
  }
  
  
  
  return score

}

buttons.hit!.addEventListener("click",() => {
  if (allPlayerCards.length == 0) return
  gameStatus = "playerTurn"
  updateUI()
  addCard("player")
  let scorePlayer = score(allPlayerCards,".score-player")
  
  if (scorePlayer > 21) {
    printMessage("lose")
    gameStatus = "finished"
    endGame("lose")
    
    }
  }
)


buttons.stand!.addEventListener("click", async () => {
  if (allPlayerCards.length == 0) return
 gameStatus = "dealerTurn"
 updateUI()
  let scoreDealer = score(allDealerCards,".score-dealer")
    document.querySelector("#hiddenCard")!.classList.remove("hidden")

    while (scoreDealer < 17 && scoreDealer <= score(allPlayerCards,".score-player"))   { 
      await sleep(1000)
      addCard("dealer")
      scoreDealer = score(allDealerCards,".score-dealer")
    }
    logic(scoreDealer,score(allPlayerCards,".score-player"))
  }
)




const tokenContainer = document.querySelector("#bet-amount")
tokenContainer?.addEventListener("click", (e) => {
  if (e.target == tokenContainer.children[0]) {
    canDeal = false
    betButtonStat({status:"enable"})
    updateUI()
  }
  
  checkDeleted(e)

})



const buttonWrapper = document.querySelector("#button-bet-wrapper")
buttonWrapper!.addEventListener("click",(e)=> {

  const betFn = betFunc(e)
  
  if (betFn) {
    hideMessage()
    canDeal = true
    updateUI()
    
  }

}) 


const resetGame = () => {
    playerCards.innerHTML = ""
    dealerCards.innerHTML = ""
    allDealerCards = []
    allPlayerCards = []

    const scorePlayerDOM = document.querySelector(".playerScore")  // obálka
    const scoreDealerDOM = document.querySelector(".dealerScore")  // obálka
    scorePlayerDOM?.classList.add("hide")
    scoreDealerDOM?.classList.add("hide")
    // score(allDealerCards,".score-dealer")
    // score(allPlayerCards,".score-player")
    gameStatus = "idle"

    updateUI()
    betButtonStat({status:"enable"})
    availableTokens()

    
    

   
}



buttons.deal!.addEventListener("click",() => {
  
    if (canDeal) {
      betButtonStat({status:"disable"})
      start()
      canDeal = false
      gameStatus = "gameStarted"
      updateUI()
  }
 
  }
)


printMessage("bet")
const modal = document.querySelector(".gameStatusModal")!

modal.addEventListener("click", () => {
  if (!modal.classList.contains("fullScreen")) return
  
  resetGame()
 

  if (tokenCredit == 0) {
    printMessage("outOfCredit")
    

  }
  else {
    printMessage("bet")
    hideMessage()

  }
  
})

const newGameBtn = document.querySelector(".outOfCredit")
    newGameBtn?.addEventListener("click", (e) => {
      e.stopPropagation()
    
      hideMessage()
      resetToken()
      resetGame()
      newGameBtn.classList.remove("active")
    })