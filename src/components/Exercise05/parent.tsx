import React, { Component } from 'react'
import Children from './children';

interface ParentProps {
    id: number;
    name: string;
    price:  number;
    quantity: number;
}

interface ChildrenProps {
    parent: ParentProps;
}

export default class Parent extends Component<ParentProps, ChildrenProps> {
    constructor(props: ParentProps) {
        super(props);
        this.state = {
            parent: props,
        };
    }
  render() {
    return (
      <>
        <Children {...this.state.parent} />
      </>
    )
  }
}
