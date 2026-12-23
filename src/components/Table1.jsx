import React from 'react'
import { MyTable } from './MyTable'

export const Table1 = () => {
   var cols = ["id","name","age"]
    return (
    <div style={{textAlign : 'center'}}>
        <h1>Table1</h1>
        <MyTable cols={cols}></MyTable>
    </div>
  )
}
