import axios from "axios";
import { postLogin } from "../api/auth";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  //登入送出
  const onSubmit = async (account) => {
    try {
      const loginRes = await postLogin(account);
      //設定cookie
      const { token, expired } = loginRes.data;
      document.cookie = `crystalToken=${token}; expires=${new Date(expired).toUTCString()}; path=/`;
      axios.defaults.headers.common.Authorization = token;

      navigate("/admin/productlist");
    } catch (error) {
      alert("登入失敗");
    }
  };

  return (
    <div className="d-flex flex-column justify-content-center align-items-center">
      <h1 className="mb-3">Login</h1>
      <form
        className="d-flex flex-column gap-3"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="form-floating">
          <input
            name="username"
            type="email"
            className="form-control"
            id="username"
            placeholder="name@example.com"
            {...register("username", {
              required: "請輸入 Email",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Email 格式不正確",
              },
            })}
          />
          <label htmlFor="username">Email address</label>
          {errors.username && (
            <p className="text-danger">{errors.username.message}</p>
          )}
        </div>
        <div className="form-floating">
          <input
            name="password"
            type="password"
            className="form-control"
            id="password"
            placeholder="Password"
            {...register("password", {
              required: "請輸入密碼",
              minLength: {
                value: 6,
                message: "密碼長度至少需 6 碼",
              },
            })}
          />
          <label htmlFor="password">Password</label>
          {errors.password && (
            <p className="text-danger">{errors.password.message}</p>
          )}
        </div>
        <button className="btn btn-primary">Sign In</button>
      </form>
      <p className="mt-2 text-muted">&copy; 2026~∞ - CINDY CRYSTAL</p>
    </div>
  );
}

export default Login;
