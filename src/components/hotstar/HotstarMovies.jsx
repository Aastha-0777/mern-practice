import React from 'react'
import { Link } from 'react-router-dom'
import { MyButton } from '../MyButton'

export const HotstarMovies = () => {
  return (
    <div style={{textAlign : "center"}}>
        <h1>HotstarMovies</h1>
        <ul>
          <li>
            <Link to={'/watch/Inception'}>Inception</Link>
          </li>
           <li>
            <Link to={'/watch/Intersteller'}>Intersteller</Link>
          </li>
           <li>
            <Link to={'/watch/Spider-Man Brand New Day'}>Spider-Man Brand New Day</Link>
          </li>
        </ul>
        <MyButton class={'btn btn-warning'} title={"Movies"}></MyButton>
    </div>
  )
}
