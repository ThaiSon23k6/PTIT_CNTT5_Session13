import React, { Component } from "react";
import Children_Comp from "./Children_Comp";
interface Props {
  name?: string;
}

interface State {
  prop: Props;
}

export default class Parent_Comp extends Component<Props, State> {
  constructor(prop: Props) {
    super(prop);
    this.state = {
      prop: {
        name: "Nguyễn Văn A",
      },        
    };
  }
  render() {
    return (
      <>
        <h2>Họ và tên bên componet cha: {this.state.prop.name}</h2>
        <Children_Comp name={this.state.prop.name || "Chưa có tên"} />
      </>
    );
  }
}
