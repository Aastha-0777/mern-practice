import React, { useState } from 'react'

export const UseStateDemo1 = () => {
  
    const [score, setScore] = useState(0);

    const incrementScore= () => {
        setScore(score + 1);
    }

    return (
    <div style={{textAlign : 'center'}}>
        <h1>Use State Demo 1</h1>
        <br /><br />

        <h2>{score}</h2>
        <button onClick={incrementScore}>Score++</button>
        
    </div>
  )
}
