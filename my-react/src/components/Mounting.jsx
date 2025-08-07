import React from "react";

class MountingExample extends React.Component {
  constructor(props) {
    super(props);
    this.state = { message: "Hello" };
    console.log("constructor: Component is created");
  }
  componentDidMount() {
    console.log("componentDidMount: Component is mounted");
  }
  

  render() {
    console.log("render: Rendering component ");
    return <h1>{this.state.message}</h1>;
  }
  
}

export default MountingExample;
