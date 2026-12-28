import { useState } from "react";
import { MyTable } from "./MyTable"

export const BooksList = (props) => {
    var cols = Object.keys(props.list[0]);

    const [isClicked, setisClicked] = useState(false);

  return (
    <div style={{textAlign : 'center'}}>

        <button onClick={() => {setisClicked(true)}}>Show List</button>
        <br /><br />

        {
            isClicked && <MyTable cols={cols} data={props.list} class={'table table-hover table-bordered table-success'}></MyTable>
        }

        {/* <MyTable cols={cols} data={props.list} class={'table table-hover table-bordered table-success'}></MyTable> */}

    </div>
  )
}
