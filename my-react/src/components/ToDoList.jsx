import React, { useState } from 'react';
import './ToDoList.css';

function ToDoList() {
    const [task, setTask] = useState('');
    const [multasks, setMulTasks] = useState([]);

    const addTask = () => {
        if (task !== '') {
            setMulTasks([...multasks, task]);
            setTask('');
        }
    };
    const deleteTask = (index) => {
        const newTasks = multasks.filter((_, i) => i !== index);
        setMulTasks(newTasks);
    };

    return (
        <div className='background'>
            <div className='todo'>
                <h1 className='header'>To-Do List <img src="https://tse4.mm.bing.net/th/id/OIP.75QV7SzR942bUAiGAiWveAHaHa?pid=Api&P=0&h=180" alt=""  height="20px" width="25px"/></h1>
                <input
                    type="text"
                    placeholder="Add task"
                    value={task}
                    onChange={(e) => setTask(e.target.value)} />
                <button onClick={addTask} className='add'>Add</button>
                <ol type="i" className='list'>
                    {multasks.map((t, i) => (
                        <li>{t}
                            <button onClick={() => deleteTask(i)} className='delete'> Delete </button>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}

export default ToDoList;

