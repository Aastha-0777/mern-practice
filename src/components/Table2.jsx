import React from 'react'
import { MyTable } from './MyTable'

export const Table2 = () => {
  var employees = [
    {
      id:1,firstname:"strange",lastname:"dr",city:"NY",salary:-1900
    },
    {
      id:2,firstname:"HULK",lastname:"natasha",city:"Ohio",salary:-1500
    },
    {
      id:3,firstname:"Reed",lastname:"Richereds",city:"F4",salary:0
    }
  ]
    // var cols = ["id","firstname","lastname","city","salary"]
    var cols = Object.keys(employees[0])
  return (
    <div style={{textAlign : 'center'}}>
        <h1>Table2</h1>
        <MyTable cols={cols} data={employees} class={'table table-dark'}></MyTable>
    </div>
  )
}
