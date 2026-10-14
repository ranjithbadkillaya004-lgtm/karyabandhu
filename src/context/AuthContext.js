import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEFAULT_WORKER = {
  id: "worker_1",
  name: "Ramesh B",
  phone: "9535062385",
  email: "ramesh@gmail.com",
  role: "worker",
  skill: "Electrician",
  experience: "5 Years",
  location: "HSR Layout, Bangalore",
  rating: "4.8"
};

const DEFAULT_EMPLOYER = {
  id: "employer_1",
  name: "Ravi Kumar",
  phone: "9876543210",
  email: "ravi@gmail.com",
  role: "employer",
  company: "Ravi Constructions",
  location: "HSR Layout, Bangalore",
  rating: "4.6"
};

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("loginToken") === "true";
  });

  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem("userRole") || "";
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem("currentUser");
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse stored currentUser", e);
    }
    const role = localStorage.getItem("userRole");
    if (role === "worker") return DEFAULT_WORKER;
    if (role === "employer") return DEFAULT_EMPLOYER;
    return null;
  });

  // Keep state synced with localStorage
  useEffect(() => {
    if (isLoggedIn && !currentUser) {
      const defaultUser = userRole === "worker" ? DEFAULT_WORKER : DEFAULT_EMPLOYER;
      setCurrentUser(defaultUser);
      localStorage.setItem("currentUser", JSON.stringify(defaultUser));
    }
  }, [isLoggedIn, userRole, currentUser]);

  const login = (phoneNumber, selectedRole = "worker") => {
    // Check if user is registered in registeredUsers
    let existingUsers = [];
    try {
      existingUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    } catch (e) {
      existingUsers = [];
    }

    const matchedUser = existingUsers.find(u => u.phone === phoneNumber);

    let userToSet;
    let roleToSet;

    if (matchedUser) {
      userToSet = matchedUser;
      roleToSet = matchedUser.role || selectedRole;
    } else {
      roleToSet = selectedRole;
      userToSet = roleToSet === "worker" 
        ? { ...DEFAULT_WORKER, phone: phoneNumber }
        : { ...DEFAULT_EMPLOYER, phone: phoneNumber };
    }

    localStorage.setItem("loginToken", "true");
    localStorage.setItem("userRole", roleToSet);
    localStorage.setItem("currentUser", JSON.stringify(userToSet));

    setIsLoggedIn(true);
    setUserRole(roleToSet);
    setCurrentUser(userToSet);

    return roleToSet;
  };

  const signup = (userData) => {
    let existingUsers = [];
    try {
      existingUsers = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    } catch (e) {
      existingUsers = [];
    }

    const newUser = {
      id: Date.now().toString(),
      name: userData.name || "New User",
      phone: userData.phone || "",
      email: userData.email || "",
      role: userData.role || "worker",
      skill: userData.skill || (userData.role === "worker" ? "General Work" : ""),
      experience: userData.experience || "1 Year",
      location: userData.location || "Bangalore",
      rating: "5.0"
    };

    existingUsers.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));

    localStorage.setItem("loginToken", "true");
    localStorage.setItem("userRole", newUser.role);
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    setIsLoggedIn(true);
    setUserRole(newUser.role);
    setCurrentUser(newUser);

    return newUser.role;
  };

  const logout = () => {
    localStorage.removeItem("loginToken");
    localStorage.removeItem("userRole");
    localStorage.removeItem("currentUser");

    setIsLoggedIn(false);
    setUserRole("");
    setCurrentUser(null);
  };

  const updateProfile = (updatedFields) => {
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    // Also update in registeredUsers if present
    try {
      const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
      const updatedList = users.map(u => u.phone === updatedUser.phone ? { ...u, ...updatedFields } : u);
      localStorage.setItem("registeredUsers", JSON.stringify(updatedList));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AuthContext.Provider value={{
      isLoggedIn,
      userRole,
      currentUser,
      login,
      signup,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
