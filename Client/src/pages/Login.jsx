import { useState } from "react";
import api from "../services/api";
import useAuth from "../context/useAuth";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ emailOrUsername: "", password: "" });
  const { fetchUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const loginData = {
        password: form.password,
      };

      // Detect if input is email or username
      if (form.emailOrUsername.includes("@")) {
        loginData.email = form.emailOrUsername;
      } else {
        loginData.username = form.emailOrUsername;
      }

      await api.post("/auth/login", loginData);
      await fetchUser();
      toast.success("Login successful");
      navigate("/profile");
    } catch (err) {
      console.error("Login error:", err?.response || err);
      toast.error(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 space-y-4">
      <input
        type="text"
        placeholder="Email or Username"
        value={form.emailOrUsername}
        onChange={(e) => setForm({ ...form, emailOrUsername: e.target.value })}
        className="w-full p-2 border"
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        className="w-full p-2 border"
      />
      <button className="bg-blue-500 text-white w-full py-2">Login</button>
    </form>
  );
};

export default Login;
