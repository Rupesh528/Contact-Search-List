import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api')
      .then(response => setUsers(response.data))
      .catch(error => console.error('Error fetching users:', error));
  }, []);
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Name validation: check if name is not empty
    if (!name.trim()) {
      alert('Please enter a name.');
      return;
    }

    // Email validation: check if email is not empty and has a valid format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Phone number validation: check if phone number is not empty and has 10 digits
    const phoneRegex = /^\d{10}$/;
    if (!phone.trim() || !phoneRegex.test(phone)) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api', { name, email, phone });

      setName('');
      setEmail('');
      setPhone('');

      const response = await axios.get('http://localhost:5000/api');
      setUsers(response.data);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };
  const handleNameChange = (event, id) => {
    const updatedUsers = users.map(user => {
      if (user._id === id) {
        return { ...user, name: event.target.value };
      }
      return user;
    });
    setUsers(updatedUsers);
  };

  const handleEmailChange = (event, id) => {
    const updatedUsers = users.map(user => {
      if (user._id === id) {
        return { ...user, email: event.target.value };
      }
      return user;
    });
    setUsers(updatedUsers);
  };

  const handlePhoneChange = (event, id) => {
    const updatedUsers = users.map(user => {
      if (user._id === id) {
        return { ...user, phone: event.target.value };
      }
      return user;
    });
    setUsers(updatedUsers);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleUpdate = async (id, newName, newEmail, newPhone) => {
    try {
      await axios.put(`http://localhost:5000/api/${id}`, { name: newName, email: newEmail, phone: newPhone });

      const response = await axios.get('http://localhost:5000/api');
      setUsers(response.data);
      
      alert('Contact updated successfully');
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/${id}`);

      const response = await axios.get('http://localhost:5000/api');
      setUsers(response.data);
      
      alert('Contact deleted successfully');
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  const handleCopyPhone = (phone) => {
    navigator.clipboard.writeText(phone);
    alert('Phone number copied to clipboard');
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.phone.includes(searchTerm)
  );

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', padding: '10px', overflowY: 'auto' }}>
        <h2>Add Contact</h2>
        <form onSubmit={handleFormSubmit}>
          <label>
            Name:
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <br />
          <label>
            Email:
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <br />
          <label>
            Phone:
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <br />
          <button type="submit">Add User</button>
        </form>
  
        <h1>Contact List</h1>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearch}
          placeholder="Search contact..."
        />
        <ol style={{  padding: '10px'}}>
          {filteredUsers.map(user => (
            <li key={user._id}>
              <input type="text" value={user.name} onChange={(e) => handleNameChange(e, user._id)} />
              <input type="text" value={user.email} onChange={(e) => handleEmailChange(e, user._id)} />
              <input type="text" value={user.phone} onChange={(e) => handlePhoneChange(e, user._id)} />
              <button className="updateButton" onClick={() => handleUpdate(user._id, user.name, user.email, user.phone)}>Update</button>
              <button className="deleteButton" onClick={() => handleDelete(user._id)}>Delete</button>
              <button className="copyButton" onClick={() => handleCopyPhone(user.phone)}>Copy</button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default App;
