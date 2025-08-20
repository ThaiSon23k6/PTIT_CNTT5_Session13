import React, { Component } from 'react'

interface Props {
    id: number;
    name: string;
    date: string;
    address: string;
}

interface State {
    prop: Props;
}

export default class Exercise02 extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      prop: props,
    };
  }                 
  render() {
    return (
      <div>
        <h1>Thông tin cá nhân</h1>
        <p>ID: {this.state.prop.id}</p>
        <p>Họ và tên: {this.state.prop.name}</p>
        <p>Ngày sinh: {this.state.prop.date}</p>
        <p>Địa chỉ: {this.state.prop.address}</p>
      </div>
    )
  }
}
