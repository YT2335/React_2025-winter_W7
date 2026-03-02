import axios from "axios";

// 設定API
const BASE_URL = import.meta.env.VITE_BASE_URL;

// 登入
export const postLogin = (account) => {
  return axios.post(`${BASE_URL}/admin/signin`, account);
};

// 登入確認
export const postCheckLogin = () => {
  return axios.post(`${BASE_URL}/api/user/check`);
};
