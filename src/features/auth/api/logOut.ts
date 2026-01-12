import axios from "../../../app/axios";

export const logOut = async () => {
  try {
    await axios.post("http://localhost:8000/user/logout");
    localStorage.removeItem("name");
    localStorage.removeItem("password");
    window.location.reload();  // Перезагружаем страницу после выхода
  } catch (error) {
    console.error("Ошибка при выходе из аккаунта:", error);
  }
};
