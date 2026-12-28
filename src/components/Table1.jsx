import React from 'react'
import { MyTable } from './MyTable'

export const Table1 = () => {
  const users = [
      {id:1,name:"doom",age:150},
      {id:2,name:"thor",age:1500},
      {id:3,name:"Steve",age:200},
    ]
    const deleteHandler = () => {
      alert('Delete Handler Called...');
    }
    const viewHandler = () => {
      alert('Delete Handler Called...');
    }
  //  var cols = ["id","name","age"]
   var cols = Object.keys(users[0])
    return (
    <div style={{textAlign : 'center'}}>
        <h1>Table1</h1>
        <MyTable cols={cols} data={users} actions={[
          {
            lable : "Delete",
            class : "btn btn-danger",
            fnName : deleteHandler
          },
          {
            lable : "View",
            class : "btn btn-primary",
            fnName : viewHandler
          }
        ]}></MyTable>
    </div>
  )
}
