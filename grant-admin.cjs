
const admin = require("firebase-admin");

// Load your downloaded Firebase service account key
const serviceAccount = require("./serviceAccountKey.json");

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

async function grantAdmin() {
  try {
    const email = "versaexam@gmail.com";

    // Find the Firebase user
    const user = await admin.auth().getUserByEmail(email);

    // Grant administrator permission
    await admin.auth().setCustomUserClaims(user.uid, {
      admin: true,
    });

    console.log("Administrator permission granted!");
    console.log("Email:", user.email);
    console.log("UID:", user.uid);

  } catch (error) {
    console.error("Error:", error.message);
  }
}

grantAdmin();
