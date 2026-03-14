
const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

/**
 * MAROMA PERFUME IMPORT SCRIPT
 * 
 * This script imports perfume data from maroma_perfumes.json into Firestore.
 * It uses the perfume name to generate a stable document ID, ensuring that
 * re-running the script updates existing entries instead of creating duplicates.
 */

// Initialize Firebase Admin
// Note: Ensure GOOGLE_APPLICATION_CREDENTIALS environment variable is set
// pointing to your service account key file.
try {
  admin.initializeApp({
    credential: admin.credential.applicationDefault()
  });
} catch (error) {
  console.error("Initialization failed. Make sure GOOGLE_APPLICATION_CREDENTIALS is set.");
  process.exit(1);
}

const db = admin.firestore();

async function importPerfumes() {
  const filePath = path.join(__dirname, 'maroma_perfumes.json');
  
  if (!fs.existsSync(filePath)) {
    console.error(`Error: ${filePath} not found. Please ensure the file exists in the root directory.`);
    return;
  }

  const rawData = fs.readFileSync(filePath, 'utf8');
  let perfumes;
  
  try {
    perfumes = JSON.parse(rawData);
  } catch (error) {
    console.error("Error parsing JSON file:", error.message);
    return;
  }

  if (!Array.isArray(perfumes)) {
    console.error("Error: JSON content must be an array of perfume objects.");
    return;
  }

  console.log(`Starting import of ${perfumes.length} fragrances into the 'perfumes' collection...`);

  const perfumesRef = db.collection('perfumes');
  const batch = db.batch();

  perfumes.forEach((perfume) => {
    // Generate a stable ID based on the name to avoid duplicates
    // Requirement: "Update existing documents instead of duplicating them"
    const docId = perfume.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-') // Slugify
      .replace(/^-+|-+$/g, '');   // Trim hyphens
    
    const docRef = perfumesRef.doc(docId);

    // Map the fields as requested
    const data = {
      id: docId,
      name: perfume.name || "Unnamed Scent",
      maromaUrl: perfume.url || "",
      mainImageUrl: perfume.image || "",
      description: perfume.description || "",
      freshness: Number(perfume.freshness) || 50,
      warmth: Number(perfume.warmth) || 50,
      sweetness: Number(perfume.sweetness) || 50,
      earthiness: Number(perfume.earthiness) || 50,
      ingredients: Array.isArray(perfume.ingredients) ? perfume.ingredients : (perfume.ingredients ? perfume.ingredients.split('|') : []),
      profile_1: perfume.profile_1 || "",
      profile_2: perfume.profile_2 || "",
      profile_3: perfume.profile_3 || "",
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };

    batch.set(docRef, data, { merge: true });
  });

  try {
    await batch.commit();
    console.log("Success: All perfumes have been successfully synchronized with Firestore.");
  } catch (error) {
    console.error("Error committing batch to Firestore:", error.message);
  }
}

importPerfumes().catch((err) => {
  console.error("Fatal error during import:", err);
});
