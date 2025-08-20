import React, { Component } from "react";

interface TodoProps {
  id: number;
  content: string;
  completed: boolean;
}

export default class TodoItem extends Component<TodoProps> {
  render() {
    return (
      <>
        <div className="todo-item">
          <input type="checkbox" className="todo-checkbox" />
          <span className="todo-text">{this.props.content}</span>
          <div className="todo-actions">
            <button className="delete-btn">🗑️ Xóa</button>
          </div>
        </div>
        <div className="todo-item">
          <input type="checkbox" className="todo-checkbox" />
          <span className="todo-text completed">{this.props.content}</span>
          <div className="todo-actions">
            <button className="delete-btn">🗑️ Xóa</button>
          </div>
        </div>
        <div className="todo-item">
          <input type="checkbox" className="todo-checkbox" />
          <span className="todo-text">{this.props.content}</span>
          <div className="todo-actions">
            <button className="delete-btn">🗑️ Xóa</button>
          </div>
        </div>
        <div className="todo-item">
          <input type="checkbox" className="todo-checkbox" />
          <span className="todo-text completed">{this.props.content}</span>
          <div className="todo-actions">
            <button className="delete-btn">🗑️ Xóa</button>
          </div>
        </div>
        <div className="todo-item">
          <input type="checkbox" className="todo-checkbox" />
          <span className="todo-text">{this.props.content}</span>
          <div className="todo-actions">
            <button className="edit-btn">✏️ Sửa</button>
            <button className="delete-btn">🗑️ Xóa</button>
          </div>
        </div>
        <div className="todo-item">
          <input type="checkbox" className="todo-checkbox" />
          <span className="todo-text">{this.props.content}</span>
          <div className="todo-actions">
            <button className="delete-btn">🗑️ Xóa</button>
          </div>
        </div>
      </>
    );
  }
}
