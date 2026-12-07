
import React from "react";
import axios from "axios";

function DeleteUser() {
  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Admin Delete User onSubmit is working!");

    const userId = event.target.userId.value;

    try {
      const response = await axios.delete(
        "http://localhost:5000/admin/" + userId,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        }
      );

      console.log("Backend received:", response.data);

      alert("User deleted successfully!");

      event.target.reset();

    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Failed to delete user");
    }
  };

  return (
    <div className="container mt-4">
      <div className="col-md-6">
        <h2>Delete User</h2>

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

          <button type="submit" className="btn btn-danger w-100">
            Delete User
          </button>
        </form>
      </div>
    </div>
  );
}

export default DeleteUser;
