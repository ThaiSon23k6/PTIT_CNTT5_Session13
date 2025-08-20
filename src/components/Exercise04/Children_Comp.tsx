import React, { Component } from 'react'

interface Props {
  name: string;
}

export default class Children_Comp extends Component<Props> {
  render() {
    return (
      <>
        <h3>Họ và tên bên component con: {this.props.name}</h3>
      </>
    )
  }
}
