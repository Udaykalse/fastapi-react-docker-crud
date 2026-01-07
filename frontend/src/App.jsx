import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000/items";

function App() {
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching items:", error);
      setError("Failed to fetch tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async (e) => {
    e.preventDefault();
    if (!itemName.trim()) return;
    
    setError(null);
    try {
      await axios.post(API_URL, {
        id: Math.floor(Math.random() * 10000), 
        name: itemName
      });
      setItemName("");
      fetchItems();
    } catch (error) {
      console.error("Error adding item:", error);
      setError("Failed to add task. Please try again.");
    }
  };

  const deleteItem = async (id) => {
    setError(null);
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchItems();
    } catch (error) {
      console.error("Error deleting item:", error);
      setError("Failed to delete task. Please try again.");
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-header">My Task Manager</h1>
      
      {error && <div className="error-state">{error}</div>}
      
      <form className="task-form" onSubmit={addItem}>
        <input 
          type="text" 
          placeholder="Enter task name..."
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          className="task-input"
        />
        <button 
          type="submit" 
          className="add-button"
          disabled={!itemName.trim()}
        >
          Add Task
        </button>
      </form>

      <div className="task-list-container">
        <div className="task-list-header">
          Tasks ({items.length})
        </div>
        
        {loading ? (
          <div className="loading-state">Loading tasks...</div>
        ) : items.length === 0 ? (
          <div className="empty-state">
            No tasks yet. Add a task to get started!
          </div>
        ) : (
          <ul className="task-list">
            {items.map((item) => (
              <li key={item.id} className="task-item">
                <span className="task-name">{item.name}</span>
                <button 
                  onClick={() => deleteItem(item.id)}
                  className="delete-button"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;