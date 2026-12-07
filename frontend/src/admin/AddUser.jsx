
import React from "react";
import axios from "axios";

function AddUser() {
  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Admin Add User onSubmit is working!");

    const data = {
      username: event.target.username.value,
      email: event.target.email.value,
      password: event.target.password.value
    };

    try {
      const response = await axios.post(
        "http://localhost:5000/admin",
        data,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        }
      );

      console.log("Backend received:", response.data);

      alert("User added successfully!");

      event.target.reset();

    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Failed to add user");
    }
  };

  return (
    <div className="container mt-4">
      <div className="col-md-6">
        <h2>Add User</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="Enter username"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Add User
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddUser;
