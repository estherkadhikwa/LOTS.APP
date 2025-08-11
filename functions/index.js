const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

exports.ensureTimestamps = functions.firestore
  .document("tasks/{taskId}")
  .onCreate(async (snap, context) => {
    const data = snap.data();
    const updates = {};
    if (!data.createdAt) updates.createdAt = admin.firestore.FieldValue.serverTimestamp();
    if (!data.updatedAt) updates.updatedAt = admin.firestore.FieldValue.serverTimestamp();
    if (Object.keys(updates).length) {
      await snap.ref.update(updates);
    }
    return null;
  });

// Optionally: onUpdate to set updatedAt
exports.updateTimestampOnUpdate = functions.firestore
  .document("tasks/{taskId}")
  .onUpdate(async (change, context) => {
    await change.after.ref.update({ updatedAt: admin.firestore.FieldValue.serverTimestamp() });
    return null;
  });
