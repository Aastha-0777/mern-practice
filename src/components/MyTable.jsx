import React from 'react'

export const MyTable = (props) => {
  return (
    <table className={props.class || 'table'}>
        <thead>
            <tr>
                {
                    props.cols.map((c) => {
                        return <th>{c}</th>
                    })
                }
                {
                    props.action && <th>Action</th>
                }
            </tr>
        </thead>
        <tbody>
            {
                props.data.map((row) => {
                    console.log(row);
                    return <tr>
                        {
                            props.cols.map((idx) => {
                                return <td>
                                    {row[idx]}
                                </td>
                            })
                        }
                        {
                            props.action && (
                                <td>
                                    {
                                        props.action.map((a) => {
                                            return <button 
                                                onClick={() => {a.funName(row)}} 
                                                className={a.class}>
                                                {a.lable}
                                            </button>
                                        })
                                    }
                                </td>
                            )
                        }
                    </tr>
                })                
            }
        </tbody>
    </table>
  )
}
