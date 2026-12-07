
import React from "react";
import axios from "axios";

function UpdateUser() {
  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Admin Update User onSubmit is working!");

    const userId = event.target.userId.value;

    const data = {
      username: event.target.username.value,
      email: event.target.email.value
    };

    try {
      const response = await axios.put(
        "http://localhost:5000/admin/" + userId,
        data,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        }
      );

      console.log("Backend received:", response.data);

      alert("User updated successfully!");

      event.target.reset();

    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Failed to update user");
    }
  };

  return (
    <div className="container mt-4">
      <div className="col-md-6">
        <h2>Update User</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">User ID</label>
            <input
              type="text"
              name="userId"
              className="form-control"
              placeholder="Enter MongoDB User ID"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="Enter new username"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter new email"
              required
            />
          </div>

          <button type="submit" className="btn btn-warning w-100">
            Update User
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateUser;
