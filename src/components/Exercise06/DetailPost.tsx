import React, { Component } from 'react'

interface DetailPostProps {
    id: number;
    title: string;
    content: string;
    author: string;
}

export default class DetailPost extends Component<DetailPostProps> {
    constructor(props: DetailPostProps) {
        super(props);
    }
  render() {
    return (
      <div>
        <p>ID: {this.props.id}</p>
        <p>Title: {this.props.title}</p>
        <p>Content: {this.props.content}</p>
        <p>Author: {this.props.author}</p>
      </div>
    )
  }
}

