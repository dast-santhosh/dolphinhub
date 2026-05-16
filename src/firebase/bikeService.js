import { collection, doc, getDoc, getDocs, onSnapshot, query, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from './firebase';

export const subscribeToBikes = (callback) => {
  const q = query(collection(db, 'bikes'));
  return onSnapshot(q, (snapshot) => {
    const bikes = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(bikes);
  }, (error) => {
    console.error("Error subscribing to bikes:", error);
    callback([]);
  });
};

export const getBikeById = async (bikeId) => {
  try {
    const docRef = doc(db, 'bikes', bikeId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching bike:", error);
    return null;
  }
};

export const addBike = async (bikeData) => {
  try {
    const docRef = await addDoc(collection(db, 'bikes'), bikeData);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Error adding bike:", error);
    return { success: false, error: error.message };
  }
};

export const updateBike = async (bikeId, updates) => {
  try {
    const docRef = doc(db, 'bikes', bikeId);
    await updateDoc(docRef, updates);
    return { success: true };
  } catch (error) {
    console.error("Error updating bike:", error);
    return { success: false, error: error.message };
  }
};

export const deleteBike = async (bikeId) => {
  try {
    await deleteDoc(doc(db, 'bikes', bikeId));
    return { success: true };
  } catch (error) {
    console.error("Error deleting bike:", error);
    return { success: false, error: error.message };
  }
};
