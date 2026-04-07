import { useState } from 'react'

function App() {
  let [ComputerEmote, setEmoteComp] = useState("")
  let [UserEmote, SetEmoteUser] = useState("")
  let [UserScore, SetUser] = useState(0)
  let [ComputerScore, SetComp] = useState(0)
  let [RoundCount, SetCount] = useState(0)
  let [Result, SetRes] = useState("")
  let RockDef = {
    1: "🪨",
    2: "📃",
    3: "✂️"
  }
  function handleClick(x) {
    SetCount(RoundCount += 1)
    let Move = Math.floor(Math.random() * 3) + 1
    SetEmoteUser(UserEmote = x)
    setEmoteComp(ComputerEmote = RockDef[Move])
    if (ComputerEmote == "🪨" && x == "📃") {
      SetUser(UserScore + 1)
      SetRes(Result = "User Won!")
    } else if (ComputerEmote == "🪨" && x == "✂️") {
      SetComp(ComputerScore + 1)
      SetRes(Result = "Computer Won!")
    } else if (ComputerEmote == "✂️" && x == "🪨") {
      SetUser(UserScore + 1)
      SetRes(Result = "User Won!")
    } else if (ComputerEmote == "✂️" && x == "📃") {
      SetComp(ComputerScore + 1)
      SetRes(Result = "Computer Won!")
    } else if (ComputerEmote == "📃" && x == "✂️") {
      SetUser(UserScore + 1)
      SetRes(Result = "User Won!")
    } else if (ComputerEmote == "📃" && x == "🪨") {
      SetComp(ComputerScore + 1)
      SetRes(Result = "Computer Won!")
    } else {
      SetRes(Result = "It's a Tie!")
    }
  }
  function handleReset() {
    SetCount(RoundCount = 0)
    SetUser(UserScore = 0)
    SetComp(ComputerEmote = 0)
    setEmoteComp(ComputerEmote = "")
    SetEmoteUser(UserEmote = "")
    SetRes(Result = "")
  }
  return (
    <div>
      <h1>Computer : You</h1>
      <h2>{ComputerEmote} : {UserEmote}</h2>
      <h2>{ComputerScore} : {UserScore}</h2>
      <h3>Total Rounds Played: {RoundCount}</h3>
      <button onClick={() => handleClick("🪨")}>🪨</button>
      <button onClick={() => handleClick("📃")}>📃</button>
      <button onClick={() => handleClick("✂️")}>✂️</button>
      <button onClick={handleReset}>Reset Game</button>
      <h1>{Result}</h1>
    </div>
  )
}

export default App
