import { NavLink, Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import { postCheckLogin } from "../api/auth";
import { useEffect } from "react";

function AdminLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("crystalToken="))
      ?.split("=")[1];

    if (!token) {
      navigate("/login");
      return;
    }

    axios.defaults.headers.common.Authorization = token;

    const checkLogin = async () => {
      try {
        await postCheckLogin(token);
      } catch (error) {
        console.log(error.response?.data?.message);
        navigate("/login");
      }
    };
    checkLogin();
  }, []);

  const logout = () => {
    document.cookie =
      "crystalToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    delete axios.defaults.headers.common.Authorization;
    navigate("/login");
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <header>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center py-2">
            <ul className="navbar list-unstyled d-flex mb-0">
              <li className="nav-item me-3">
                <NavLink className="nav-link" to="/admin/productlist">
                  產品列表
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/admin/order">
                  訂單列表
                </NavLink>
              </li>
            </ul>
            <button type="button" className="btn  py-0" onClick={logout}>
              <i className="bi bi-box-arrow-right fs-3"></i>
            </button>
          </div>
        </div>
      </header>
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <footer></footer>
    </div>
  );
}

export default AdminLayout;
