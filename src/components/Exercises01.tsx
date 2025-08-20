import React, { Component } from 'react'

interface Props {
    name: string
}

interface State {
  name: string;
}

export default class Exercises01 extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            name: props.name
        }
    }
  render() {
    return (
      <div>
        <h1>Họ và tên: {this.state.name}</h1>
      </div>
    )
  }
}
