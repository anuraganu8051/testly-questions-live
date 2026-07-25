const admin = require("firebase-admin");
const serviceAccount = require("./service-account.json");
const examData = require("./data.json");

// 1. Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function uploadToFirestore() {
  try {
    console.log("🚀 Starting upload process...");

    // We assume your JSON is an array (based on your previous message)
    // If it's a single object, change this to: const exam = examData;
    const exam = examData[0];

    const examId = exam.exam_info.exam_id;
    const examInfo = exam.exam_info;
    const questions = exam.sections;

    // 2. Upload Exam Metadata (The Parent Document)
    console.log(`Setting up exam: ${examInfo.exam_name}...`);
    const examRef = db.collection("pyq_questions_v1").doc(examId);
    // const examRef = db.collection("pyq_questions_rrb_ntpc_undergraduate_v1").doc(examId);
    // const examRef = db.collection("pyq_questions_rrb_ntpc_graduate_v1").doc(examId);

    await examRef.set(examInfo);

    // 3. Upload Questions (The Sub-collection)
    console.log(`Preparing to upload ${questions.length} questions...`);

    // Firestore batches allow up to 500 operations at once
    const batch = db.batch();

    questions.forEach((question) => {
      // Use the ID from your JSON or generate a document ID
      const qId = question.id || `q_${question.q_number}`;
      const qRef = examRef.collection("questions").doc(qId);

      batch.set(qRef, {
        ...question,
        updated_at: admin.firestore.FieldValue.serverTimestamp(),
      });
    });

    await batch.commit();

    console.log("✅ SUCCESS!");
    console.log(`Exam Metadata uploaded to: /exams/${examId}`);
    console.log(`Questions uploaded to: /exams/${examId}/questions/`);
  } catch (error) {
    console.error("❌ ERROR uploading data:", error);
  } finally {
    process.exit();
  }
}

uploadToFirestore();
