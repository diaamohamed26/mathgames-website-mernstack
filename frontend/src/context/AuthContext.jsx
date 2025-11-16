import React, { createContext, useState, useEffect, useContext } from "react";
import API from "../utils/api";

// ---------------- Create Context ----------------
export const AuthContext = createContext();

// ---------------- Provider ----------------
export const AuthProvider = ({ children }) => {
  // Initialize token from localStorage or sessionStorage
  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || sessionStorage.getItem("token") || null;
  });

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  // ---------------- Fetch user profile ----------------
  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await API.get("/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (data && data.role) {
          setUser(data);
          setIsAdmin(data.role === "admin");
        } else {
          logout(); // invalid user data
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        logout();
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  // ---------------- Login ----------------
  const login = (userData, authToken, remember = true) => {
    if (!userData || !authToken) return;

    setUser(userData);
    setToken(authToken);
    setIsAdmin(userData.role === "admin");

    if (remember) {
      localStorage.setItem("token", authToken);
      sessionStorage.removeItem("token");
    } else {
      sessionStorage.setItem("token", authToken);
      localStorage.removeItem("token");
    }

    console.log("User logged in:", userData);
  };

  // ---------------- Logout ----------------
  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAdmin(false);
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    console.log("User logged out");
  };

  // ---------------- Update Profile ----------------
  const updateProfile = async (userData) => {
    if (!token) throw new Error("No token");

    try {
      const { data } = await API.put("/users/profile", userData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data?.user) {
        setUser(data.user);
        setIsAdmin(data.user.role === "admin");
        console.log("Profile updated:", data.user);
        return data.user;
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      console.error("Update profile error:", err);
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        loading,
        updateProfile,
        setUser,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ---------------- Custom Hook ----------------
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
