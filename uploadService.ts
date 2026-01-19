
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { PrintOrder, PriceBreakdown, AppMode, UploadedFile } from "./types";
import { initializeApp } from "firebase/app";
import { getStorage, ref, uploadString, getDownloadURL } from "firebase/storage";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";

// --- 1. CONFIGURATION ---
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDnLA-6zoVPCwzAyUsJXfzWN1HgFhki3gw",
  authDomain: "intintint-61508.firebaseapp.com",
  projectId: "intintint-61508",
  storageBucket: "intintint-61508.firebasestorage.app",
  messagingSenderId: "633664829631",
  appId: "1:633664829631:web:cc6d19c83c21620c752e0a",
  measurementId: "G-MRJ9DFF363"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);
const db = getFirestore(app); // <--- Initialize the Database

/**
 * Helper: Uploads a single file to Firebase Storage
 */
const uploadToFirebase = async (file: UploadedFile, folder: string): Promise<string> => {
  try {
    const storageRef = ref(storage, `${folder}/${Date.now()}_${file.name}`);
    const snapshot = await uploadString(storageRef, file.base64, 'data_url');
    return await getDownloadURL(snapshot.ref);
  } catch (error) {
    console.error(`Failed to upload ${file.name}:`, error);
    throw new Error(`Failed to upload ${file.name}`);
  }
};

export const submitOrderToWebhook = async (
  order: PrintOrder, 
  breakdown: PriceBreakdown,
  onProgress: (msg: string, percent: number) => void
) => {
  onProgress("Initializing Secure Upload...", 10);

  try {
    // --- 2. PREPARE FILES ---
    let filesToUpload: UploadedFile[] = [];
    
    if (order.mode === AppMode.STANDARD) {
      filesToUpload = order.contentFiles;
    } else if (order.mode === AppMode.STUDENT) {
      filesToUpload = order.studentOrganizeByUs 
        ? order.bulkFiles 
        : order.weeks.flatMap(w => w.files);
    }

    // --- 3. UPLOAD FILES TO STORAGE ---
    onProgress(`Uploading ${filesToUpload.length} files...`, 20);
    
    const fileLinks = await Promise.all(
      filesToUpload.map(async (f, index) => {
        const url = await uploadToFirebase(f, 'content');
        onProgress(`Uploaded ${index + 1}/${filesToUpload.length}`, 20 + ((index / filesToUpload.length) * 40));
        return { name: f.name, url: url, pages: f.pages };
      })
    );

    let instructionLink = "";
    if (order.instructionsFile) {
      onProgress("Uploading Instructions...", 70);
      instructionLink = await uploadToFirebase(order.instructionsFile, 'instructions');
    }

    let syllabusLink = "";
    if (order.syllabusFile) {
      onProgress("Uploading Syllabus...", 75);
      syllabusLink = await uploadToFirebase(order.syllabusFile, 'syllabus');
    }

    // --- 4. SAVE ORDER TO DATABASE (No Webhook!) ---
    onProgress("Saving Order Details...", 90);

    const orderData = {
      order_id: order.id,
      created_at: serverTimestamp(), // Automatically sets the time
      status: "new",
      total_price: breakdown.total.toFixed(2),
      page_count: breakdown.pageCount,
      binding_type: order.binding,
      is_student_mode: order.mode === AppMode.STUDENT,
      files: fileLinks,
      instructions_url: instructionLink || null,
      syllabus_url: syllabusLink || null,
      customer_info: "Guest User" // You can add name inputs to your form later
    };

    // Save to the "orders" collection in Firestore
    await addDoc(collection(db, "orders"), orderData);

    onProgress("Order Confirmed!", 100);
    
  } catch (err: any) {
    console.error("Submission Error:", err);
    throw new Error(err.message || "Upload failed. Please check your internet connection.");
  }
};