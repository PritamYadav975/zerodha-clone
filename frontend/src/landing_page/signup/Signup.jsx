
import React, { useState } from "react";
import axios from "axios";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
        ...prevData,
        [name]: value
    }));
    
}; 
const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const response = await axios.post(
            "https://zerodha-backend-2x5e.onrender.com/auth/signup",
            formData
        );

        console.log(response.data);
        alert("Signup successful! Please login to continue.");

        window.location.href = "https://zerodha-frontend-kyng.onrender.com/";

    } catch (error) {
        console.log(error);

        alert(
            error.response?.data?.message ||
            "Something went wrong!"
        );
    }
};
  return (
    <div className="signup-container">
      <h2>Create your account</h2>
      <p>Start your investment journey with us.</p>
       
       <form onSubmit={handleSubmit}>
        <input 
        className="form-control"
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
       />
        <input
                className="form-control"
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
    />

        <input
        className="form-control"
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
    />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;
