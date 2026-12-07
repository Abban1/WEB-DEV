
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// PRODUCT MODEL
const Product = mongoose.model("Product", {
  productName: String,
  price: Number,
  quantity: Number,
  description: String
});

// USER MODEL
const User = mongoose.model("User", {
  username: String,
  email: String,
  password: String,
  role: {
    type: String,
    default: "user"
  }
});

// VERIFY TOKEN
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token required" });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// CHECK ROLE
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
};

// SIGNUP
app.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    await User.create({
      username,
      email,
      password,
      role: "user"
    });

    res.json({ message: "Signup successful" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role || "user"
      },
      process.env.JWT_SECRET
    );

    res.json({
      message: "Login successful",
      token,
      role: user.role || "user"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PRODUCT ROUTES (ADMIN + USER)

// ADD PRODUCT
app.post("/user", verifyToken, authorizeRoles("admin", "user"), async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// VIEW PRODUCTS
app.get("/user", verifyToken, authorizeRoles("admin", "user"), async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE PRODUCT
app.put("/user/:id", verifyToken, authorizeRoles("admin", "user"), async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE PRODUCT
app.delete("/user/:id", verifyToken, authorizeRoles("admin", "user"), async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADMIN ROUTES (USER MANAGEMENT)

// ADD USER
app.post("/admin", verifyToken, authorizeRoles("admin"), async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const user = await User.create({
      username,
      email,
      password,
      role: "user"
    });

    res.json({ message: "User added successfully", user });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// VIEW USERS
app.get("/admin", verifyToken, authorizeRoles("admin"), async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE USER
app.put("/admin/:id", verifyToken, authorizeRoles("admin"), async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, password },
      { new: true, runValidators: true }
    ).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE USER
app.delete("/admin/:id", verifyToken, authorizeRoles("admin"), async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// CREATE INITIAL ADMIN
const createAdmin = async () => {
  const admin = await User.findOne({
    email: process.env.ADMIN_EMAIL
  });

  if (!admin) {
    await User.create({
      username: "Admin",
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: "admin"
    });

    console.log("Admin account created");
  } else if (admin.role !== "admin") {
    admin.role = "admin";
    await admin.save();
  }
};

// CONNECT DATABASE AND START SERVER
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected successfully!");

    await createAdmin();

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((error) => {
    console.log(error.message);
  });
