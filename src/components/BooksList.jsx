import { useState } from "react";
import { MyTable } from "./MyTable"

export const BooksList = ({bookList, setBookList}) => {
    const cols = Object.keys(bookList.length > 0 && bookList[0]);
    const [isClicked, setisClicked] = useState(false);
    const deleteHandler = (r) => {
      setBookList(bookList.filter((b)=>b.id != r.id))
    }

  return (
    <div style={{textAlign : 'center'}}>

        <button onClick={() => {setisClicked(true)}}>Show List</button>
        <br /><br />

        {
            isClicked && 
            <MyTable 
              cols={cols} 
              data={bookList} 
              class={'table table-hover table-bordered table-success'} 
              action={[
              {
                  lable: "Delete",
                  class: "btn btn-danger",
                  funName: deleteHandler,
              },
              ]}>
            </MyTable>
        }

        {/* <MyTable cols={cols} data={props.list} class={'table table-hover table-bordered table-success'}></MyTable> */}

    </div>
  )
}
