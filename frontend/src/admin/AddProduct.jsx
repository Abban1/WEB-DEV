
import React from "react";
import axios from "axios";

function AddProduct() {
  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Admin Add Product onSubmit is working!");

    const data = {
      productName: event.target.productName.value,
      price: event.target.price.value,
      quantity: event.target.quantity.value,
      description: event.target.description.value
    };

    try {
      const response = await axios.post(
        "http://localhost:5000/user",
        data,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        }
      );

      console.log("Backend received:", response.data);

      alert("Product added successfully!");

      event.target.reset();

    } catch (error) {
      console.log(error);

      alert(error.response?.data?.message || "Failed to add product");
    }
  };

  return (
    <div className="container mt-4">
      <div className="col-md-6">
        <h2>Add Product</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              name="productName"
              className="form-control"
              placeholder="Enter product name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Price</label>
            <input
              type="number"
              name="price"
              className="form-control"
              placeholder="Enter price"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Quantity</label>
            <input
              type="number"
              name="quantity"
              className="form-control"
              placeholder="Enter quantity"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-control"
              placeholder="Enter description"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;
