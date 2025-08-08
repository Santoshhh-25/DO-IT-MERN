import { useState } from "react";
import axios from "axios";

export function CreateTodo() {
    const [title, setTitle] = useState("");
    const [description, setdescription] = useState("");

    const refreshPage = () => {
        window.location.reload();
    }

    return <div className="card create-todo-card">
        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)}></input><br></br>
        <input type="text" placeholder="description" value={description} onChange={(e) => setdescription(e.target.value)}></input><br></br>

        <button className="add-button" onClick={() => {
            axios.post("http://localhost:5000/todo", {
                title: title,
                description: description
            })
                .then(response => {
                    alert("Todo added successfully");
                    refreshPage();
                })
                .catch(error => {
                    // Handle error
                    console.error("There was an error adding the todo!", error);
                    alert("Failed to add todo.");
                });
        }}>Add Todo</button>
    </div >
}
