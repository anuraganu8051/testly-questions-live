const admin = require("firebase-admin");
const serviceAccount = require("./service-account.json");
const examData = require("./restructured_data.json"); // Use the NEW file

// 1. Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});
const db = admin.firestore();

async function uploadToFirestore() {
  try {
    console.log("🚀 Starting upload process...");

    const exam = examData[0];
    const examId = exam.exam_info.exam_id;
    const examInfo = exam.exam_info;

    // Now pulling from the renamed 'questions' array
    const questions = exam.questions;
    const solutions = exam.solutions;

    // 2. Upload Exam Metadata (The Parent Document)
    console.log(`Setting up exam: ${examInfo.exam_name}...`);
    const examRef = db.collection("pyq_questions_rrb_alp_v1").doc(examId);
    await examRef.set(examInfo);

    // Firestore batches allow up to 500 operations at once
    const batch = db.batch();

    // 3. Upload Questions (Sub-collection)
    console.log(`Preparing to upload ${questions.length} questions...`);
    questions.forEach((question) => {
      const qId = question.id || `q_${question.q_number}`;
      const qRef = examRef.collection("questions").doc(qId);

      batch.set(qRef, {
        ...question,
        updated_at: admin.firestore.FieldValue.serverTimestamp(),
      });
    });

    // 4. Upload Solutions (Separate Sub-collection)
    console.log(`Preparing to upload ${solutions.length} solutions...`);
    solutions.forEach((sol) => {
      // Use the exact same ID so you can easily query Question -> Solution
      const sRef = examRef.collection("solutions").doc(sol.id);

      batch.set(sRef, {
        ...sol,
        updated_at: admin.firestore.FieldValue.serverTimestamp(),
      });
    });

    // Commit all batched writes
    await batch.commit();

    console.log("✅ SUCCESS!");
    console.log(
      `Exam Metadata uploaded to: /pyq_questions_rrb_alp_v1/${examId}`,
    );
    console.log(
      `Questions uploaded to: /pyq_questions_rrb_alp_v1/${examId}/questions/`,
    );
    console.log(
      `Solutions uploaded to: /pyq_questions_rrb_alp_v1/${examId}/solutions/`,
    );
  } catch (error) {
    console.error("❌ ERROR uploading data:", error);
  } finally {
    process.exit();
  }
}

uploadToFirestore();
