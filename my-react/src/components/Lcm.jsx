import React from "react";

class Lcm extends React.Component{
    constructor(props){
        super(props)
        this.state = {
        count: 0
        }
        console.log("constructor: component created")
    }
    componentDidMount(){
        console.log("componentDidMount: Component is Mounted to the DOM");
        
    }

    componentDidUpdate(prevProps, prevState){
        console.log("componentDidUpdate: component is updated");
        console.log("previous State", prevState);
        console.log("current state", this.state);
    }

    handleIncr=()=>{
        this.setState({count: this.state.count+1});
    }

render(){
    return<>
    <h1>Class Component:{this.state.count}</h1>
    <button onClick={this.handleIncr}>Increment</button>
    </>
}
}
export default Lcm;