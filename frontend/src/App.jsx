
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import Auth from "./Auth.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

// Admin Components
import AddProduct from "./admin/AddProduct.jsx";
import ViewProducts from "./admin/ViewProducts.jsx";
import UpdateProduct from "./admin/UpdateProduct.jsx";
import DeleteProduct from "./admin/DeleteProduct.jsx";

import AddUser from "./admin/AddUser.jsx";
import ViewUsers from "./admin/ViewUsers.jsx";
import UpdateUser from "./admin/UpdateUser.jsx";
import DeleteUser from "./admin/DeleteUser.jsx";

// User Components
import UserAddProduct from "./user/AddProduct.jsx";
import UserViewProducts from "./user/ViewProducts.jsx";
import UserUpdateProduct from "./user/UpdateProduct.jsx";
import UserDeleteProduct from "./user/DeleteProduct.jsx";

function Layout({ title, children, links }) {
  return (
    <>
      <nav className="navbar navbar-dark bg-dark px-4">
        <Link to="/" className="navbar-brand text-decoration-none">
          Product Management System
        </Link>
      </nav>

      <div className="container-fluid mt-4">
        <h2 className="mb-4">{title}</h2>

        <div className="row">
          <aside className="col-md-3 col-lg-2 mb-4">
            <div className="list-group">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="list-group-item list-group-item-action"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </aside>

          <main className="col-md-9 col-lg-10">
            <div className="card shadow-sm">
              <div className="card-body">{children}</div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

const adminLinks = [
  { path: "/admin/add-product", label: "Add Product" },
  { path: "/admin/view-products", label: "View Products" },
  { path: "/admin/update-product", label: "Update Product" },
  { path: "/admin/delete-product", label: "Delete Product" },
  { path: "/admin/add-user", label: "Add User" },
  { path: "/admin/view-users", label: "View Users" },
  { path: "/admin/update-user", label: "Update User" },
  { path: "/admin/delete-user", label: "Delete User" },
];

const userLinks = [
  { path: "/user/add-product", label: "Add Product" },
  { path: "/user/view-products", label: "View Products" },
  { path: "/user/update-product", label: "Update Product" },
  { path: "/user/delete-product", label: "Delete Product" },
];

function AdminLayout({ children }) {
  return (
    <Layout title="Admin Dashboard" links={adminLinks}>
      {children}
    </Layout>
  );
}

function UserLayout({ children }) {
  return (
    <Layout title="User Dashboard" links={userLinks}>
      {children}
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login and Signup */}
        <Route path="/" element={<Auth />} />

        {/* Admin Routes */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <Navigate to="/admin/add-product" replace />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add-product"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <AddProduct />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/view-products"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <ViewProducts />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/update-product"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <UpdateProduct />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/delete-product"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <DeleteProduct />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/add-user"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <AddUser />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/view-users"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <ViewUsers />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/update-user"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <UpdateUser />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/delete-user"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout>
                <DeleteUser />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* User Routes */}

        <Route
          path="/user"
          element={
            <ProtectedRoute role="user">
              <Navigate to="/user/view-products" replace />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/add-product"
          element={
            <ProtectedRoute role="user">
              <UserLayout>
                <UserAddProduct />
              </UserLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/view-products"
          element={
            <ProtectedRoute role="user">
              <UserLayout>
                <UserViewProducts />
              </UserLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/update-product"
          element={
            <ProtectedRoute role="user">
              <UserLayout>
                <UserUpdateProduct />
              </UserLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/delete-product"
          element={
            <ProtectedRoute role="user">
              <UserLayout>
                <UserDeleteProduct />
              </UserLayout>
            </ProtectedRoute>
          }
        />

        {/* Unknown URLs */}
        <Route
          path="*"
          element={
            <div className="container mt-5">
              <h2>404 - Page Not Found</h2>
              <Link to="/">Return Home</Link>
            </div>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
