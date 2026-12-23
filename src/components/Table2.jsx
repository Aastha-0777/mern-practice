import React from 'react'
import { MyTable } from './MyTable'

export const Table2 = () => {
    var cols = ["id","firstname","lastname","city","salary"]
  return (
    <div style={{textAlign : 'center'}}>
        <h1>Table2</h1>
        <MyTable cols={cols} class={'table table-dark'}></MyTable>
    </div>
  )
}
