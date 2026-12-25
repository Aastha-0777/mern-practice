import React from 'react'
import { MyTable } from './MyTable'

export const Table1 = () => {
  const users = [
      {id:1,name:"doom",age:150},
      {id:2,name:"thor",age:1500},
      {id:3,name:"Steve",age:200},
    ]
  //  var cols = ["id","name","age"]
   var cols = Object.keys(users[0])
    return (
    <div style={{textAlign : 'center'}}>
        <h1>Table1</h1>
        <MyTable cols={cols} data={users}></MyTable>
    </div>
  )
}
