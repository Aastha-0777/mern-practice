import React from 'react'
import { MyButton } from '../MyButton'

export const HotstarHome = () => {
  const doomsDay = () => {
    alert('Watching Avengers Dooms Day')
  }
  return (
    <div style={{textAlign:"center"}}>
        <h1>Hotstar Home</h1>
        <MyButton class={'btn btn-danger'} title={'watch trending movie'} funName={doomsDay}></MyButton>
    </div>
  )
}