
const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

/**
 * MAROMA PERFUME IMPORT SCRIPT
 * 
 * This script imports the full Maroma perfume range across all 4 categories:
 * Aromatherapy, Eau de Toilette, Perfume Oil & Roll On, and Solid Perfume.
 */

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
    console.error(`Error: ${filePath} not found.`);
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

  console.log(`Starting sync of ${perfumes.length} products into 'perfumes' collection...`);

  const perfumesRef = db.collection('perfumes');
  const batch = db.batch();

  perfumes.forEach((perfume) => {
    const docId = perfume.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-') 
      .replace(/^-+|-+$/g, '');   
    
    const docRef = perfumesRef.doc(docId);

    const data = {
      id: docId,
      name: perfume.name || "Unnamed Scent",
      maromaUrl: perfume.url || "",
      mainImageUrl: perfume.image || "",
      description: perfume.description || "",
      category: perfume.category || "Perfume Oil & Roll On",
      freshness: Number(perfume.freshness) || 50,
      warmth: Number(perfume.warmth) || 50,
      sweetness: Number(perfume.sweetness) || 50,
      earthiness: Number(perfume.earthiness) || 50,
      ingredients: Array.isArray(perfume.ingredients) ? perfume.ingredients : [],
      profile_1: perfume.profile_1 || "",
      profile_2: perfume.profile_2 || "",
      profile_3: perfume.profile_3 || "",
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    };

    batch.set(docRef, data, { merge: true });
  });

  try {
    await batch.commit();
    console.log("Success: Full Maroma catalog successfully synchronized.");
  } catch (error) {
    console.error("Error committing batch:", error.message);
  }
}

importPerfumes().catch((err) => {
  console.error("Fatal error during import:", err);
});
