import { collection, deleteDoc, doc, getDocs, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import { FIRESTORE_DB } from "../config/firebase";
import { useAuth } from "../context/AuthContext";
import { CalculationRecord } from "../types";

export default function useHistory() {
  const { user }                        = useAuth();
  const [records, setRecords]           = useState<CalculationRecord[]>([]);
  const [loading, setLoading]           = useState<boolean>(true);

  useEffect(() => { fetchHistory(); }, []);

  const fetchHistory = async () => {
    if (!user) return;
    setLoading(true);
    const q = query(
      collection(FIRESTORE_DB, "users", user.uid, "calculations"),
      orderBy("createdAt", "desc")
    );
    const snap = await getDocs(q);
    setRecords(snap.docs.map((d) => ({ id: d.id, ...d.data() } as CalculationRecord)));
    setLoading(false);
  };

  const deleteRecord = async (id: string) => {
    if (!user) return;
    await deleteDoc(doc(FIRESTORE_DB, "users", user.uid, "calculations", id));
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  return { records, loading, deleteRecord, refresh: fetchHistory };
}