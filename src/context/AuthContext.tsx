import { User, onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import React, { ReactNode, createContext, useContext, useEffect, useState } from "react";
import { FIREBASE_AUTH, FIRESTORE_DB } from "../config/firebase";
import { UserProfile } from "../types";

interface AuthContextType {
  user:        User | null;
  profile:     UserProfile | null;
  loading:     boolean;
  logout:      () => Promise<void>;
  saveProfile: (data: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user,    setUser]    = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(FIREBASE_AUTH, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const snap = await getDoc(doc(FIRESTORE_DB, "users", firebaseUser.uid));
        if (snap.exists()) setProfile(snap.data() as UserProfile);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const logout = () => signOut(FIREBASE_AUTH);

  const saveProfile = async (data: Partial<UserProfile>) => {
    console.log("1. saveProfile called");
    console.log("2. user:", user?.uid);

    if (!user) {
        console.warn("saveProfile called but user is null");
        return;
    }
    console.log("4. About to write to Firestore...");
    try {
        const docRef = doc(FIRESTORE_DB, "users", user.uid);
      console.log("5. docRef created:", docRef.path);

      await setDoc(docRef, data, { merge: true });
      console.log("6. ✅ Firestore write SUCCESS");
    }catch (err){
        console.error("saveProfile error:", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, logout, saveProfile }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}