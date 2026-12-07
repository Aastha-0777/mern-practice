import React, { useState } from 'react'

export const UseStateDemo2 = () => {
  
    const [loading, setLoading] = useState(true);
    const toggleLoading = () => loading ? setLoading(false) : setLoading(true);

    return (
    <div style={{textAlign : 'center'}}>
        <h1>Use State Demo 2</h1>
        <br /> <br />
        <h2>{loading ? "Loading..." : ""}</h2>
        <button onClick={toggleLoading}>{loading ? "STOP" : "START"}</button>
    </div>
  )
}
