import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState(null);

  // ✅ Fetch all users
  const fetchAllUser = async () => {
    const res = await axios.get("http://localhost:8080/hollywood");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchAllUser();
  }, []);

  // ✅ Add user
  const handleAddUser = async () => {
    await axios.post("http://localhost:8080/hollywood", { name, age });
    setName(""); setAge("");
    fetchAllUser();
  };

  // ✅ Delete user
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8080/hollywood/${id}`);
    fetchAllUser();
  };

  // ✅ Edit user
  const handleEdit = async (id) => {
    await axios.put(`http://localhost:8080/hollywood/${id}`, { name, age });
    setName(""); setAge("");
    setEditId(null);
    fetchAllUser();
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">User List</h1>

      {/* Form */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter name"
          className="border p-2 rounded w-full"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter age"
          className="border p-2 rounded w-24"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 rounded"
          onClick={() => (editId ? handleEdit(editId) : handleAddUser())}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* User List */}
      <div className="space-y-2">
        {users.map((u) => (
          <div
            key={u._id}
            className="flex justify-between items-center bg-white shadow p-3 rounded"
          >
            <div>
              <p className="font-semibold">{u.name}</p>
              <p className="text-gray-500 text-sm">Age: {u.age}</p>
            </div>
            <div className="flex gap-2">
              <button
                className="bg-yellow-400 text-white px-3 py-1 rounded"
                onClick={() => {
                  setName(u.name);
                  setAge(u.age);
                  setEditId(u._id);
                }}
              >
                Edit
              </button>
              <button
                className="bg-red-500 text-white px-3 py-1 rounded"
                onClick={() => handleDelete(u._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;



