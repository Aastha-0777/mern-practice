import React from 'react'
import "../assets/css/card.css"

export const MyCard = (props) => {
  return (
    <div>
        <p className='card' style={{backgroundColor : props.bgColor, padding : props.padding, color : props.fontColor}}>
          <h1>My Card</h1>
        </p>
    </div>
  )
}
