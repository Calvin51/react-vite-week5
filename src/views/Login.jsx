import { useState } from "react";
import axios from "axios";

// API 設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Login({ getProducts, setIsAuth }) {
  // 表單資料狀態(儲存登入表單輸入)
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  // 登入表單輸入處理
  const eventHandler = (e) => {
    const { value, name } = e.target;
    setFormData((prevData) => ({
      ...prevData, // 保留原有屬性
      [name]: value, // 更新特定屬性
    }));
    // console.log(name, value);
  };

  //串接登入Api
  const onSubmit = async (e) => {
    try {
      e.preventDefault(); //避免預設事件
      const res = await axios.post(`${API_BASE}/admin/signin`, formData);
      // console.log(res.data);
      const { token, expired } = res.data;
      // 設定 Cookie
      document.cookie = `hexToken=${token};expires=${new Date(expired)};`;
      // 修改實體建立時所指派的預設配置
      axios.defaults.headers.common["Authorization"] = token;
      //取得產品資料
      getProducts();
      //設定登入狀態
      setIsAuth(true);
    } catch (error) {
      //設定登入狀態
      setIsAuth(false);
      console.log(error.response);
    }
  };

  return (
    <div className="container login">
      <h1>會員登入</h1>
      <form className="form-floating" onSubmit={(e) => onSubmit(e)}>
        <div className="form-floating mb-3">
          <input
            type="email"
            className="form-control"
            id="username"
            name="username"
            placeholder="name@example.com"
            onChange={(e) => eventHandler(e)}
          />
          <label htmlFor="username">Email address</label>
        </div>
        <div className="form-floating">
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            placeholder="Password"
            onChange={(e) => eventHandler(e)}
          />
          <label htmlFor="password">Password</label>
        </div>
        <button type="submit" className="btn btn-primary w-100 mt-2">
          登入
        </button>
      </form>
    </div>
  );
}

export default Login;
