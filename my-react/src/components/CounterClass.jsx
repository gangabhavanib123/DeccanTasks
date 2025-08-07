// import React from "react";

// class CounterClass extends React.Component{


//     render(){
//         return (
//          <>
//          <h1>Hello Component</h1>
//          <p>Hi {this.props.name}</p>
//          <p>Course {this.props.course}</p>
//          </>   
//         )
//     }
// }
// export default CounterClass;

// import React from "react";

// const CounterClass = ({name, course}) => {


//     return(
//         <>
//         <h1>Hello</h1>
//         <p>Hi {name}</p>
//         <p>Course {course}</p>
//         </>
//     )
// }
// export default CounterClass;


import React from "react";

class CounterClass extends React.Component{
state={
    count: 0,
}
// constructor(props){
//     super(props);
//     this.state={
//         count:0,
//         name: "dxcgvjh",
//     }

// }

handleIncr = () => {
    this.setState({count: this.state.count+1})
}
handleDecr = () => {
    this.setState({count: this.state.count-1})
}
    render(){
        return <>
        <h1>Counter:{this.state.count}</h1>
        <button onClick={this.handleIncr}>Increment</button>
        <button onClick={this.handleDecr}>Decrement</button>
        </>
    }
}
export default CounterClass;