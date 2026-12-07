
import React from "react";
import axios from "axios";

function DeleteProduct() {
  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Admin Delete Product onSubmit is working!");

    const productId = event.target.productId.value;

    try {
      const response = await axios.delete(
        "http://localhost:5000/user/" + productId,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        }
      );

      console.log("Backend received:", response.data);

      alert("Product deleted successfully!");

      event.target.reset();

    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Failed to delete product");
    }
  };

  return (
    <div className="container mt-4">
      <div className="col-md-6">
        <h2>Delete Product</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Product ID</label>

            <input
              type="text"
              name="productId"
              className="form-control"
              placeholder="Enter MongoDB Product ID"
              required
            />
          </div>

          <button type="submit" className="btn btn-danger w-100">
            Delete Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default DeleteProduct;
