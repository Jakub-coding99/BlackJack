// VYŘEŠIT PROČ SE MI DIVNĚ MAŽOU PŘI PŘOHŘE ŽETONY, ZRUŠIT SCORE PRI RESTARTU, 
import type {endGameType,betBtnStatus} from "./types.ts"

export let tokenCredit = 1200
const totalBet = document.querySelector("#totalBet")
totalBet!.textContent = `$${tokenCredit}`
const tokenContainer = document.querySelector("#bet-amount")
export let bet:number = 0
let betDOM = document.querySelector("#total-value")



export function availableTokens() {
  const btn1 = document.querySelector<HTMLButtonElement>("#btn-1")!;
  const btn10 = document.querySelector<HTMLButtonElement>("#btn-10")!;
  const btn100 = document.querySelector<HTMLButtonElement>("#btn-100")!;
  const btn500 = document.querySelector<HTMLButtonElement>("#btn-500")!;

  btn1.style.display = tokenCredit < 1 ? "none" : "flex";
  btn10.style.display = tokenCredit < 10 ? "none" : "flex";
  btn100.style.display = tokenCredit < 100 ? "none" : "flex";
  btn500.style.display = tokenCredit < 500 ? "none" : "flex";
}

export function betFunc(e:Event) {

   let btn1 =( e.target as HTMLElement).closest("#btn-1")
   if (btn1) {
     bet+=1
     tokenCredit -= 1
     totalBet!.textContent = `$${tokenCredit}`
     createToken(1)
     
   }
   let btn10 =( e.target as HTMLElement).closest("#btn-10")
   if (btn10) {
    bet+=10
     tokenCredit -= 10
     totalBet!.textContent = `$${tokenCredit}`
    createToken(10)
    
   }
   let btn100 =( e.target as HTMLElement).closest("#btn-100")
   if (btn100) {
    bet+=100
     tokenCredit -= 100
     totalBet!.textContent = `$${tokenCredit}`
    createToken(100)
    
   }
   let btn500 =( e.target as HTMLElement).closest("#btn-500")
   if (btn500) {
    
    bet+=500
     tokenCredit -= 500
     totalBet!.textContent = `$${tokenCredit}`
    createToken(500)
  
   }
   
   betDOM!.textContent = `$${bet}`
    availableTokens()
   
   if (bet > 0)
    {
     return true
  }

  
}
 

function createToken(amount:number) {
  let token = document.createElement("button")
  token.dataset.amount = String(amount)
  token.classList.add(`token-${amount}`)
  token.textContent = String(amount)
  tokenContainer!.appendChild(token)
  
}


 
  export function clearBetDOM(status: endGameType) {
    tokenContainer!.innerHTML = ""
    if (status == "win") {
      
      tokenCredit += bet * 2
      console.log("jsem tu" +tokenCredit)
    }

    else if (status  == "tie") {
      tokenCredit += bet
    }
    
    else if (status == "lose") {
      tokenCredit = tokenCredit
      
  
      
    }


    
    betDOM!.textContent = "$0"
    bet = 0
    totalBet!.textContent = `$${tokenCredit}` 
    
   
  }


export function checkDeleted (e:Event) {
  let tokenBtn = (e.target as HTMLElement).closest("button")
    if (tokenBtn) {
      let tokenValue = tokenBtn.textContent
      bet -= Number(tokenValue)
      tokenCredit += Number(tokenValue)
      totalBet!.textContent = `$${tokenCredit}`
      betDOM!.textContent = `$${bet}`
      tokenContainer!.removeChild(tokenBtn)
      availableTokens()
      

    }
   
}



export function betButtonStat(value:betBtnStatus) {
  const buttons = document.querySelectorAll<HTMLButtonElement>(
    "#button-bet-wrapper button"
  )

  const tokens = document.querySelectorAll<HTMLButtonElement>("#bet-amount button")
   for(let token of tokens) {
      token.disabled = value.status === "disable"
  
  }
  

  for(let btn of buttons) {
      btn.disabled = value.status === "disable"
  
  }
  

}


export function resetToken() {
  tokenCredit = 1200
  totalBet!.textContent = `$${tokenCredit}` 
  

}