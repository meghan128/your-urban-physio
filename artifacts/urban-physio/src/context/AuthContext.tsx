import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface ProfessionalProfile {
  name: string;
  email: string;
  phone: string;
  aadhaar: string;
  pan: string;
  degreeCertificate: string;
  licenses: string;
  registeredAt: string;
}

interface AuthContextType {
  profile: ProfessionalProfile | null;
  isLoggedIn: boolean;
  register: (data: ProfessionalProfile) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "yup_professional_profile";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfessionalProfile | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? (JSON.parse(stored) as ProfessionalProfile) : null;
    } catch {
      return null;
    }
  });

  const register = (data: ProfessionalProfile) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setProfile(data);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ profile, isLoggedIn: !!profile, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
