import React, { Component } from "react";

interface DemoSS13Props {
  name: string;
  age?: number;
  children?: React.ReactNode;
}

export default class DemoSS13 extends Component<DemoSS13Props> {
    static defaultProps = {
        age: 10
    };
  render() {
    return (
      <>
        <h2>{this.props.name}</h2>
        <h2>{this.props.age}</h2>
        <h2>{this.props.children}</h2>
      </>
    );
  }
}

// props là kiểu dữ liệu truyền từ cha xuống con 
// event 
