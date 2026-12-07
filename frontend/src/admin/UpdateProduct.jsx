
import React from "react";
import axios from "axios";

function UpdateProduct() {
  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Admin Update Product onSubmit is working!");

    const productId = event.target.productId.value;

    const data = {
      productName: event.target.productName.value,
      price: event.target.price.value,
      quantity: event.target.quantity.value
    };

    try {
      const response = await axios.put(
        "http://localhost:5000/user/" + productId,
        data,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        }
      );

      console.log("Backend received:", response.data);

      alert("Product updated successfully!");

      event.target.reset();

    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Failed to update product");
    }
  };

  return (
    <div className="container mt-4">
      <div className="col-md-6">
        <h2>Update Product</h2>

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

          <div className="mb-3">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              name="productName"
              className="form-control"
              placeholder="Enter new product name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Price</label>
            <input
              type="number"
              name="price"
              className="form-control"
              placeholder="Enter new price"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Quantity</label>
            <input
              type="number"
              name="quantity"
              className="form-control"
              placeholder="Enter new quantity"
              required
            />
          </div>

          <button type="submit" className="btn btn-warning w-100">
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateProduct;
