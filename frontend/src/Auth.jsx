
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      email: e.target.email.value,
      password: e.target.password.value
    };

    try {
      if (isLogin) {
        // Login
        const response = await axios.post(
          "http://localhost:5000/login",
          data
        );

        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);

        if (response.data.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/user");
        }

      } else {
        // Signup
        data.username = e.target.username.value;

        await axios.post(
          "http://localhost:5000/signup",
          data
        );

        alert("Account created successfully!");
        setIsLogin(true);
      }

    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "420px" }}>

        <h2 className="text-center mb-4">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <div className="d-flex mb-4">
          <button
            type="button"
            className={`btn w-50 ${isLogin ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            type="button"
            className={`btn w-50 ms-2 ${!isLogin ? "btn-success" : "btn-outline-success"}`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>

          {!isLogin && (
            <input
              type="text"
              name="username"
              className="form-control mb-3"
              placeholder="Enter Username"
              required
            />
          )}

          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Enter Email"
            required
          />

          <input
            type="password"
            name="password"
            className="form-control mb-3"
            placeholder="Enter Password"
            required
          />

          <button
            type="submit"
            className={`btn w-100 ${isLogin ? "btn-primary" : "btn-success"}`}
          >
            {isLogin ? "Login" : "Create Account"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default Auth;
