import React from 'react'
import { useState } from 'react'

export const UseStateIP1 = () => {
  
    const [name, setname] = useState("")
    const [age, setage] = useState("")
    const [isClicked, setisClicked] = useState(false)

    return (
    <div style={{textAlign : 'center'}}>
        <h1>Use State I/P 1</h1>
        <br /><br />

        <div>
            <label>Name : </label><span> </span>
            <input onChange={(event) => {setname(event.target.value)}} type="text" placeholder='Enter Your Name' />
        </div>
        <br />
        <div>
            <label>Age : </label><span> </span>
            <input onChange={(event) => {setage(event.target.value)}} type="text" placeholder='Enter Your Age' />
        </div>
        <br />
        <button className='btn btn-info' onClick={() => setisClicked(true)}>Sumbit</button>
        
        {
            isClicked && <div>
                <br />
                <h1>Info...</h1>
                <br />
                <h2>Name : {name}</h2>
                <h2>Age : {age}</h2>
            </div>
        }

    </div>
  )
}
