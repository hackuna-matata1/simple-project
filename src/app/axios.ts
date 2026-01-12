import axios from "axios";

const inst = axios.create();
inst.interceptors.request.use((config) => {
  const toket = localStorage.getItem("access_token");
  config.headers.Authorization = "Bearer " + toket;
  return config;
});
export default inst;
