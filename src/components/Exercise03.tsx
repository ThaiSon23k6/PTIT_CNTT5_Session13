import React, { Component } from 'react'

interface Props {
    id?: number;
    name?: string;
    age?: number;
}

export default class Exercise03 extends Component<Props> {
  render() {
    const user = [
        {id: 1, name: "Nguyễn Văn A", age: 20},
        {id: 2, name: "Trần Văn B", age: 15},
        {id: 3, name: "Vũ Văn C", age: 18},
    ]
    return (
      <>
        <table>
            <tr>
                <th>ID</th>
                <th>Họ và tên</th>
                <th>Tuổi</th>
            </tr>
            {user.map((item) => (
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.age}</td>
                </tr>
            ))}
        </table>
      </>
    )
  }
}
