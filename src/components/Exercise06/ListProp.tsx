import React, { Component } from 'react'
import DetailPost from './DetailPost';

interface ListPropProps {
    id: number[];
    title: string[];
    content: string[];
    author: string[];
}

export default class ListProp extends Component<ListPropProps> {
    constructor(props: ListPropProps) {
        super(props);
    }
  render() {
    return (
      <div>
        <h2>Danh sách bài viết</h2>
        {this.props.id.map((id, index) => (
          <DetailPost
            key={id}
            id={id}
            title={this.props.title[index]}
            content={this.props.content[index]}
            author={this.props.author[index]}
          />
        ))}
      </div>
    )
  }
}
