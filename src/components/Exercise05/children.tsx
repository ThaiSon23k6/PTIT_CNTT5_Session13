import React, { Component } from 'react'

interface ChildrenProps {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

export default class Children extends Component<ChildrenProps> {
  render() {
    return (
      <div>
        <h2>Giữ liệu trong componet con</h2>
        <p>ID: {this.props.id}</p>
        <p>Tên: {this.props.name}</p>
        <p>Giá: {this.props.price}</p>
        <p>Số lượng: {this.props.quantity}</p>
      </div>
    )
  }
}
