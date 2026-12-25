import React, { Component } from "react";

class ColorChange extends Component {
    constructor(props) {
        super(props);

        this.state = {
            color: "white"
        };
    }

    handleChange = (event) => {
        this.setState({
            color: event.target.value
        });
    };

    render() {
        return (
            <div style={{ backgroundColor: this.state.color}}>
                <h2>{this.props.title}</h2>
                
                <select onChange={this.handleChange}>
                    <option value="white">White</option>
                    <option value="red">Red</option>
                    <option value="orange">Orange</option>
                    <option value="blue">Blue</option>
                    <option value="green">Green</option>
                    <option value="yellow">Yellow</option>
                    <option value="pink">Pink</option>
                </select>
            </div>
        );
    }
}

export default ColorChange;