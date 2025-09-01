const admin = require("../firebaseAdmin");
const db = admin.firestore();

async function createUserProfile(uid, nombre, edad, especialidad) {
  const userRef = db.collection("users").doc(uid);
  const doc = await userRef.get();

  const data = {
    nombre,
    edad,
    especialidad,
    actualizadoEn: new Date(),  // fecha en formato Date
  };

  if (doc.exists) {
    await userRef.update(data);
    return { uid, ...data };
  }

  const newData = {
    ...data,
    creadoEn: new Date(),  // fecha en formato Date
  };

  await userRef.set(newData);
  return { uid, ...newData };
}

module.exports = { createUserProfile };
