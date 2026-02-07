

export type Card = {
  card:string
  }
  
  export type Cards = {
  card : string,
  symbol :string
  }
  
  export type User = "player" | "dealer"
  
  export type createDOMOptions =  {nextCard:true} |{ iteration:number}
    
  
  export  type gameStatus = "gameStarted" |"idle" | "playerTurn" | "dealerTurn" | "finished"

export type ModalMSG =  "win" | "lose" | "bet" | "tie" | "outOfCredit"

export type endGameType =  "win" | "lose" | "tie" 

export type betBtnStatus = {
  status : "enable" | "disable"
}