import './App.css';
import MessageInput from './components/InputReflector';
// import Lcm from './components/Lcm';
// import MountingExample from './components/Mounting';
// import UpdatingExample from "./components/Updating";
// import CounterApp from './components/CounterApp';
// import Welcome from './components/Welcome';
// import Message from './components/Message';
// import CounterClass from './components/CounterClass';
// import ToDoList from './components/ToDoList';

function App() {
  return (
    <div className="App">
      {/* <CounterApp/> */}
     {/* <Welcome/> */}
      {/* <Message/> */}
      {/* <CounterClass name="bhavani" course="React"/> */}
      {/* // <CounterClass count={0}/>   */}
      {/* <ToDoList/> */}
      {/* <Lcm/> */}
      {/* <MountingExample/> */}
      {/* <UpdatingExample/> */}
      <MessageInput  label="Enter your message:"/>
    </div>
  );
}

export default App;
