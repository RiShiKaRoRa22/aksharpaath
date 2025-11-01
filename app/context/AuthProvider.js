"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { getDocs, collection, query, where } from "firebase/firestore";
import { db } from "../../lib/firebase"; // adjust path if needed

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [student, setStudent] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    const storedStudent = localStorage.getItem("student");

    if (storedRole === "admin") setAdmin({ username: "Admin" });
    if (storedStudent) setStudent(JSON.parse(storedStudent));
  }, []);

  const login = async (studentName, password) => {
    try {
      setLoading(true);

      const q = query(
        collection(db, "Students"),
        where("StudentName", "==", studentName),
        where("Password", "==", password)
      );

      const snapshot = await getDocs(q);
      setLoading(false);

      if (snapshot.empty) {
        return { success: false, error: "Invalid student credentials" };
      } else {
        const studentData = snapshot.docs[0].data();
        setStudent(studentData);
        localStorage.setItem("student", JSON.stringify(studentData));
        localStorage.setItem("role", "student");
        document.cookie = "role=student; path=/";
        return { success: true };
      }
    } catch (error) {
      console.error("Firestore error:", error);
      setLoading(false);
      return { success: false, error: "Error connecting to database" };
    }
  };

  const adminLogin = async (username, password) => {
    const adminName = process.env.NEXT_PUBLIC_ADMIN_NAME;
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

    if (username === adminName && password === adminPassword) {
      setAdmin({ username });
      localStorage.setItem("role", "admin");
      document.cookie = "role=admin; path=/";
      return { success: true };
    } else {
      return { success: false, error: "Invalid admin credentials" };
    }
  };

  const logout = () => {
    setAdmin(null);
    setStudent(null);
    localStorage.clear();
    document.cookie = "role=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  };

  return (
    <AuthContext.Provider
      value={{ student, admin, login, adminLogin, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
