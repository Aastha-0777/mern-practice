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
                    </tr>
                })                
            }
        </tbody>
    </table>
  )
}
