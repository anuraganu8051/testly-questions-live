// const SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec"; // Put your URL here

const fs = require("fs");

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec";

const myQuestions = [
  {
    q_number: 1,
    q_order: 1,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q1",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which of the following steps allows you to create a new folder on the desktop in Windows?",
    options: [
      "Go to Task Manager",
      "Open Notepad",
      "Press Ctrl + Alt + Del",
      "Right-click → New → Folder",
    ],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["Computer Awareness", "Basics"],
    solution:
      "Creating a new folder is a fundamental operation in the Windows operating system. To do this, you simply right-click on any empty area of the desktop, hover over the 'New' option in the context menu, and select 'Folder'. This creates a new directory ready to be named and used!",
  },
  {
    q_number: 2,
    q_order: 2,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q2",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "During the colonial period, the manufacturing sector accounted for only ______.",
    options: ["5%", "1%", "10%", "16%"],
    correct_answer: "C",
    difficulty: "hard",
    tags: ["Indian Economy", "History"],
    solution:
      "Let's dive into economic history. During the British colonial period, India's economy was primarily agrarian and deliberately kept de-industrialized to serve as a raw material supplier for Britain. Consequently, the manufacturing sector was severely underdeveloped and accounted for a mere 10% of the national income.",
  },
  {
    q_number: 3,
    q_order: 3,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q3",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which schedule of the Citizenship Act, 1955, contains the qualifications for naturalisation?",
    options: [
      "Third Schedule",
      "First Schedule",
      "Second Schedule",
      "Tenth Schedule",
    ],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["Indian Polity", "Citizenship"],
    solution:
      "In the study of Indian Polity, it's crucial to know the schedules of important acts. The qualifications for acquiring Indian citizenship by naturalisation (such as residing in India for a specified period and having good character) are detailed specifically in the Third Schedule of the Citizenship Act, 1955.",
  },
  {
    q_number: 4,
    q_order: 4,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q4",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "When was 'Operation Shield' conducted across India’s border states and union territories?",
    options: ["29 May 2025", "31 May 2025", "3 June 2025", "7 May 2025"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Current Affairs", "National Security"],
    solution:
      "For current affairs related to national security, you should note that 'Operation Shield' was a major security initiative conducted across India's border states and union territories on 31 May 2025 to curb cross-border crimes and smuggling.",
  },
  {
    q_number: 5,
    q_order: 5,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q5",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Where will the 18th edition of Pravasi Bharatiya Divas (PBD) be held in 2025?",
    options: ["Bhubaneswar", "Mumbai", "New Delhi", "Chennai"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["Current Affairs", "Important Events"],
    solution:
      "Pravasi Bharatiya Divas is celebrated to mark the contribution of the overseas Indian community. The 18th edition of this significant event in 2025 was slated to be hosted in Bhubaneswar, Odisha.",
  },
  {
    q_number: 6,
    q_order: 6,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q6",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "According to the principle of collective responsibility in India’s parliamentary system, a successful no-confidence motion against a single Union Minister requires which action?",
    options: [
      "The Lok Sabha is immediately dissolved.",
      "The entire Council of Ministers must resign.",
      "Only the targeted minister must resign.",
      "The President dismisses only the targeted minister.",
    ],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Indian Polity", "Parliament"],
    solution:
      "This is a core concept of our parliamentary democracy! Article 75(3) of the Constitution states that the Council of Ministers is collectively responsible to the Lok Sabha. Therefore, if a no-confidence motion is passed even against a single Union Minister, it represents a loss of confidence in the entire government, and the entire Council of Ministers must resign.",
  },
  {
    q_number: 7,
    q_order: 7,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q7",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "What is the name of ISRO's mission launched in January 2024 to study the polarisation of cosmic X-rays?",
    options: ["XPoSat", "Aditya-L1", "RISAT-1", "AstroSat"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["Science and Technology", "Space Exploration"],
    solution:
      "ISRO launched the XPoSat (X-ray Polarimeter Satellite) mission in January 2024. As the name suggests, it is India's first dedicated polarimetry mission designed to study the various dynamics of bright astronomical X-ray sources in extreme conditions.",
  },
  {
    q_number: 8,
    q_order: 8,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q8",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "In a chemical reaction, the substances that are initially present before the reaction starts are called _____.",
    options: ["reactants", "products", "intermediates", "catalysts"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["Chemistry", "Basic Concepts"],
    solution:
      "Think of a chemical reaction like baking a cake. The ingredients you start with are called 'reactants'. During the reaction, these reactants undergo chemical changes to form the final outcome, which we call 'products'.",
  },
  {
    q_number: 9,
    q_order: 9,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q9",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which of the following best describes the role of the Control Unit within the Central Processing Unit?",
    options: [
      "It displays the processed output to the user.",
      "It performs all mathematical and logical calculations.",
      "It directs and coordinates the activities of all components of the computer.",
      "It stores data and instructions temporarily during processing.",
    ],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["Computer Awareness", "Hardware"],
    solution:
      "The Control Unit (CU) is like the traffic police officer of the CPU. It doesn't actually process the data itself; rather, it directs the flow of data and coordinates the activities of all other components (like the ALU and memory) to execute instructions.",
  },
  {
    q_number: 10,
    q_order: 10,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q10",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which of the following organisations was one of the co-organisers of the 14th Asian Fisheries and Aquaculture Forum (14AFAF) held from 12 to 15 February 2025 at Pusa Campus, New Delhi?",
    options: [
      "United Nations Environment Programme (UNEP)",
      "Food and Agriculture Organization (FAO)",
      "Asian Fisheries Society Indian Branch (AFSIB)",
      "World Health Organization (WHO)",
    ],
    correct_answer: "C",
    difficulty: "hard",
    tags: ["Current Affairs", "Agriculture and Forums"],
    solution:
      "The 14th Asian Fisheries and Aquaculture Forum (14AFAF) held in New Delhi was a significant event for marine scientists. It was co-organized by the Asian Fisheries Society Indian Branch (AFSIB), highlighting India's growing role in global aquaculture discourse.",
  },
  {
    q_number: 11,
    q_order: 11,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q11",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      'Which of the following substances constitutes the primary material of the "Mother Goddess" sculpture originating from the Indus Valley Civilisation?',
    options: ["Bronze", "Limestone", "Terracotta", "Steatite"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Ancient History", "Indus Valley Civilization"],
    solution:
      "In Ancient Indian history, the Indus Valley Civilization is famous for its distinct artifacts. The iconic 'Mother Goddess' figurines, which suggest the worship of a fertility deity, were primarily crafted out of baked earth, known as terracotta.",
  },
  {
    q_number: 12,
    q_order: 12,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q12",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "The Khelo India Youth Games 2025 was organised from which date to which date at different locations in Bihar?",
    options: [
      "1 to 10 May 2025",
      "4 to 18 May 2025",
      "8 to 20 May 2025",
      "4 to 15 May 2025",
    ],
    correct_answer: "D",
    difficulty: "hard",
    tags: ["Current Affairs", "Sports"],
    solution:
      "Tracking sports events is crucial for competitive exams. The Khelo India Youth Games 2025 were officially hosted across various locations in Bihar from the 4th to the 15th of May 2025.",
  },
  {
    q_number: 13,
    q_order: 13,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q13",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "If an RTI applicant is aggrieved by the Public Information Officer’s decision (or lack of response), within how many days must the first appeal be filed under Section 19 of the RTI Act?",
    options: ["15 days", "90 days", "30 days", "60 days"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Indian Polity", "RTI Act"],
    solution:
      "Under Section 19 of the Right to Information (RTI) Act, if a citizen does not receive a decision within the specified time or is aggrieved by the decision of the Public Information Officer, they have a strict window of 30 days to file their first appeal to the appellate authority.",
  },
  {
    q_number: 14,
    q_order: 14,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q14",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "The Department of Financial Services (DFS) notified amalgamation of 26 Regional Rural Banks (RRBs) on the principles of ‘One State One RRB’ in which phase of amalgamation of RRBs in 2025?",
    options: ["Fifth", "Second", "Third", "Fourth"],
    correct_answer: "D",
    difficulty: "hard",
    tags: ["Indian Economy", "Banking Reforms"],
    solution:
      "To improve operational efficiency, the Department of Financial Services has been consolidating Regional Rural Banks (RRBs). The 2025 consolidation striving for 'One State One RRB' marked the fourth major phase of RRB amalgamation in India's banking history.",
  },
  {
    q_number: 15,
    q_order: 15,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q15",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which system of land tenure prevalent before independence led to exploitation of farmers?",
    options: [
      "Mahalwari system",
      "Zamindari system",
      "Cooperative farming",
      "Ryotwari system",
    ],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Modern History", "Land Revenue Systems"],
    solution:
      "The Zamindari system, introduced by Lord Cornwallis in 1793, made Zamindars the owners of the land. They were required to pay a fixed revenue to the British, which led them to extract exorbitant rents from the peasant cultivators, resulting in severe exploitation.",
  },
  {
    q_number: 16,
    q_order: 16,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q16",
    question_type: "mcq",
    subject_id: "general_awareness",
    question: "During Shahjahan’s rule, how many m",
    options: ["445", "545", "245", "345"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["Medieval History", "Mughal Empire"],
    solution:
      "During Shahjahan's reign, the Mansabdari system became highly top-heavy. Historical records indicate that a very small elite group of just 445 higher-ranking mansabdars (out of a total 8000) consumed an astonishing 61.5% of the empire's total estimated revenue!",
  },
  {
    q_number: 17,
    q_order: 17,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q17",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Recipient of Padma Shri in 2025, Shri Onkar Singh Pahwa, is related to which cycle company of India?",
    options: ["Avon Cycles", "Hero Cycles", "Atlas Cycles", "Tata Stryder"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["Current Affairs", "Awards and Honours"],
    solution:
      "Shri Onkar Singh Pahwa, who was honored with the Padma Shri in 2025 for his contributions to trade and industry, is the prominent figure behind Avon Cycles, one of India's leading bicycle manufacturing companies.",
  },
  {
    q_number: 18,
    q_order: 18,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q18",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which of the following places may receive an amount of rainfall in a single day that is equal to 10 years of rainfall at Jaisalmer?",
    options: ["Tura", "Leh", "AsAnsol", "Siliguri"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["Geography", "Indian Climate"],
    solution:
      "This highlights the extreme climatic diversity of India! Tura, located in the Garo Hills of Meghalaya, experiences immense monsoon downpours. A single day's rainfall there can easily equal the total rainfall accumulated over 10 years in the arid desert city of Jaisalmer, Rajasthan.",
  },
  {
    q_number: 19,
    q_order: 19,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q19",
    question_type: "mcq",
    subject_id: "general_awareness",
    question: "Urban tr",
    options: [
      "Water irrigation pipelines",
      "Public bus systems",
      "Metro rail networks",
      "Flyovers and expressways",
    ],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["Geography", "Infrastructure"],
    solution:
      "Urban transport infrastructure deals with moving people and vehicles (like buses, metros, and flyovers). Water irrigation pipelines, while crucial for civic and agricultural infrastructure, deal with utility water supply, not transport.",
  },
  {
    q_number: 20,
    q_order: 20,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q20",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which statutory body organised a two-day National Conference on ‘Environment – 2025’ at Vigyan Bhawan, New Delhi, in March 2025?",
    options: [
      "Central Ground Water Authority",
      "Central Pollution Control Board",
      "National Biodiversity Authority",
      "National Green Tribunal",
    ],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["Current Affairs", "Environment and Ecology"],
    solution:
      "The 'Environment - 2025' National Conference held at Vigyan Bhawan was a high-level dialogue on environmental protection, organized by the National Green Tribunal (NGT), India's dedicated environmental court.",
  },
  {
    q_number: 21,
    q_order: 21,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q21",
    question_type: "mcq",
    subject_id: "general_awareness",
    question: "Who was the first Finance Minister of Independent India?",
    options: [
      "John Mathai",
      "R K Shanmugham Chetty",
      "Rafi Ahmed Kidwai",
      "Jairamdas Daulatram",
    ],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Indian Polity", "Post-Independence History"],
    solution:
      "R K Shanmukham Chetty was an Indian lawyer, economist, and politician who had the historic honor of serving as independent India's first Finance Minister and presenting its first Union Budget in 1947.",
  },
  {
    q_number: 22,
    q_order: 22,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q22",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which country signed a contract with India in April 2025 to supply 26 Rafale Marine fighter jets?",
    options: ["United Kingdom", "France", "United States", "Russia"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Current Affairs", "Defence and Security"],
    solution:
      "To bolster the Indian Navy's aircraft carrier capabilities, India officially signed a major defense contract with France in April 2025 to procure 26 Dassault Rafale Marine fighter jets.",
  },
  {
    q_number: 23,
    q_order: 23,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q23",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Who obtained the first accurate value of the speed of light using a rotating mirror apparatus in 1862?",
    options: [
      "Albert A Michelson",
      "Charles Wheatstone",
      "Jean Bernard Léon Foucault",
      "Marie Alfred Alen Cornu",
    ],
    correct_answer: "C",
    difficulty: "hard",
    tags: ["Physics", "Scientific Discoveries"],
    solution:
      "In 1862, the brilliant French physicist Jean Bernard Léon Foucault used a rapidly rotating mirror apparatus to measure the speed of light with unprecedented accuracy for his time, arriving at a value very close to the modern accepted speed.",
  },
  {
    q_number: 24,
    q_order: 24,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q24",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "What is the theoretical value of the Stefan-Boltzmann constant (σ) which defines the power emitted per unit area by a black body as a function of its thermodynamic temperature?",
    options: [
      "5.91 × 10⁻7  Wm⁻²K⁻⁴",
      "5.17 × 10⁻9  Wm⁻²K⁻⁴",
      "5.35 × 10⁻10 Wm⁻²K⁻⁴",
      "5.67 × 10⁻⁸ Wm⁻²K⁻⁴",
    ],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["Physics", "Thermodynamics"],
    solution:
      "In thermodynamics, the Stefan-Boltzmann law describes the power radiated from a black body in terms of its temperature. The constant of proportionality, known as the Stefan-Boltzmann constant, is a fundamental physical constant valued at 5.67 x 10^-8 W/(m^2 K^4).",
  },
  {
    q_number: 25,
    q_order: 25,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q25",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which Buddhist scripture explicitly states “All dhammas are without self,” affirming the doctrine of Anatta?",
    options: ["Dhammapada", "Kalpa Sutra", "Bhagavati Sutra", "Uttaradhyayana"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["Ancient History", "Buddhism"],
    solution:
      "The doctrine of 'Anatta' (non-self) is a core tenet of Buddhism. The Dhammapada, one of the most widely read Buddhist scriptures from the Pali Canon, explicitly affirms this by stating 'Sabbe dhamma anatta' (All dhammas are without self).",
  },
  {
    q_number: 26,
    q_order: 26,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q26",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which initiative, launched in 2025, aims to develop quantum-encrypted communication for tamper-proof defence networks in India?",
    options: [
      "SecureNet India",
      "National Cyber Security Mission",
      "National Quantum Mission",
      "Quantum Leap Program",
    ],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Science and Technology", "Defence Initiatives"],
    solution:
      "The National Quantum Mission is a strategic initiative by India to leapfrog in quantum technologies. Developing unbreakable, quantum-encrypted communication for defense networks is one of its highly prioritized goals in 2025.",
  },
  {
    q_number: 27,
    q_order: 27,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q27",
    question_type: "mcq",
    subject_id: "general_awareness",
    question: "How does deforestation lead to desertification?",
    options: [
      "It increases humus in the soil.",
      "It removes the top fertile soil layer, exposing hard, rocky layers.",
      "It increases rainfall in dry regions.",
      "It reduces soil erosion.",
    ],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Environment and Ecology", "Geography"],
    solution:
      "Think about the role of trees: their roots hold the soil together. When deforestation occurs, wind and water easily erode the nutrient-rich topsoil. This erosion exposes the hard, infertile, rocky layers underneath, gradually turning productive land into a desert.",
  },
  {
    q_number: 28,
    q_order: 28,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q28",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "What is the most direct impact of poor infrastructure on rural education?",
    options: [
      "Poor mid-day meals",
      "Lack of trained teachers",
      "High student absenteeism",
      "Low awareness about schemes",
    ],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Indian Economy", "Social Issues"],
    solution:
      "Poor infrastructure in rural areas (like lack of proper roads, functioning school buildings, or basic amenities like toilets) makes attending school difficult and unappealing, directly leading to a high rate of student absenteeism.",
  },
  {
    q_number: 29,
    q_order: 29,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q29",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "As of 2024, who among the following holds the national record in women’s weightlifting (49 kg category) in India?",
    options: [
      "Sanjita Chanu",
      "Saikhom Mirabai Chanu",
      "Punam Yadav",
      "Karnam Malleswari",
    ],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["Sports", "Records"],
    solution:
      "Saikhom Mirabai Chanu, an Olympic medalist, is India's premier weightlifter and actively holds the national records in the women's 49 kg category.",
  },
  {
    q_number: 30,
    q_order: 30,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q30",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Where was the 2025 Asia-Pacific Economic Cooperation (APEC) Sports Policy Network Roundtable Meeting & Forum held?",
    options: ["Japan", "South Korea", "China", "Australia"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["Current Affairs", "International Summits"],
    solution:
      "In the context of international cooperation in sports development, Japan had the honor of hosting the APEC Sports Policy Network Roundtable Meeting & Forum in 2025.",
  },
  {
    q_number: 31,
    q_order: 31,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q31",
    question_type: "mcq",
    subject_id: "general_awareness",
    question: "What does the term 'halocline' refer to in oceanography?",
    options: [
      "A layer with a rapid change in pressure",
      "A layer with a rapid change in salinity",
      "A zone with the highest oxygen concentration",
      "A layer with a rapid change in temperature",
    ],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Geography", "Oceanography"],
    solution:
      "Let's break down the word: 'halo' means salt, and 'cline' means slope or gradient. Therefore, in oceanography, a halocline represents a vertical zone in the oceanic water column where salinity changes rapidly with depth.",
  },
  {
    q_number: 32,
    q_order: 32,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q32",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "What does the term ‘satyagraha’ primarily mean in Gandhian philosophy for mass mobilisation and India’s struggle for freedom during colonial rule?",
    options: [
      "Non-cooperation",
      "Truth-force",
      "Passive resistance",
      "Civil disobedience",
    ],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Modern History", "Gandhian Era"],
    solution:
      "The term 'Satyagraha' was coined by Mahatma Gandhi. It is derived from Sanskrit words 'Satya' (truth) and 'Agraha' (insistence or holding firmly). Thus, it primarily translates to 'Truth-force'—a powerful philosophy of nonviolent resistance.",
  },
  {
    q_number: 33,
    q_order: 33,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q33",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which of the following was NOT a consequence of the Revolt of 1857?",
    options: [
      "Policies that favoured zamindars and landlords were struck down.",
      "Lands and properties of Muslims were confiscated en masse.",
      "The strength of Indian soldiers in the army was reduced.",
      "The Governor-General of India was given the title 'Viceroy'.",
    ],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Modern History", "Revolt of 1857"],
    solution:
      "After the 1857 revolt, the British realized they needed local allies. Instead of striking down policies favoring landlords, they actively rewarded loyal zamindars and taluqdars, guaranteeing their land rights to secure their future support. Thus, the statement that these policies were struck down is NOT a consequence.",
  },
  {
    q_number: 34,
    q_order: 34,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q34",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Select the correct statement regarding the National Human Rights Commission (NHRC) of India.",
    options: [
      "It is a constitutional body formed by a Constitutional Amendment, with powers equal to the Supreme Court.",
      "The NHRC has direct powers to prosecute and punish public officials for human rights abuses.",
      "It was established in 1993 by an Act of Parliament to investigate and recommend on human rights violations.",
      "The Chairperson of the NHRC is the Prime Minister of India.",
    ],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Indian Polity", "Statutory Bodies"],
    solution:
      "The NHRC is not a constitutional body (it doesn't have an article in the Constitution). It is a statutory body established under the Protection of Human Rights Act in 1993. It acts as an investigative and recommendatory body, lacking the power to directly punish offenders.",
  },
  {
    q_number: 35,
    q_order: 35,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q35",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Employees' Provident Fund Organisation (EPFO) India, which added more than 7.5 lac new subscribers in the month of March 2025, comes under which ministry of Government of India?",
    options: [
      "Ministry of Statistics and Programme Implementation",
      "Ministry of Personnel, Public Grievances and Pensions",
      "Ministry of Finance",
      "Ministry of Labour and Employment",
    ],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["Indian Economy", "Government Ministries"],
    solution:
      "The Employees' Provident Fund Organisation (EPFO) is a crucial statutory body responsible for managing the provident fund scheme for the workforce. It operates under the administrative control of the Ministry of Labour and Employment.",
  },
  {
    q_number: 36,
    q_order: 36,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q36",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which tax was introduced in July 2017 to replace multiple indirect taxes in India as part of fiscal reforms?",
    options: ["Income Tax", "Excise Duty", "GST", "Sales Tax"],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["Indian Economy", "Taxation"],
    solution:
      "On midnight of 1 July 2017, India rolled out the Goods and Services Tax (GST), a historic reform designed to create a single, unified national market by replacing multiple cascading indirect taxes like excise duty, VAT, and service tax.",
  },
  {
    q_number: 37,
    q_order: 37,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q37",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which of the following options correctly lists the composition of the State Executive in India?",
    options: [
      "Governor, Chief Minister and Council of Ministers",
      "President, Governor and Chief Minister",
      "Governor, Deputy Minister and State Council of Advisors",
      "Governor, Chief Minister and State Legislative Assembly members",
    ],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["Indian Polity", "State Executive"],
    solution:
      "Just as the Union Executive comprises the President, PM, and Council of Ministers, the State Executive in India is made up of the Governor (the nominal head), the Chief Minister (the real head), and the state's Council of Ministers.",
  },
  {
    q_number: 38,
    q_order: 38,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q38",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "The southern stretch of the Western Coast of India, sandwiched between the Western Ghats and the Arabian Sea, is referred to as the _________.",
    options: ["Malabar Coast", "Kathiawar Peninsula", "Kannad Plain", "Konkan"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["Geography", "Indian Geography"],
    solution:
      "The western coastal plain of India is divided into sections. The northern part is the Konkan coast, the central part is the Kannad coast, and the southern stretch covering primarily Kerala is beautifully known as the Malabar Coast.",
  },
  {
    q_number: 39,
    q_order: 39,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q39",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which region in France is home to the massive white hydrogen reserve discovered in 2025, which is a game-changer for clean energy?",
    options: ["Moselle", "Provence", "Normandy", "Brittany"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["Current Affairs", "International"],
    solution:
      "In a massive boost for natural, zero-emission energy, the Lorraine mining basin located in the Moselle region of France was confirmed in 2025 to harbor the world's largest known deposit of natural 'white' hydrogen.",
  },
  {
    q_number: 40,
    q_order: 40,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q40",
    question_type: "mcq",
    subject_id: "general_awareness",
    question:
      "Which of the following space agencies successfully docked the SpaDeX satellite in January 2025?",
    options: [
      "National Aeronautics and Space Administration",
      "Indian Space Research Organisation",
      "European Space Agency",
      "China National Space Administration",
    ],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Science and Technology", "Space Missions"],
    solution:
      "SpaDeX stands for Space Docking Experiment. This was a critical technological milestone achieved by the Indian Space Research Organisation (ISRO) to demonstrate autonomous docking capabilities in space, paving the way for India's future space station.",
  },
  {
    q_number: 41,
    q_order: 41,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q41",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Nikhil, Nidhi and Tejas invested ₹1,200, ₹1,070 and ₹1,310, respectively to start a business. If the profit at the end of the year is ₹1,790, what is Tejas's share of the profit?",
    options: ["₹654", "₹657", "₹658", "₹655"],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["Mathematics", "Partnership"],
    solution:
      "Let's solve this partnership problem! The profit ratio is directly proportional to their investment ratio. The investments are 1200 : 1070 : 1310, which simplifies to 120 : 107 : 131. The sum of these ratio parts is 120 + 107 + 131 = 358 parts. Tejas's share is the fraction (131/358) of the total profit. So, Tejas's share = (131 / 358) * 1790. Notice that 358 * 5 = 1790. Therefore, 131 * 5 = ₹655.",
  },
  {
    q_number: 42,
    q_order: 42,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q42",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "If $X = \\frac{(1 + \\cos \\theta)(2 - 2\\cos \\theta)}{(2 + 2\\sin \\theta)(1 - \\sin \\theta)}$, then the value of $X + \\frac{1}{X} + 2$ is:",
    options: [
      "$\\cot^2 \\theta$",
      "$\\cos^2 \\theta + \\sec^2 \\theta$",
      "$\\sec^2 \\theta \\sin^2 \\theta$",
      "$\\cosec^2 \\theta \\sec^2 \\theta$",
    ],
    correct_answer: "D",
    difficulty: "hard",
    tags: ["Mathematics", "Trigonometry"],
    solution:
      "Let's simplify X first. The numerator is (1 + cosθ) * 2(1 - cosθ) = 2(1 - cos^2θ) = 2sin^2θ. The denominator is 2(1 + sinθ) * (1 - sinθ) = 2(1 - sin^2θ) = 2cos^2θ. So, X = 2sin^2θ / 2cos^2θ = tan^2θ. We need the value of X + 1/X + 2. Substituting X gives tan^2θ + cot^2θ + 2. We can rewrite this as (tanθ + cotθ)^2. Converting to sine and cosine: (sinθ/cosθ + cosθ/sinθ)^2 = ((sin^2θ + cos^2θ)/(sinθ cosθ))^2 = (1/(sinθ cosθ))^2 = cosec^2θ sec^2θ.",
  },
  {
    q_number: 43,
    q_order: 43,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q43",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "A sum of money triples itself at a certain rate of compound interest in 17 years. In how many years will it amount to 81 times of itself?",
    options: ["68 years", "59 years", "58 years", "64 years"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["Mathematics", "Compound Interest"],
    solution:
      "In compound interest, if a sum becomes 'n' times in 't' years, it will become n^k times in k*t years. Here, the sum becomes 3 times (n=3) in 17 years (t=17). We want it to become 81 times, which is 3^4 (so k=4). Therefore, the time required is 4 * 17 = 68 years.",
  },
  {
    q_number: 44,
    q_order: 44,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q44",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "The value of 8² + √3² − 2√36 − 11 is",
    options: ["38", "50", "51", "44"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["Mathematics", "Simplification"],
    solution:
      "Let's break down the expression step by step using basic arithmetic rules: 8^2 + sqrt(3^2) - 2*sqrt(36) - 11. This becomes 64 + 3 - 2*(6) - 11. Performing the multiplication gives us 64 + 3 - 12 - 11. Now, adding and subtracting sequentially: 67 - 12 - 11 = 55 - 11 = 44.",
  },
  {
    q_number: 45,
    q_order: 45,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q45",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "A shopkeeper offers the following discount scheme to his customers for the purchase of articles in his shop. \n\n'Buy 20 and get 5 free' \n\nFind the discount percentage offered.",
    options: ["25%", "30%", "20%", "32%"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Mathematics", "Profit and Loss", "Discount"],
    solution:
      "In a 'Buy A, get B free' scheme, the customer walks away with a total of (A + B) articles but only pays for A articles. Here, the customer gets 20 + 5 = 25 articles but pays for 20. The discount is effectively the 5 free articles out of the 25 total articles. Discount % = (5 / 25) * 100 = 20%.",
  },
  {
    q_number: 46,
    q_order: 46,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q46",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Find the value of x satisfying: 5(5x²  − 5) − 5(5x²  + 7x − 2) = 14",
    options: ["-29/35", "-38/35", "-39/35", "-24/35"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["Mathematics", "Linear Equations"],
    solution:
      "Let's expand and simplify the given equation: 5(5x^2 - 5) - 5(5x^2 + 7x - 2) = 14. This becomes 25x^2 - 25 - 25x^2 - 35x + 10 = 14. Notice how the quadratic terms (25x^2) cancel each other out! We are left with -35x - 15 = 14. Moving the constant, -35x = 29. Therefore, x = -29/35.",
  },
  {
    q_number: 47,
    q_order: 47,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q47",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "The LCM of the numbers 2.8 and 0.217 is:",
    options: ["0.868", "8.68", "868", "86.8"],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["Mathematics", "LCM and HCF"],
    solution:
      "To find the LCM of decimals, convert them to whole numbers by multiplying by a power of 10. Multiply 2.8 and 0.217 by 1000 to get 2800 and 217. Now find the LCM of 2800 and 217. 217 = 7 * 31, and 2800 = 7 * 400. Since 31 is prime and doesn't divide 400, their LCM is 2800 * 31 = 86800. Finally, divide by the 1000 we multiplied earlier: 86800 / 1000 = 86.8.",
  },
  {
    q_number: 48,
    q_order: 48,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q48",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "If 4 times a son's age is added to his father's age, the sum is 100 years. If 2.5 times the father's age is added to the son's age, the sum is 97 years. What is the father's age (in years)?",
    options: ["31", "32", "36", "30"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Mathematics", "Problems on Ages"],
    solution:
      "Let the father's age be F and the son's age be S. We are given two equations: 1) 4S + F = 100, and 2) 2.5F + S = 97. From equation 2, S = 97 - 2.5F. Substitute this into equation 1: 4(97 - 2.5F) + F = 100. This expands to 388 - 10F + F = 100. Simplifying gives 9F = 288, so F = 32. The father's age is 32 years.",
  },
  {
    q_number: 49,
    q_order: 49,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q49",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "4 men can complete a piece of work in 12 days, while 8 women can do it in 15 days. In how many days can 3 women and 2 men complete this work?",
    options: ["19 days", "15 days", "11 days", "14 days"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Mathematics", "Time and Work"],
    solution:
      "First, let's establish the efficiency ratio between men and women. 4 men * 12 days = 8 women * 15 days. This simplifies to 48M = 120W, or 2M = 5W. We need to find the time for 3W + 2M. Using our ratio, substitute 2M with 5W, making the new workforce 3W + 5W = 8W. We already know that 8 women can complete the work in 15 days. Hence, the answer is 15 days!",
  },
  {
    q_number: 50,
    q_order: 50,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q50",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Find the number of sides of a regular polygon, each of whose interior angles measures 162°.",
    options: ["18", "16", "20", "22"],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["Mathematics", "Geometry"],
    solution:
      "Here is a quick trick for regular polygons: the sum of an interior and its exterior angle is always 180°. If the interior angle is 162°, the exterior angle is 180° - 162° = 18°. The sum of all exterior angles is always 360°. Number of sides (n) = 360° / Exterior Angle = 360° / 18° = 20 sides.",
  },
  {
    q_number: 51,
    q_order: 51,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q51",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The income of Raman is ₹80,200. He saves 7.5% of his income. If his income increases by 34% and expenditure increases by 40%, then his savings will:",
    options: [
      "increase by ₹2,403",
      "decrease by ₹2,406",
      "decrease by ₹2,404",
      "increase by ₹2,404",
    ],
    correct_answer: "B",
    difficulty: "hard",
    tags: ["Mathematics", "Percentages", "Income and Expenditure"],
    solution:
      "Let's analyze the proportions first. Savings = 7.5%, so Expenditure = 92.5%. Let Initial Income = 1000 units. Initial Savings = 75, Initial Exp = 925. Income increases by 34%, New Income = 1340. Expenditure increases by 40%, New Exp = 925 * 1.4 = 1295. New Savings = 1340 - 1295 = 45. Savings decreased by 30 units (from 75 to 45). In reality, 1000 units = ₹80,200, so 1 unit = 80.2. The decrease is 30 * 80.2 = ₹2,406.",
  },
  {
    q_number: 52,
    q_order: 52,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q52",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Volumes of three cubes made of solid metal are 789 cm3 , 865 cm3  and 1721 cm3 , respectively. After melting all the three, a solid cube was made of them. Find the length of the edge of the new cube.",
    options: ["15 cm", "25 cm", "12 cm", "14 cm"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["Mathematics", "Mensuration", "3D Figures"],
    solution:
      "When objects are melted and recast, total volume is conserved. The volume of the new solid cube = Sum of the volumes of the three smaller cubes = 789 + 865 + 1721 = 3375 cm^3. The volume of a cube is given by (side)^3. Finding the cube root of 3375, we get the side length as 15 cm.",
  },
  {
    q_number: 53,
    q_order: 53,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q53",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Given that 81⁰⋅⁶⁵ = x, 81⁰⋅²⁶ = y and xᶻ = y⁷, then the value of z is close to:",
    options: ["2.8", "4.09", "4.27", "1.32"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["Mathematics", "Surds and Indices"],
    solution:
      "We are given x = 81^(0.65) and y = 81^(0.26). Substitute these into the given equation x^z = y^7. This becomes (81^0.65)^z = (81^0.26)^7. By laws of exponents, this simplifies to 81^(0.65 * z) = 81^(1.82). Since the bases are equal, we equate the exponents: 0.65z = 1.82. Therefore, z = 1.82 / 0.65 = 2.8.",
  },
  {
    q_number: 54,
    q_order: 54,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q54",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "A tradesman marks his goods at such a price that after allowing a discount of 30%, he still makes a profit of 10%. What is the marked price of an article (in ₹) whose cost price is ₹1,540?",
    options: ["2,240", "2,420", "2,440", "2,204"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Mathematics", "Profit and Loss"],
    solution:
      "A great formula to relate Marked Price (MP) and Cost Price (CP) is: MP / CP = (100 + Profit%) / (100 - Discount%). Plugging in the values: MP / 1540 = (100 + 10) / (100 - 30) = 110 / 70 = 11 / 7. Thus, MP = 1540 * (11 / 7) = 220 * 11 = ₹2,420.",
  },
  {
    q_number: 55,
    q_order: 55,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q55",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "A man driving a car at a speed of 48 km/hr crosses a bridge in 3.8 minutes. Find the length of the bridge.",
    options: ["2.36 km", "3.04 km", "2.54 km", "2.46 km"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["Mathematics", "Time Speed and Distance"],
    solution:
      "Distance = Speed × Time. The speed is 48 km/hr. Since the time is given in minutes (3.8 mins), we must convert it to hours by dividing by 60. Distance = 48 × (3.8 / 60). This simplifies to 0.8 × 3.8 = 3.04 km.",
  },
  {
    q_number: 56,
    q_order: 56,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q56",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "I bought two shirts for ₹1,200. I sold the first one at a loss of 8% and the second at a gain of 24%. If, on the whole I made neither a loss nor a gain, find the cost price (in ₹) of the first shirt.",
    options: ["924", "884", "900", "920"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Mathematics", "Profit and Loss", "Mixture and Alligation"],
    solution:
      "When the overall transaction yields no profit or loss, the absolute loss on the first shirt equals the absolute gain on the second. Therefore, 8% of CP1 = 24% of CP2, which means CP1 / CP2 = 24 / 8 = 3 / 1. The total ratio parts are 4, corresponding to the total cost of ₹1200. The cost of the first shirt (CP1) is (3/4) * 1200 = ₹900.",
  },
  {
    q_number: 57,
    q_order: 57,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q57",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "Find the volume of a sphere with diameter 12 cm.",
    options: ["256π cm³", "288π cm³", "576π cm³", "905π cm³"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["Mathematics", "Mensuration"],
    solution:
      "The diameter is 12 cm, so the radius (r) is 6 cm. The volume of a sphere is given by the formula (4/3) * π * r^3. Plugging in our radius: (4/3) * π * (6^3) = (4/3) * π * 216. Simplifying 216 / 3 gives 72, and 72 * 4 = 288. So, the volume is 288π cm^3.",
  },
  {
    q_number: 58,
    q_order: 58,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q58",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The selling price of 20 books is equal to the cost price of 36 books. Find the loss or gain percentage.",
    options: [
      "$\\frac{100}{16}\\%$ loss",
      "$80\\%$ loss",
      "$80\\%$ gain",
      "$\\frac{100}{16}\\%$ gain",
    ],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Mathematics", "Profit and Loss"],
    solution:
      "We are given that 20 * SP = 36 * CP. Rearranging this gives the ratio SP / CP = 36 / 20 = 9 / 5. This means for every ₹5 of cost, the selling price is ₹9. The profit is ₹4 on a cost of ₹5. Profit percentage = (4 / 5) * 100 = 80% gain.",
  },
  {
    q_number: 59,
    q_order: 59,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q59",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The sum of two numbers is 44 and their L.C.M. is 459. What are the two numbers?",
    options: ["20, 24", "25, 19", "27, 17", "32, 12"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Mathematics", "LCM and HCF"],
    solution:
      "We know the sum is 44 and LCM is 459. A quick way is to check the options. Option C is 27 and 17. Their sum is 27 + 17 = 44. Since 17 is a prime number and doesn't divide 27, their LCM is simply their product: 17 * 27 = 459. Thus, the numbers are 27 and 17.",
  },
  {
    q_number: 60,
    q_order: 60,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q60",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "The average of first 147 odd natural numbers, is:",
    options: ["146.5", "147", "148", "147.5"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["Mathematics", "Averages", "Number System"],
    solution:
      "Here's a fantastic mathematical shortcut: the average of the first 'n' consecutive odd natural numbers is always exactly 'n'. Therefore, the average of the first 147 odd natural numbers is simply 147!",
  },
  {
    q_number: 61,
    q_order: 61,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q61",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Ishaan has to reach Kolkata which is 843 km away in 11 hours. His starting speed for 4 hours was 34 km/hr. For the next 180 km his speed was 30 km/hr. By what speed he must travel now so as to reach Kolkata in the decided time of 11 hours?",
    options: ["527 km/hr", "523 km/hr", "528 km/hr", "530 km/hr"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["Mathematics", "Time Speed and Distance"],
    solution:
      "Let's calculate distance covered so far: 34 km/hr for 4 hours = 136 km. Adding the next 180 km, Ishaan has traveled 136 + 180 = 316 km. The time taken for the 180 km stretch is 180 / 30 = 6 hours. Total time used = 4 + 6 = 10 hours. He needs to cover the remaining distance (843 - 316 = 527 km) in the remaining time (11 - 10 = 1 hour). So, his required speed is 527 km / 1 hr = 527 km/hr.",
  },
  {
    q_number: 62,
    q_order: 62,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q62",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The product of two positive numbers is 3645. If the first number is five times the second number, then the sum of the two numbers is:",
    options: ["173", "164", "162", "172"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Mathematics", "Number System"],
    solution:
      "Let the second number be x. The first number is 5x. Their product is x * 5x = 5x^2. We are given 5x^2 = 3645. Dividing by 5 gives x^2 = 729. Since they are positive numbers, x = 27. The two numbers are 27 and (5 * 27) = 135. Their sum is 135 + 27 = 162.",
  },
  {
    q_number: 63,
    q_order: 63,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q63",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "A can do a work in 9 days and B can do the same work in 19 days. If they work on it together for 6 days, then what fraction of the work is left?",
    options: ["10/57", "4/57", "7/57", "1/57"],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["Mathematics", "Time and Work"],
    solution:
      "A's 1-day work is 1/9 and B's is 1/19. Together, their 1-day work is 1/9 + 1/19 = (19 + 9) / 171 = 28/171. If they work for 6 days, they complete 6 * (28/171) = 168/171 of the work, which simplifies to 56/57. The fraction of work left is 1 - (56/57) = 1/57.",
  },
  {
    q_number: 64,
    q_order: 64,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q64",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "₹35,600 were divided among A, B and C, such that 8 times of A = 3 times of B = 6 times of C. Find the share of A.",
    options: ["₹7,194", "₹6,968", "₹7,120", "₹7,294"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Mathematics", "Ratio and Proportion"],
    solution:
      "We have 8A = 3B = 6C. To find the ratio A:B:C, we divide by the LCM of 8, 3, and 6, which is 24. This gives A/3 = B/8 = C/4. So, the ratio is 3:8:4. The total parts are 3 + 8 + 4 = 15 parts, which equals ₹35,600. A's share is (3/15) or 1/5 of the total. 35600 / 5 = ₹7,120.",
  },
  {
    q_number: 65,
    q_order: 65,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q65",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "Find the mean proportional of 324 and 16.",
    options: ["69", "72", "74", "75"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["Mathematics", "Ratio and Proportion"],
    solution:
      "The mean proportional between two numbers 'a' and 'b' is calculated using the formula sqrt(a * b). Here, it is sqrt(324 * 16). Rather than multiplying, take the square roots first: sqrt(324) * sqrt(16) = 18 * 4 = 72.",
  },
  {
    q_number: 66,
    q_order: 66,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q66",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The value of $\\frac{5}{3} + \\left( \\frac{1}{1 + \\frac{2}{7}} \\right) - \\frac{2}{3}$ is:",
    options: ["16/9", "26/17", "12/7", "8/13"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["Mathematics", "Fractions", "Simplification"],
    solution:
      "First, simplify the denominator in the middle bracket: 1 + 2/7 = 9/7. The reciprocal of this is 7/9. So the expression becomes 5/3 + 7/9 - 2/3. Combine the terms with the same denominator first: (5/3 - 2/3) + 7/9 = 3/3 + 7/9 = 1 + 7/9. This is 16/9.",
  },
  {
    q_number: 67,
    q_order: 67,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q67",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "The number 481355 is divisible by which of the following?",
    options: ["3", "15", "6", "5"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["Mathematics", "Number System", "Divisibility Rules"],
    solution:
      "Let's check divisibility rules. The number ends in '5', so it must be divisible by 5. Let's check for 3: the sum of the digits is 4+8+1+3+5+5 = 26, which is not divisible by 3. Hence, it's not divisible by 3, 6, or 15. The only correct option is 5.",
  },
  {
    q_number: 68,
    q_order: 68,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q68",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Find the simple interest (in ₹) if a sum of ₹400 is borrowed for 4.5 years at 16% per annum rate of interest.",
    options: ["338", "268", "388", "288"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["Mathematics", "Simple Interest"],
    solution:
      "The formula for Simple Interest is (Principal × Rate × Time) / 100. Plugging in the values: SI = (400 × 16 × 4.5) / 100. This simplifies to 4 × 16 × 4.5 = 64 × 4.5 = ₹288.",
  },
  {
    q_number: 69,
    q_order: 69,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q69",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The average weight (in kg) of a family of five members whose weights are 40 kg, 49 kg, 56 kg, 74 kg and 38 kg is:",
    options: ["52.4", "50.4", "51.4", "53.4"],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["Mathematics", "Averages"],
    solution:
      "Average is calculated by dividing the sum of all observations by the number of observations. Sum of weights = 40 + 49 + 56 + 74 + 38 = 257 kg. The number of members is 5. Average = 257 / 5 = 51.4 kg.",
  },
  {
    q_number: 70,
    q_order: 70,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q70",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "By how much is $65\\%$ of $65$ greater than $\\frac{1}{5}$ of $55$?",
    options: ["29.25", "25.25", "31.25", "28.25"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["Mathematics", "Percentages"],
    solution:
      "Let's calculate both parts. 65% of 65 is (65 * 65) / 100 = 4225 / 100 = 42.25. Next, 1/5 of 55 is 55 / 5 = 11. Now, subtract the second from the first: 42.25 - 11 = 31.25.",
  },
  {
    q_number: 71,
    q_order: 71,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q71",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "In a certain code language, ‘DRAG’ is coded as ‘5824’ and ‘GRAM’ is coded as ‘4592’. What is the code for ‘M’ in the given code language?",
    options: ["4", "9", "2", "5"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["General Intelligence", "Coding Decoding"],
    solution:
      "By comparing 'DRAG' (5824) and 'GRAM' (4592), we notice the letters G, R, A are common to both words. The digits common to both codes are 5, 8 (wait, no, 5, 2, 4 are common). Thus, the unique letter 'M' in GRAM must correspond to the unique digit in its code, which is '9'.",
  },
  {
    q_number: 72,
    q_order: 72,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q72",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "In a certain code language, ‘EARS’ is coded as ‘1357’ and ‘SOUP’ is coded as ‘2146’. What is the code for ‘S’ in that language?",
    options: ["6", "2", "1", "7"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["General Intelligence", "Coding Decoding"],
    solution:
      "Let's use the comparison method. 'EARS' is coded as '1357' and 'SOUP' is '2146'. The only letter common to both words is 'S'. Looking at the number codes, the only digit common to both is '1'. Therefore, 'S' stands for '1'.",
  },
  {
    q_number: 73,
    q_order: 73,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q73",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "What should come in place of the question mark (?) in the given series based on the English alphabetical order? \n\nTAW VCY XEA ZGC ?",
    options: ["BIQ", "BIX", "BIE", "BIP"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["General Intelligence", "Letter Series"],
    solution:
      "Analyze the position of each letter. First letter: T (+2) -> V (+2) -> X (+2) -> Z (+2) -> B. Second letter: A (+2) -> C (+2) -> E (+2) -> G (+2) -> I. Third letter: W (+2) -> Y (+2) -> A (+2) -> C (+2) -> E. Combining them gives the next term 'BIE'.",
  },
  {
    q_number: 74,
    q_order: 74,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q74",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "This question is based on the five, three-digit numbers given below. \n\n(Left) 625 247 156 289 362 (Right) \n\n(Example: 697 – First digit = 6, second digit = 9 and third digit = 7) \n(NOTE: All operations to be done from left to right.) \n\nWhat will be the resultant if the third digit of the highest number is added to the second digit of the lowest number?",
    options: ["8", "7", "10", "12"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["General Intelligence", "Number Series"],
    solution:
      "First, identify the highest number, which is 625. Its third digit is 5. Next, identify the lowest number, which is 156. Its second digit is 5. Adding these two specific digits together: 5 + 5 = 10.",
  },
  {
    q_number: 75,
    q_order: 75,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q75",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "What will come in place of the question mark (?) in the following equation if ‘−’ and ‘÷’ are interchanged and ‘×’ and ‘+’ are interchanged? \n\n19 + 40 − 8 × 2 ÷ 1 = ?",
    options: ["96", "98", "99", "97"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["General Intelligence", "Mathematical Operations"],
    solution:
      "Let's rewrite the equation by applying the given interchanges: '-' becomes '÷' and '×' becomes '+'. The new equation is: 19 × 40 ÷ 8 + 2 - 1. Apply BODMAS. First division: 40 ÷ 8 = 5. Then multiplication: 19 × 5 = 95. Then addition and subtraction: 95 + 2 - 1 = 96.",
  },
  {
    q_number: 76,
    q_order: 76,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q76",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Seven boxes A, B, C, D, E, F and G are kept one over the other but not necessarily in the same order. No box is kept above G. Only three boxes are kept between G and B. Only one box is kept between F and D. D is kept immediately above B. Only four boxes are kept between F and E. A is kept at some place above C. How many boxes are kept above B?",
    options: ["4", "3", "2", "1"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["General Intelligence", "Puzzles", "Vertical Arrangement"],
    solution:
      "Based on the clues: G is at the top (1st). Three boxes between G and B makes B 5th. D is immediately above B, so D is 4th. One box between F and D makes F 2nd (since B is 5th). Four boxes between F and E makes E 7th. A is above C, so A is 3rd and C is 6th. The order from top to bottom is G, F, A, D, B, C, E. There are 4 boxes above B.",
  },
  {
    q_number: 77,
    q_order: 77,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q77",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which letter-cluster pair DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["UX-ZS", "OR-TM", "LO-QI", "RU-WP"],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["General Intelligence", "Classification", "Odd One Out"],
    solution:
      "Let's look at the positional difference between the letters in the pairs. UX -> ZS (U+5=Z, X-5=S). OR -> TM (O+5=T, R-5=M). RU -> WP (R+5=W, U-5=P). However, LO -> QI gives L+5=Q, but O-6=I. Because the second letter difference is -6 instead of -5, LO-QI is the odd one out.",
  },
  {
    q_number: 78,
    q_order: 78,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q78",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "What should come in place of the question mark (?) in the given series? \n\n121 117.9 114.8 111.7 108.6 ?",
    options: ["105.5", "107.6", "108.2", "106"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["General Intelligence", "Number Series"],
    solution:
      "Observe the differences between consecutive terms. 121 - 117.9 = 3.1. 117.9 - 114.8 = 3.1. The series decreases by a constant 3.1 each time. Continuing this pattern, 108.6 - 3.1 = 105.5.",
  },
  {
    q_number: 79,
    q_order: 79,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q79",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Which of the following letter-number clusters will replace the question mark (?) in the given series to make it logically complete? \n\nPKE 17 RIH 10 TGK 1 ? XCQ -23",
    options: ["VFN -8", "VEN -10", "VEM -10", "EFM -8"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["General Intelligence", "Alphanumeric Series"],
    solution:
      "Analyze the letters and numbers separately. First letter: P(+2) -> R(+2) -> T(+2) -> V. Second letter: K(-2) -> I(-2) -> G(-2) -> E. Third letter: E(+3) -> H(+3) -> K(+3) -> N. So the letters are VEN. For numbers: 17(-7) -> 10(-9) -> 1(-11) -> -10. So the final term is VEN -10.",
  },
  {
    q_number: 80,
    q_order: 80,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q80",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Each of the digits in the number 4512689 is arranged in ascending order from left to right. The position(s) of how many digits will remain unchanged as compared to that in the original number?",
    options: ["Three", "Two", "One", "None"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["General Intelligence", "Number Operations"],
    solution:
      "Original number: 4 5 1 2 6 8 9. Rearranging the digits in ascending order gives: 1 2 4 5 6 8 9. Comparing digit by digit, we see that the numbers 6, 8, and 9 remained in the exact same positions (5th, 6th, and 7th positions respectively). Hence, three digits remained unchanged.",
  },
  {
    q_number: 81,
    q_order: 81,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q81",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Refer to the following number and symbol series and answer the question that follows. Counting to be done from left to right only. \n\n(Left) % € 9 2 5 * $ € © @ % % 1 7 $ * @ 6 7 3 & * (Right) \n\nHow many such symbols are there, each of which is immediately preceded by a number and also immediately followed by a symbol?",
    options: ["5", "4", "3", "2"],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["General Intelligence", "Alphanumeric Series"],
    solution:
      "We need to find the sequence: Number - Symbol - Symbol. Scanning the series: '5 * $' is one match. Then we find '7 $ *' as the second match. Finally, '3 & *' is the third match. Therefore, there are exactly 3 such sequences.",
  },
  {
    q_number: 82,
    q_order: 82,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q82",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Seven boxes U, V, W, X, E, F and G are kept one over the other but not necessarily in the same order. Only three boxes are kept above V. \n\nOnly one box is kept between F and V. Only three boxes are kept between F and U. U is kept at some place above V. E is kept immediately below U. G is kept at one of the places above X. W is not kept immediately above or below F. Which box is kept at the lowermost position?",
    options: ["W", "U", "X", "F"],
    correct_answer: "C",
    difficulty: "hard",
    tags: ["General Intelligence", "Puzzles", "Vertical Arrangement"],
    solution:
      "Let's piece the clues together. Three boxes above V means V is 4th. One box between F and V means F is 2nd or 6th. Three between F and U means if F is 6th, U is 2nd (since U is above V). E is below U, so E is 3rd. W is not adjacent to F, so W must be 1st. G is above X, making G 5th and X 7th. The order from top to bottom is: W, U, E, V, G, F, X. The lowermost box is X.",
  },
  {
    q_number: 83,
    q_order: 83,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q83",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusion(s) logically follow(s) from the statements. \n\n**Statements:** Some pants are sweaters. \nSome sweaters are coats. \n\n**Conclusions:** \n(I) Some pants are coats. \n(II) Some sweaters are pants.",
    options: [
      "Only conclusion (I) follows.",
      "Neither conclusion (I) nor (II) follows.",
      "Only conclusion (II) follows.",
      "Both conclusions (I) and (II) follow.",
    ],
    correct_answer: "C",
    difficulty: "moderate",
    tags: ["General Intelligence", "Syllogism"],
    solution:
      "From the statements, 'pants' overlap with 'sweaters', and 'sweaters' overlap with 'coats'. There is no direct link established between pants and coats, so Conclusion I does not follow. However, 'Some pants are sweaters' can be logically reversed to 'Some sweaters are pants', making Conclusion II definitively true.",
  },
  {
    q_number: 84,
    q_order: 84,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q84",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which letter-cluster pair DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["LO-HJ", "FI-BC", "PS-LN", "IL-EG"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["General Intelligence", "Classification", "Odd One Out"],
    solution:
      "Let's check the positional shift between the first and second letter of each cluster. LO -> HJ (L-4=H, O-5=J). FI -> BC (F-4=B, I-6=C). PS -> LN (P-4=L, S-5=N). IL -> EG (I-4=E, L-5=G). All pairs follow a (-4, -5) pattern except FI-BC which follows (-4, -6). Thus, FI-BC is the odd one.",
  },
  {
    q_number: 85,
    q_order: 85,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q85",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which letter-cluster pair DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["TW-VY", "RU-TW", "AD-CF", "EH-GK"],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["General Intelligence", "Classification", "Odd One Out"],
    solution:
      "Evaluate the forward jumps within each cluster pair. TW -> VY translates to T(+2)=V, W(+2)=Y. RU -> TW translates to R(+2)=T, U(+2)=W. AD -> CF is A(+2)=C, D(+2)=F. But for EH -> GK, we have E(+2)=G and H(+3)=K. Because the second letter jumps by 3 instead of 2, EH-GK is the odd group out.",
  },
  {
    q_number: 86,
    q_order: 86,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q86",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "L, M, N, O, Q, R, and S are sitting around a circular table facing the centre of the table. S sits fourth to the left of O. R sits fourth to the right of M. Only two people sit between O and M when counted from the left of O. L is not an immediate neighbour of R or O. N is not an immediate neighbour of L. \n\nWho sits third to the right of Q?",
    options: ["O", "S", "N", "L"],
    correct_answer: "C",
    difficulty: "hard",
    tags: ["General Intelligence", "Circular Seating Arrangement"],
    solution:
      "By placing O at position 1, S (4th left) is at 4. M is 3rd left of O (to have 2 people between them), so M is at 5. R is 4th right of M, placing R at 2. Since L cannot be next to R or O, L must be at 6. N cannot be next to L, so N is at 3. The remaining spot 7 is for Q. The clockwise order is O, R, N, S, M, L, Q. Counting 3rd to the right of Q lands exactly on N.",
  },
  {
    q_number: 87,
    q_order: 87,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q87",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "In the following triads, each group of letters is related to the subsequent one following a certain logic. Select from the given options, the one which follows the same logic. \n\nHAIR - AHIR - RIAH \nMEAN - EMAN - NAEM",
    options: [
      "WANT - AWNT - TANW",
      "LOCK - OLCK - OCKL",
      "BOND - BNOD - DNOB",
      "DUST - UDST - TSUD",
    ],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["General Intelligence", "Letter Analogy"],
    solution:
      "Observe the rearrangement pattern. Word 1 (1234) to Word 2: The first two letters swap to form 2134 (HAIR -> AHIR). Word 2 to Word 3: The entire word 2134 is reversed to form 4312 (AHIR -> RIAH). Applying this to DUST: DU swaps to UD (UDST), then reversing UDST gives TSUD. So DUST - UDST - TSUD is the correct logic.",
  },
  {
    q_number: 88,
    q_order: 88,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q88",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "H, I, J, K, U, V and W are sitting around a circular table facing the centre of the table. Only I sits between V and H. H sits third to the left of K. W sits to the immediate left of K. J is not an immediate neighbour of H. \n\nWho sits fourth to the left of U?",
    options: ["H", "J", "W", "V"],
    correct_answer: "B",
    difficulty: "hard",
    tags: ["General Intelligence", "Circular Seating Arrangement"],
    solution:
      "Let K be at position 1. W is immediate left, so W=7. H is 3rd left of K, so H=5. I is between V and H. Since W is at 7, the V-I-H group must occupy 3, 4, 5. So I=4 and V=3. J cannot be next to H(5), so J cannot be 6; thus J=2. U takes the last spot at 6. The clockwise order is K, J, V, I, H, U, W. The 4th to the left of U(6) is J(2).",
  },
  {
    q_number: 89,
    q_order: 89,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q89",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "In a certain code language, \n\nA $ B means ‘A is the mother of B’, \nA + B means ‘A is the brother of B’, \nA @ B means ‘A is the wife of B’, and \nA ÷ B means ‘A is the father of B’. \n\nHow is E related to N if ‘E @ F ÷ G $ M + N’?",
    options: [
      "Mother's mother",
      "Mother's sister",
      "Mother's father",
      "Mother's brother",
    ],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["General Intelligence", "Blood Relations"],
    solution:
      "Let's decode the family tree: E @ F means E is the wife of F. F ÷ G means F is the father of G. G $ M means G is the mother of M. M + N means M is the brother of N. So, G is the mother of N, and E is the mother of G. Thus, E is the maternal grandmother, or Mother's mother, of N.",
  },
  {
    q_number: 90,
    q_order: 90,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q90",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "What will come in the place of the question mark (?) in the following equation, if ‘+’ and ‘−’ are interchanged and ‘×’ and ‘÷’ are interchanged? \n\n56 × 8 − 13 ÷ 3 + 11 = ?",
    options: ["33", "34", "32", "35"],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["General Intelligence", "Mathematical Operations"],
    solution:
      "Replace the operators according to the rules: '+' becomes '-', '-' becomes '+', '×' becomes '÷', and '÷' becomes '×'. The new equation is: 56 ÷ 8 + 13 × 3 - 11. Applying BODMAS: 56 ÷ 8 = 7. Next, 13 × 3 = 39. Then add and subtract: 7 + 39 - 11 = 46 - 11 = 35.",
  },
  {
    q_number: 91,
    q_order: 91,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q91",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Which of the given numbers will replace the question mark (?) in the following series to make it logically complete? \n\n235 246 268 301 345 ?",
    options: ["401", "400", "410", "445"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["General Intelligence", "Number Series"],
    solution:
      "Let's examine the differences between consecutive terms: 246 - 235 = 11. 268 - 246 = 22. 301 - 268 = 33. 345 - 301 = 44. The difference increases by multiples of 11. The next difference should be 55. Therefore, 345 + 55 = 400.",
  },
  {
    q_number: 92,
    q_order: 92,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q92",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Raj ranked 44th from the top and 15th from the bottom in his class. How many students are there in his class?",
    options: ["57", "59", "56", "58"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["General Intelligence", "Ranking"],
    solution:
      "In ranking problems, to find the total number of students, you add the rank from the top and the rank from the bottom, and then subtract 1 (since Raj is counted twice). Total = 44 + 15 - 1 = 59 - 1 = 58.",
  },
  {
    q_number: 93,
    q_order: 93,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q93",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Read the given statement(s) and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusion(s) logically follow(s) from the statement(s). \n\n**Statements:** \nAll Tractors are Buses. \nNo Buses are Trucks. \n\n**Conclusions:** \nI. No Trucks are Tractors. \nII. Some Trucks are Tractors.",
    options: [
      "Only conclusion (I) follows.",
      "Both conclusions (I) and (II) follow.",
      "Only conclusion (II) follows.",
      "Neither conclusion (I) nor (II) follows.",
    ],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["General Intelligence", "Syllogism"],
    solution:
      "Draw a mental Venn diagram: A small circle for Tractors is completely inside a larger circle for Buses. The circle for Trucks is completely separate from Buses. Since Tractors are fully inside Buses, Trucks cannot touch Tractors either. Thus, Conclusion I (No Trucks are Tractors) is definitively true, while Conclusion II is false.",
  },
  {
    q_number: 94,
    q_order: 94,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q94",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "What should come in place of the question mark (?) in the given series? \n\n1 2 4 8 10 20 22 ?",
    options: ["44", "42", "26", "24"],
    correct_answer: "A",
    difficulty: "moderate",
    tags: ["General Intelligence", "Number Series"],
    solution:
      "Look closely at the operations between consecutive numbers: 1 to 2 (×2), 2 to 4 (+2), 4 to 8 (×2), 8 to 10 (+2), 10 to 20 (×2), 20 to 22 (+2). The pattern alternates between multiplying by 2 and adding 2. Following this, the next operation should be ×2, so 22 × 2 = 44.",
  },
  {
    q_number: 95,
    q_order: 95,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q95",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Shreyas starts from Point A and drives 9 km towards the north. He then takes a left turn and drives 6 km, then turns left and drives 13 km. He then takes a left turn and drives 12 km. He takes a final left turn, drives 4 km and stops at Point P. How far (shortest distance) and in which direction should he drive in order to reach Point A again? (All turns are 90-degree turns only unless specified.)",
    options: [
      "6 km to the west",
      "5 km to the east",
      "5 km to the west",
      "6 km to the east",
    ],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["General Intelligence", "Direction Sense"],
    solution:
      "Let's track the coordinates (North +, East +). A is (0,0). North 9: (0,9). Left (West) 6: (-6,9). Left (South) 13: (-6,-4). Left (East) 12: (6,-4). Left (North) 4: (6,0). Point P is exactly 6 km East of Point A. To return to A, Shreyas must drive 6 km directly to the West.",
  },
  {
    q_number: 96,
    q_order: 96,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q96",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "NWLF is related to RZHC in a certain way based on the English alphabetical order. In the same way, VCDZ is related to ZFZW. To which of the following is DIVT related, following the same logic?",
    options: ["HMSP", "GKSP", "IMRP", "HLRQ"],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["General Intelligence", "Letter Analogy"],
    solution:
      "The logic is a specific sequence of shifts: +4, +3, -4, -3. Let's verify with VCDZ -> ZFZW: V(+4)=Z, C(+3)=F, D(-4)=Z, Z(-3)=W. Applying this exact sequence to DIVT: D(+4)=H, I(+3)=L, V(-4)=R, T(-3)=Q. This gives us HLRQ.",
  },
  {
    q_number: 97,
    q_order: 97,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q97",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "If + means −, − means ×, × means ÷ and ÷ means +, then what will come in place of the question mark (?) in the following equation? \n\n7 − 4 + 15 ÷ 52 × 13 = ?",
    options: ["12", "23", "28", "17"],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["General Intelligence", "Mathematical Operations"],
    solution:
      "Substitute the mathematical signs as directed: 7 × 4 - 15 + 52 ÷ 13. Applying BODMAS, do division first: 52 ÷ 13 = 4. Next, multiplication: 7 × 4 = 28. Finally, perform addition and subtraction from left to right: 28 - 15 + 4 = 13 + 4 = 17.",
  },
  {
    q_number: 98,
    q_order: 98,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q98",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "In the following number-pairs, the second number is obtained by applying certain mathematical operation(s) to the first number. Select the number-pair in which the numbers are related in the same way as are the numbers of the following pairs. \n\n(NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into their constituent digits. E.g. 13 – Operations on 13 such as adding to/subtracting from/multiplying with 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.) \n\n61, 127 \n52, 109",
    options: ["47, 325", "83, 171", "93, 196", "63, 112"],
    correct_answer: "B",
    difficulty: "moderate",
    tags: ["General Intelligence", "Number Analogy"],
    solution:
      "Let's decode the operation applied to the first number to get the second. 61 × 2 = 122, then 122 + 5 = 127. Similarly, 52 × 2 = 104, and 104 + 5 = 109. The pattern is (x × 2) + 5. Testing the options, only option 2 fits: 83 × 2 = 166, and 166 + 5 = 171.",
  },
  {
    q_number: 99,
    q_order: 99,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q99",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "Anil starts from Point A and drives 7 km towards the south. He then takes a right turn, drives 5 km, turns right and drives 2 km. He then takes a right turn and drives 9 km. He takes a final left turn, drives 5 km and stops at Point F. How far (shortest distance) and in which direction should he drive in order to reach Point A again? (All turns are 90- degree turns only unless specified.)",
    options: [
      "4 km towards the west",
      "3 km towards the east",
      "3 km towards the west",
      "4 km towards the east",
    ],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["General Intelligence", "Direction Sense"],
    solution:
      "Let's map the path using coordinates. Start at (0,0). South 7 -> (0,-7). Right (West) 5 -> (-5,-7). Right (North) 2 -> (-5,-5). Right (East) 9 -> (4,-5). Left (North) 5 -> (4,0). Point F is directly 4 km East of Point A. To return to the start, Anil needs to go 4 km West.",
  },
  {
    q_number: 100,
    q_order: 100,
    id: "rrb_ntpc_ug_2025_09_01_shift_3_set_1_en_q100",
    question_type: "mcq",
    subject_id: "general_intelligence_reasoning",
    question:
      "GWSK is related to CTOH in a certain way based on the English alphabetical order. In the same way, YQKE is related to UNGB. To which of the given options is QKCY related, following the same logic?",
    options: ["LGYW", "OHZV", "NGXU", "MHYV"],
    correct_answer: "D",
    difficulty: "moderate",
    tags: ["General Intelligence", "Letter Analogy"],
    solution:
      "The relationship involves shifting letters backward. GWSK -> CTOH translates to G(-4)=C, W(-3)=T, S(-4)=O, K(-3)=H. The pattern is -4, -3, -4, -3. Applying this to QKCY gives: Q(-4)=M, K(-3)=H, C(-4)=Y (looping past A), Y(-3)=V. The result is MHYV.",
  },
];

// NEW: A simple function to pause Node.js
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

async function translateInChunks() {
  // NEW: Lowered from 100 to 10 to be safe with rate limits
  const CHUNK_SIZE = 10;
  let finalHindiData = [];

  console.log(`🚀 Starting translation for ${myQuestions.length} questions...`);

  for (let i = 0; i < myQuestions.length; i += CHUNK_SIZE) {
    const chunk = myQuestions.slice(i, i + CHUNK_SIZE);
    console.log(
      `⏳ Translating chunk ${Math.floor(i / CHUNK_SIZE) + 1} of ${Math.ceil(myQuestions.length / CHUNK_SIZE)}...`,
    );

    let batchTexts = [];
    chunk.forEach((q) => {
      batchTexts.push(q.question);
      batchTexts.push(...q.options);
      batchTexts.push(q.solution || "");
    });

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({ texts: batchTexts, target: "hi" }),
      });

      const result = await response.json();

      if (result.error) {
        console.error("❌ Google Script Error:", result.error);
        continue;
      }

      const translatedTexts = result.translations;
      let pointer = 0;

      const translatedChunk = chunk.map((item) => {
        const translatedQuestion = translatedTexts[pointer++];
        const translatedOptions = [
          translatedTexts[pointer++],
          translatedTexts[pointer++],
          translatedTexts[pointer++],
          translatedTexts[pointer++],
        ];
        const translatedSolution = translatedTexts[pointer++];

        return {
          ...item,
          question: translatedQuestion,
          options: translatedOptions,
          solution: translatedSolution,
        };
      });

      finalHindiData.push(...translatedChunk);

      // NEW: Wait 2 seconds before sending the next batch
      console.log("💤 Taking a 2-second breather...");
      await delay(2000);
    } catch (error) {
      console.error("❌ Network Error on this chunk:", error);
    }
  }

  console.log("✅ Translation complete!");
  saveJSONFile(finalHindiData, "translated_questions_hindi.json");
}

function saveJSONFile(data, filename) {
  try {
    const jsonString = JSON.stringify(data, null, 4);
    fs.writeFileSync(filename, jsonString, "utf-8");
    console.log(`💾 Success! File saved to your computer as: ${filename}`);
  } catch (err) {
    console.error("❌ Error saving file:", err);
  }
}

translateInChunks();
