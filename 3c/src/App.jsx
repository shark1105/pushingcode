import React, { useState } from 'react'; 
 
function App() { 
  // Step 1: Define state for form inputs and submitted data 
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '' 
  }); 
 
  const [submittedData, setSubmittedData] = useState(null); 
 
  // Step 2: Handle input changes 
  const handleChange = (event) => { 
    const { name, value } = event.target; 
    setFormData((prevData) => ({ 
      ...prevData, 
      [name]: value 
    })); 
  }; 
 
  // Step 3: Handle form submission 
  const handleSubmit = (event) => { 
    event.preventDefault(); // prevent page reload 
    setSubmittedData(formData); // store submitted data 
    setFormData({ name: '', email: '' }); // reset form 
  }; 
 
  return ( 
    <div style={{ padding: '20px' }}> 
      <h1>React Form Example</h1> 
 
      {/* Step 4: Form UI */} 
      <form onSubmit={handleSubmit}> 
        <div> 
          <label>Name: </label> 
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required 
          /> 
        </div> 
        <br /> 
        <div> 
          <label>Email: </label> 
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            required 
          /> 
        </div> 
        <br /> 
        <button type="submit">Submit</button> 
      </form> 
 
      {/* Step 5: Display submitted data */} 
      {submittedData && ( 
        <div style={{ marginTop: '20px' }}> 
          <h2>Submitted Data:</h2> 
          <p><strong>Name:</strong> {submittedData.name}</p> 
          <p><strong>Email:</strong> {submittedData.email}</p> 
        </div> 
      )} 
    </div> 
  ); 
} 
 
export default App;