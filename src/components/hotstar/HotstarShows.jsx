import React from 'react'
import { Link } from 'react-router-dom';
import { MyButton } from '../MyButton';

export const HotstarShows = () => {

    const showList = [
  { id: 1, name: "Money Heist" },
  { id: 2, name: "Breaking Bad" },
  { id: 3, name: "Game Of Thrones" },
  { id: 4, name: "Narcos" },
  { id: 5, name: "Stranger Things" },
  { id: 6, name: "Peaky Blinders" },
  { id: 7, name: "The Witcher" },
  { id: 8, name: "Dark" },
  { id: 9, name: "Squid Game" },
  { id: 10, name: "The Boys" },
  { id: 11, name: "Better Call Saul" },
  { id: 12, name: "Sherlock" },
  { id: 13, name: "The Mandalorian" },
  { id: 14, name: "Ozark" },
  { id: 15, name: "House of the Dragon" },
  { id: 16, name: "The Last of Us" },
  { id: 17, name: "Chernobyl" },
  { id: 18, name: "Black Mirror" },
  { id: 19, name: "Vikings" },
  { id: 20, name: "The Crown" },
];

  const displayShow = () => {
    alert('display Show')
  }

  return (
    <div style={{textAlign : 'center'}}>
        <h1>Show List</h1>
        {showList.map((s) => {
            return <li>
                <Link to={`/watch/${s.name}`}>{s.name}</Link>
            </li>
        })}
        <MyButton funName={displayShow} title={"Shows"} class={'btn btn-info'}></MyButton>
    </div>
  )
}
