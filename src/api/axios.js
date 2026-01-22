import axios from "axios";
import {jwtDecode} from "jwt-decode";
import toast from "react-hot-toast";

const farmUrl = "https://z2ly6wfubzol2v26p3gfnhkrqe0pbrfh.lambda-url.ap-south-1.on.aws/api";
const overviewUrl = "https://br6ncx37ysxwvydegfm4m4uvxi0troyu.lambda-url.ap-south-1.on.aws/api";
const employUrl = "https://4xm2cqivprkgbgllnflxr7vgsa0rrnbj.lambda-url.ap-south-1.on.aws/api";

export const api = axios.create({
  baseURL: farmUrl,
  headers: { "Content-Type": "application/json" },
});

export const overviewApi = axios.create({
  baseURL: overviewUrl,
  headers: { "Content-Type": "application/json" },
});

export const employeApi = axios.create({
  baseURL: employUrl,
  headers: { "Content-Type": "application/json" },
});

export const userCropazeApi = axios.create({
  baseURL: "https://user.cropaze.com/api",
  headers: { "Content-Type": "application/json" },
});


export const agricoreCropazeApi = axios.create({
  baseURL: "https://agricore.cropaze.com/api",
  headers: { "Content-Type": "application/json" },
});

export const wfmCropazeApi = axios.create({
  baseURL: "https://wfm.cropaze.com/api",
  headers: { "Content-Type": "application/json" },
});



// Common logout function
const logoutUser = (message = "Session expired. Please login again.") => {
  toast?.error(message) || alert(message);
  localStorage.clear();
  setTimeout(() => window.location.assign("/"), 1500);
};

// Attach interceptors to any Axios instance
const attachInterceptors = (axiosInstance) => {
  axiosInstance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const decoded = jwtDecode(token);
          const currentTime = Date.now() / 1000; // in seconds
          const expTime = new Date(decoded.exp * 1000).toLocaleString();
          const remaining = Math.floor(decoded.exp - currentTime);


          if (decoded.exp < currentTime) {
            logoutUser("Token expired. Please login again.");
            return Promise.reject(new Error("Token expired"));
          }

          config.headers.Authorization = `Bearer ${token}`;
        } catch (err) {
          console.error("Invalid token:", err);
          logoutUser("Invalid token. Please login again.");
          return Promise.reject(err);
        }
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  axiosInstance.interceptors.response.use(
    (res) => res,
    (error) => {
      if (error.response?.status === 401) {
        const message = error.response.data?.detail || "";
        if (
          message.includes("token_not_valid") ||
          message.includes("Token is expired") ||
          message.includes("Invalid token")
        ) {
          logoutUser("Your session has expired. Please login again.");
        }
      }
      return Promise.reject(error);
    }
  );
};
// Attach interceptors
attachInterceptors(api);
attachInterceptors(overviewApi);
attachInterceptors(employeApi)
attachInterceptors(userCropazeApi);
attachInterceptors(agricoreCropazeApi);
attachInterceptors(wfmCropazeApi);

