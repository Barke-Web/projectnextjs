"use client";

import { useState } from "react";

export default function TableExamples() {
  // Sample data
  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", department: "Engineering", age: 28 },
    { id: 2, name: "Jane Smith", email: "jane@example.com", department: "Marketing", age: 32 },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", department: "Sales", age: 45 },
    { id: 4, name: "Alice Brown", email: "alice@example.com", department: "HR", age: 29 },
  ]);

  const [newUser, setNewUser] = useState({ name: "", email: "", department: "", age: "" });
  const [editingId, setEditingId] = useState(null);

  // Add new user
  const handleAddUser = () => {
    if (newUser.name && newUser.email) {
      setUsers([...users, { 
        id: Date.now(), 
        ...newUser, 
        age: parseInt(newUser.age) || 0 
      }]);
      setNewUser({ name: "", email: "", department: "", age: "" });
    }
  };

  // Delete user
  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  // Toggle edit mode
  const handleEdit = (id) => {
    setEditingId(editingId === id ? null : id);
  };

  // Update user
  const handleUpdate = (id, field, value) => {
    setUsers(users.map(user => 
      user.id === id ? { ...user, [field]: value } : user
    ));
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Next.js Table Examples</h1>
      
      {/* Basic HTML Table */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">1. Basic HTML Table</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                  Age
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user, index) => (
                <tr key={user.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.department}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{user.age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Table with CRUD Operations */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">2. Interactive Table with CRUD Operations</h2>
        
        {/* Add New User Section */}
        <div className="bg-gray-50 p-6 rounded-lg mb-6">
          <h3 className="text-lg font-medium mb-4">Add New User</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Name"
              value={newUser.name}
              onChange={(e) => setNewUser({...newUser, name: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({...newUser, email: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Department"
              value={newUser.department}
              onChange={(e) => setNewUser({...newUser, department: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="number"
              placeholder="Age"
              value={newUser.age}
              onChange={(e) => setNewUser({...newUser, age: e.target.value})}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={handleAddUser}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Add User
          </button>
        </div>

        {/* Interactive Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
            <thead className="bg-blue-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider border-b">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider border-b">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider border-b">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider border-b">
                  Age
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider border-b">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingId === user.id ? (
                      <input
                        type="text"
                        value={user.name}
                        onChange={(e) => handleUpdate(user.id, 'name', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingId === user.id ? (
                      <input
                        type="email"
                        value={user.email}
                        onChange={(e) => handleUpdate(user.id, 'email', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <div className="text-sm text-gray-600">{user.email}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingId === user.id ? (
                      <input
                        type="text"
                        value={user.department}
                        onChange={(e) => handleUpdate(user.id, 'department', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        {user.department}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {editingId === user.id ? (
                      <input
                        type="number"
                        value={user.age}
                        onChange={(e) => handleUpdate(user.id, 'age', parseInt(e.target.value))}
                        className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <div className="text-sm text-gray-600">{user.age}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEdit(user.id)}
                      className={`${
                        editingId === user.id 
                          ? 'bg-green-600 hover:bg-green-700' 
                          : 'bg-yellow-600 hover:bg-yellow-700'
                      } text-white px-3 py-1 rounded text-xs transition-colors`}
                    >
                      {editingId === user.id ? 'Save' : 'Edit'}
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Responsive Cards (Mobile-friendly alternative) */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">3. Responsive Cards (Mobile-friendly)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {users.map((user) => (
            <div key={user.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{user.name}</h3>
                <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                  {user.department}
                </span>
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Age:</strong> {user.age}</p>
              </div>
              <div className="mt-4 flex space-x-2">
                <button className="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition-colors">
                  Edit
                </button>
                <button className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 transition-colors">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Simple Data Display Table */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">4. Simple Data Display</h2>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">User Statistics</h3>
          </div>
          <div className="px-6 py-4">
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <dt className="text-sm font-medium text-gray-500">Total Users</dt>
                <dd className="text-2xl font-bold text-gray-900">{users.length}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Average Age</dt>
                <dd className="text-2xl font-bold text-gray-900">
                  {Math.round(users.reduce((acc, user) => acc + user.age, 0) / users.length)}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Departments</dt>
                <dd className="text-2xl font-bold text-gray-900">
                  {new Set(users.map(user => user.department)).size}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}