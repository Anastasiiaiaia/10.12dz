import React, { Component } from "react";

class TodoList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            task: "",
            tasks: []
        };
    }

    handleChange = (event) => {
        this.setState({
            task: event.target.value
        });
    };

    addTask = () => {
        if (this.state.task !== "") {
            this.setState({
                tasks: [...this.state.tasks, this.state.task],
                task: ""
            });
        }
    };

    render() {
        return (
            <div>
                <h2>{this.props.title}</h2>

                <input type="text" value={this.state.task} onChange={this.handleChange} 
                placeholder="Enter a to do task" />

                <button onClick={this.addTask}>
                    Add a task
                </button>

                <ul>
                    {this.state.tasks.map((task, index) => (
                        <li key={index}>{task}</li>
                    ))}
                </ul>
            </div>
        );
    }
}

export default TodoList;