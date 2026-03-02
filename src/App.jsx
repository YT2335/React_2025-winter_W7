import { RouterProvider } from "react-router-dom";
import { routes } from "./router";
import { useEffect } from "react";
import axios from "axios";
import MessageToast from "./components/MessageToast";

function App() {
  useEffect(() => {
    const token = document.cookie
      .split("; ")
      .find((row) => row.startsWith("crystalToken="))
      ?.split("=")[1];

    if (token) {
      axios.defaults.headers.common.Authorization = token;
    }
  }, []);

  const router = routes();
  return (
    <>
      <MessageToast />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
