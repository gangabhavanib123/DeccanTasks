import React, { useState } from 'react';
import './InputReflector.css';

const MessageInput = ({ label }) => {
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const text = e.target.value.slice(0, 50);
    setMessage(text);
  };

  return (
    <div className='reflector-con'>
      <h1>Live Text Mirror</h1>
      <label>{label}</label>
      <input
        type="text" value={message} onChange={handleChange} placeholder="Type something..." />
      <h3>Live Preview:</h3>
      <p className='message'>{message}</p>
      
        <span className='char'>Characters: </span>
        <span> {message.length} / 50</span>
   
    </div>
  );
};

export default MessageInput;
