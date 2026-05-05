// const SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec"; // Put your URL here

const fs = require("fs");

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec";

const myQuestions = [
  {
    q_number: 1,
    q_order: 1,
    id: "rrb_group_d_02_02_2026_shift_2_q1",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "How are the magnetic field lines arranged inside a current-carrying solenoid?",
    options: [
      "Curved and non-uniform",
      "Radial from the centre",
      "Parallel and uniformly spaced",
      "Random",
    ],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["physics", "magnetism", "solenoid"],
    solution:
      "Inside a current-carrying solenoid, the magnetic field is uniform and is represented by parallel and uniformly spaced magnetic field lines[cite: 2].",
  },
  {
    q_number: 2,
    q_order: 2,
    id: "rrb_group_d_02_02_2026_shift_2_q2",
    question_type: "mcq",
    subject_id: "general_science",
    question: "The unit of formula unit mass is:",
    options: ["mole", "kg", "u", "g"],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["chemistry", "atomic mass", "units"],
    solution:
      "The unit of formula unit mass is the unified atomic mass unit, denoted by the symbol 'u'[cite: 2].",
  },
  {
    q_number: 3,
    q_order: 3,
    id: "rrb_group_d_02_02_2026_shift_2_q3",
    question_type: "mcq",
    subject_id: "general_science",
    question: "When does rust form on iron?",
    options: [
      "When it comes in contact with water and oxygen",
      "When it comes in contact with dry air",
      "When it is exposed to only heat",
      "When it reacts with carbon dioxide",
    ],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["chemistry", "oxidation", "corrosion"],
    solution:
      "Rusting is an oxidation process that occurs when iron comes into contact with both water (moisture) and oxygen[cite: 2].",
  },
  {
    q_number: 4,
    q_order: 4,
    id: "rrb_group_d_02_02_2026_shift_2_q4",
    question_type: "mcq",
    subject_id: "general_science",
    question: "The making of new cells in organisms is called ___________.",
    options: [
      "Cell secretion",
      "Cell division",
      "Cell respiration",
      "Cell fusion",
    ],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["biology", "cell biology", "cell division"],
    solution:
      "The biological process in which a parent cell divides to form new daughter cells is known as cell division[cite: 2].",
  },
  {
    q_number: 5,
    q_order: 5,
    id: "rrb_group_d_02_02_2026_shift_2_q5",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "If a wire has a resistance R and a current I passes through it, the power dissipated in the wire is given by:",
    options: ["P=V/I", "P=I2/R", "P=V2R", "P=I2R"],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["physics", "electricity", "power"],
    solution:
      "According to Joule's law of heating, power dissipated in a resistor is given by the formula P = I²R[cite: 2].",
  },
  {
    q_number: 6,
    q_order: 6,
    id: "rrb_group_d_02_02_2026_shift_2_q6",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "In which of the following organisms do both fragmentation and spore formation occur?",
    options: ["Amoeba", "Fungi", "Yeast", "Planaria"],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["biology", "reproduction", "fungi"],
    solution:
      "Fungi possess the ability to reproduce asexually through multiple methods, including fragmentation of hyphae and spore formation[cite: 2].",
  },
  {
    q_number: 7,
    q_order: 7,
    id: "rrb_group_d_02_02_2026_shift_2_q7",
    question_type: "mcq",
    subject_id: "general_science",
    question: "The Law of Gravitation helped in establishing that:",
    options: [
      "the same force governs both falling bodies on Earth and motion of planets",
      "gravitation acts only on terrestrial objects",
      "the Sun revolves around the Earth",
      "the Earth is flat",
    ],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["physics", "gravitation", "Newton's laws"],
    solution:
      "Newton's Law of Universal Gravitation unifies terrestrial and celestial mechanics, proving the same force governs falling bodies and planetary motion[cite: 2].",
  },
  {
    q_number: 8,
    q_order: 8,
    id: "rrb_group_d_02_02_2026_shift_2_q8",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "What helps flowering plants to grow new plants in the next generation?",
    options: [
      "Formation of roots",
      "Formation of stigma",
      "Growth of petals",
      "Seed formation and germination",
    ],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["biology", "botany", "plant reproduction"],
    solution:
      "In flowering plants, successful reproduction relies on seed formation, and subsequent germination allows new plants to grow[cite: 2].",
  },
  {
    q_number: 9,
    q_order: 9,
    id: "rrb_group_d_02_02_2026_shift_2_q9",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "If the height of an image (h') is measured perpendicular to and below the principal axis (along the –y-axis), then what sign is assigned to its value according to the convention?",
    options: [
      "Neutral",
      "Dependent on the magnification",
      "Negative",
      "Positive",
    ],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["physics", "optics", "sign convention"],
    solution:
      "Based on the Cartesian sign convention in optics, downward measurements perpendicular to the principal axis are assigned a negative sign[cite: 2].",
  },
  {
    q_number: 10,
    q_order: 10,
    id: "rrb_group_d_02_02_2026_shift_2_q10",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "Which of the following is NOT true regarding the speed of sound? (i) Speed of sound increases with the increase in the temperature of the medium. (ii) Speed of sound in solid state is greater than the speed of sound in gaseous state. (iii) Speed of sound decreases with the increase in the temperature of the medium. (iv) Speed of sound is independent of the properties of the medium through which it travels.",
    options: [
      "Both (iii) and (iv)",
      "Both (i) and (ii)",
      "Both (ii) and (iii)",
      "Both (i) and (iv)",
    ],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["physics", "acoustics", "speed of sound"],
    solution:
      "The speed of sound increases with temperature and depends heavily on the medium's properties, making statements (iii) and (iv) incorrect[cite: 2].",
  },
  {
    q_number: 11,
    q_order: 11,
    id: "rrb_group_d_02_02_2026_shift_2_q11",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "Which tissue or tissues can help animals respond quickly to changes in their surroundings?",
    options: [
      "Bone and cartilage working together",
      "Nerve impulses and muscle tissue working together",
      "Muscle tissue alone",
      "Digestive and excretory systems working together",
    ],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["biology", "animal tissues", "nervous system"],
    solution:
      "The rapid transmission of nerve impulses coupled with the mechanical response of muscle tissues enables animals to react quickly to stimuli[cite: 2].",
  },
  {
    q_number: 12,
    q_order: 12,
    id: "rrb_group_d_02_02_2026_shift_2_q12",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "Which of the following most precisely defines the 'concentration of a solution'?",
    options: [
      "The quantity of dissolved substance relative to the solvent",
      "The sensory characteristics such as hue and flavor",
      "The total count of gaseous particles dispersed in air",
      "The proportional relationship between mass and velocity",
    ],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["chemistry", "solutions", "concentration"],
    solution:
      "Concentration is scientifically defined as the specific amount of dissolved substance (solute) relative to the solvent or total solution[cite: 2].",
  },
  {
    q_number: 13,
    q_order: 13,
    id: "rrb_group_d_02_02_2026_shift_2_q13",
    question_type: "mcq",
    subject_id: "general_science",
    question: "What is the main function of muscular tissue in the human body?",
    options: [
      "It provides protection and structural support to organs.",
      "It transmits impulses between different body organs.",
      "It stores energy and maintains body temperature.",
      "It produces movement by contracting and relaxing.",
    ],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["biology", "human anatomy", "muscular tissue"],
    solution:
      "The primary role of muscular tissue is to facilitate movement in the body through the alternating contraction and relaxation of muscle fibers[cite: 2].",
  },
  {
    q_number: 14,
    q_order: 14,
    id: "rrb_group_d_02_02_2026_shift_2_q14",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "When an object is placed beyond the centre of curvature (C) in front of a concave mirror, what kind of image is formed?",
    options: [
      "Highly enlarged and virtual",
      "Same size, real, and upright",
      "Diminished, real, and inverted",
      "Enlarged, virtual, and upright",
    ],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["physics", "optics", "concave mirror"],
    solution:
      "When an object is placed beyond the center of curvature (C) of a concave mirror, it forms a diminished, real, and inverted image between C and F[cite: 2].",
  },
  {
    q_number: 15,
    q_order: 15,
    id: "rrb_group_d_02_02_2026_shift_2_q15",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "Which of the following is not an abiotic component of an ecosystem?",
    options: ["Temperature", "Rainfall", "Microbes", "Wind"],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["biology", "ecology", "ecosystem"],
    solution:
      "Microbes are living organisms and therefore form a biotic component of ecosystems, whereas temperature, rainfall, and wind are abiotic[cite: 2].",
  },
  {
    q_number: 16,
    q_order: 16,
    id: "rrb_group_d_02_02_2026_shift_2_q16",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "During uniform motion of an object along a straight line __________.",
    options: [
      "The change in velocity over any time interval is zero.",
      "The change in velocity over any time interval is non zero.",
      "The velocity has different values at different instants and at different points of the path.",
      "The velocity changes continuously with time.",
    ],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["physics", "kinematics", "uniform motion"],
    solution:
      "Uniform motion along a straight line signifies constant velocity, resulting in zero change in velocity over any given time interval[cite: 2].",
  },
  {
    q_number: 17,
    q_order: 17,
    id: "rrb_group_d_02_02_2026_shift_2_q17",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "The reaction of an alcohol with ethanoic acid in the presence of a catalyst forms water and:",
    options: ["An aldehyde", "A hydrocarbon", "A salt", "An ester"],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["chemistry", "organic chemistry", "esterification"],
    solution:
      "The chemical reaction between an alcohol and a carboxylic acid (like ethanoic acid) is called esterification, yielding an ester and water[cite: 2].",
  },
  {
    q_number: 18,
    q_order: 18,
    id: "rrb_group_d_02_02_2026_shift_2_q18",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "How much work is required to move a box through a distance of 3 m in the direction of a force of 25 N?",
    options: ["0 J", "75.0 J", "750.0 J", "25.0 J"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["physics", "work and energy"],
    solution:
      "Work is the product of applied force and displacement; multiplying 25 N by 3 m results in 75.0 Joules of work[cite: 2].",
  },
  {
    q_number: 19,
    q_order: 19,
    id: "rrb_group_d_02_02_2026_shift_2_q19",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "Which of the following is NOT a method of introducing desirable character in crop varieties?",
    options: [
      "Intervarietal hybridisation",
      "Interspecific hybridisation",
      "Intergeneric hybridisation",
      "Intragenic hybridisation",
    ],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["biology", "agriculture", "hybridisation"],
    solution:
      "Common methods of hybridization in agriculture include intervarietal, interspecific, and intergeneric, whereas intragenic hybridization is not a recognized category[cite: 2].",
  },
  {
    q_number: 20,
    q_order: 20,
    id: "rrb_group_d_02_02_2026_shift_2_q20",
    question_type: "mcq",
    subject_id: "general_science",
    question: "Bleaching powder is chemically formed by:",
    options: [
      "CaCl₂ reacting with O₂ gas",
      "CaCO₃ reacting with CO₂ gas",
      "Ca(OH)₂ reacting with Cl₂ gas",
      "NaOH reacting with HCl acid",
    ],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["chemistry", "chemical compounds", "bleaching powder"],
    solution:
      "Bleaching powder is manufactured by reacting dry slaked lime, Ca(OH)₂, with chlorine gas (Cl₂)[cite: 2].",
  },
  {
    q_number: 21,
    q_order: 21,
    id: "rrb_group_d_02_02_2026_shift_2_q21",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "Which process is used for heating metal oxides to extract metals like copper and silver?",
    options: ["Electrolysis", "Thermal Decomposition", "Roasting", "Smelting"],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["chemistry", "metallurgy", "extraction of metals"],
    solution:
      "Smelting is a metallurgical process that applies heat to a base metal ore in the presence of a reducing agent to extract the metal[cite: 2].",
  },
  {
    q_number: 22,
    q_order: 22,
    id: "rrb_group_d_02_02_2026_shift_2_q22",
    question_type: "mcq",
    subject_id: "general_science",
    question: "What is rancidity?",
    options: [
      "The process of preserving food by adding salt or sugar",
      "The process of food becoming stale due to drying",
      "The process of food decaying due to bacterial growth",
      "The process where fats and oils in food are oxidised, leading to changes in smell and taste",
    ],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["chemistry", "oxidation", "food preservation"],
    solution:
      "Rancidity refers to the aerial oxidation of fats and oils in food over time, which adversely alters their smell and taste[cite: 2].",
  },
  {
    q_number: 23,
    q_order: 23,
    id: "rrb_group_d_02_02_2026_shift_2_q23",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "What type of reproduction is involved when buds from the leaf margins of Bryophyllum develop into new plants?",
    options: [
      "Asexual reproduction by spores",
      "Asexual reproduction by vegetative propagation",
      "Sexual reproduction",
      "Budding through stem nodes",
    ],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["biology", "plant reproduction", "vegetative propagation"],
    solution:
      "Bryophyllum propagates through asexual reproduction by vegetative propagation using adventitious buds growing on its leaf margins[cite: 2].",
  },
  {
    q_number: 24,
    q_order: 24,
    id: "rrb_group_d_02_02_2026_shift_2_q24",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "Consider the following statements and select the correct option.  **Statement A:** Alcohols react with sodium to evolve hydrogen.  **Statement B:** No gas is evolved when sodium reacts with ethanol.",
    options: [
      "Both statements A and B are correct.",
      "Statement A is correct but B is incorrect.",
      "Both statements A and B are incorrect.",
      "Statement A is incorrect but B is correct.",
    ],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["chemistry", "organic chemistry", "alcohols"],
    solution:
      "Since ethanol is an alcohol, it does react with sodium to release hydrogen gas, making Statement B factually incorrect[cite: 2].",
  },
  {
    q_number: 25,
    q_order: 25,
    id: "rrb_group_d_02_02_2026_shift_2_q25",
    question_type: "mcq",
    subject_id: "general_science",
    question:
      "A force of 10 N acts on a body of mass 2 kg. The acceleration produced is:",
    options: ["20 m/s²", "10 m/s²", "2 m/s²", "5 m/s²"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["physics", "laws of motion", "acceleration"],
    solution:
      "Using Newton's Second Law (F = ma), acceleration is equal to Force divided by mass (10 N / 2 kg = 5 m/s²)[cite: 2].",
  },
  {
    q_number: 26,
    q_order: 26,
    id: "rrb_group_d_02_02_2026_shift_2_q26",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "A 300 m long train moving with a speed of 126 km/h crosses a platform in 24 seconds. A boy running in the same direction as the train crosses the same platform in 55 seconds. What is the speed of the boy in m/s?",
    options: ["7", "5", "8", "6"],
    correct_answer: "C",
    difficulty: "hard",
    tags: ["math", "time and distance", "trains"],
    solution:
      "By calculating the platform length and applying relative speed concepts, the running boy's speed is determined to be 8 m/s[cite: 2].",
  },
  {
    q_number: 27,
    q_order: 27,
    id: "rrb_group_d_02_02_2026_shift_2_q27",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Two successive increase of 40% each is by what percent more than two successive decrease of 40% each?",
    options: ["52 %", "50 %", "43 %", "48 %"],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["math", "percentages"],
    solution:
      "Two 40% increases yield a 96% overall increase, while two 40% decreases yield a 64% decrease; 96% is 50% larger than 64%[cite: 2].",
  },
  {
    q_number: 28,
    q_order: 28,
    id: "rrb_group_d_02_02_2026_shift_2_q28",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Pipes A and B can fill an empty cistern in 20 min and 35 min, respectively. Both Pipe A and Pipe B are opened together. After how much time should Pipe A be turned off so that the empty cistern is completely filled in a total of 28 min?",
    options: ["20 min", "4 min", "5 min", "10 min"],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["math", "time and work", "pipes and cisterns"],
    solution:
      "Evaluating the fractional work done by Pipe B over 28 minutes shows that Pipe A only needs to operate for 4 minutes to fill the rest of the cistern[cite: 2].",
  },
  {
    q_number: 29,
    q_order: 29,
    id: "rrb_group_d_02_02_2026_shift_2_q29",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Solve: $\\frac{(11)^3 - (10)^3}{(11)^2 + 11 \\times 10 + (10)^2}$",
    options: ["4", "3", "2", "1"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["math", "algebra", "simplification"],
    solution:
      "The given expression resolves perfectly using the algebraic identity for the difference of cubes, simplifying to 11 - 10 = 1[cite: 2].",
  },
  {
    q_number: 30,
    q_order: 30,
    id: "rrb_group_d_02_02_2026_shift_2_q30",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "A shopkeeper bought 20 kg of rice at ₹50 per kg and sold it at ₹45 per kg. What is his loss percentage?",
    options: ["13%", "11%", "10%", "12%"],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["math", "profit and loss"],
    solution:
      "A drop in price from ₹50 to ₹45 constitutes a loss of ₹5, which is exactly a 10% loss on the cost price[cite: 2].",
  },
  {
    q_number: 31,
    q_order: 31,
    id: "rrb_group_d_02_02_2026_shift_2_q31",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "What is the least number that should be added to 443 so that the number obtained is exactly divisible by 12, 5 and 6?",
    options: ["40", "41", "33", "37"],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["math", "number system", "LCM"],
    solution:
      "The LCM of 12, 5, and 6 is 60; the next multiple of 60 above 443 is 480, requiring an addition of 37[cite: 2].",
  },
  {
    q_number: 32,
    q_order: 32,
    id: "rrb_group_d_02_02_2026_shift_2_q32",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "What is the volume (in cm³) of a sphere having diameter 18 cm? (Use π = 3.1)",
    options: ["1807.2", "2504.6", "3013.2", "1506.6"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["math", "mensuration", "volume"],
    solution:
      "Applying the sphere volume formula V = 4/3 πr³ with a radius of 9 cm and π=3.1 yields 3013.2 cm³[cite: 2].",
  },
  {
    q_number: 33,
    q_order: 33,
    id: "rrb_group_d_02_02_2026_shift_2_q33",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The amount on a sum of ₹2,600 at 10% per annum compound interest, compounded annually, in 2 years will be:",
    options: ["₹3,146", "₹3,356", "₹3,269", "₹3,928"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["math", "compound interest"],
    solution:
      "Applying the compound interest formula to the principal of ₹2,600 over 2 years at 10% results in a total amount of ₹3,146[cite: 2].",
  },
  {
    q_number: 34,
    q_order: 34,
    id: "rrb_group_d_02_02_2026_shift_2_q34",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The expenditure of Sudha is 100% more than her savings. If her expenditure decreases by 4% and savings increase by 26%, then by what percentage does her income increase?",
    options: ["5%", "8%", "6%", "9%"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["math", "percentages", "income and expenditure"],
    solution:
      "Balancing the percentage changes in expenditure and savings against total income reveals an overall income increase of 6%[cite: 2].",
  },
  {
    q_number: 35,
    q_order: 35,
    id: "rrb_group_d_02_02_2026_shift_2_q35",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Train A departs from station X at 8:00 AM and travels towards station Y at a speed of 50 km/hr. Train B departs from station Y at 9:00 AM and travels towards station X at a speed of 60 km/hr. If the two trains meet at 9:45 AM, find one-fourth of the distance between stations X and Y (in km).",
    options: ["33.125", "33.225", "32.125", "33.175"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["math", "time and distance", "relative speed"],
    solution:
      "Calculating the individual distances covered by both trains until they meet at 9:45 AM, and dividing the total distance by four gives 33.125 km[cite: 2].",
  },
  {
    q_number: 36,
    q_order: 36,
    id: "rrb_group_d_02_02_2026_shift_2_q36",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Water flows through a horizontal cylindrical pipe of internal radius 3.5 cm at 2 m per second. If the pipe is always half full, then what is the volume of water (in litres) discharged in 5 minutes? (Use π = 22/7)",
    options: ["1455", "1275", "1155", "1045"],
    correct_answer: "C",
    difficulty: "hard",
    tags: ["math", "mensuration", "volume"],
    solution:
      "By multiplying the cross-sectional area of a half-full pipe by water velocity and time elapsed, the total discharged volume is 1155 litres[cite: 2].",
  },
  {
    q_number: 37,
    q_order: 37,
    id: "rrb_group_d_02_02_2026_shift_2_q37",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "If 30% of 10% of 2/3 of a number is 577, find the number.",
    options: ["32310", "28850", "32490", "30300"],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["math", "percentages", "equations"],
    solution:
      "Setting up the proportional percentage equation and isolating the unknown variable reveals the original number is 28850[cite: 2].",
  },
  {
    q_number: 38,
    q_order: 38,
    id: "rrb_group_d_02_02_2026_shift_2_q38",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "In a quadrilateral IJKL, ∠I = 35° and ∠J = 24°. The bisectors of ∠K and ∠L meet at Z. What is the measure of ∠LZK?",
    options: ["34°", "29.5°", "19.5°", "27°"],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["math", "geometry", "quadrilaterals"],
    solution:
      "Calculating the remaining interior angles of the quadrilateral and resolving the bisector triangle gives an angle of 29.5° for ∠LZK[cite: 2].",
  },
  {
    q_number: 39,
    q_order: 39,
    id: "rrb_group_d_02_02_2026_shift_2_q39",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "A bookstore sells 2 maths books and 3 science books for ₹1,980. It also sells 3 mathsbooks and 2 science books for ₹1,920. What is the total cost of one maths book and one science book?",
    options: ["₹800", "₹820", "₹760", "₹780"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["math", "linear equations"],
    solution:
      "Adding the two linear equations for the book purchases simplifies directly to the combined cost of one math and one science book as ₹780[cite: 2].",
  },
  {
    q_number: 40,
    q_order: 40,
    id: "rrb_group_d_02_02_2026_shift_2_q40",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "The number 77,792 is divisible by:",
    options: ["12", "13", "15", "14"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["math", "number system", "divisibility"],
    solution:
      "Performing division confirms that 77,792 leaves no remainder when divided by 13, establishing exact divisibility[cite: 2].",
  },
  {
    q_number: 41,
    q_order: 41,
    id: "rrb_group_d_02_02_2026_shift_2_q41",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "The arithmetic mean of the observations 31, 36, 83, 84, 93, 47, 17, 45 and 50 is:",
    options: ["47", "54", "48", "61"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["math", "statistics", "average"],
    solution:
      "The sum of the given numerical observations divided by their total count (9) produces an arithmetic mean of 54[cite: 2].",
  },
  {
    q_number: 42,
    q_order: 42,
    id: "rrb_group_d_02_02_2026_shift_2_q42",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "₹2,288 is divided among Pankaj, Meera, and Ashok in such a way that if ₹39, ₹47, and ₹40 are deducted from their respective shares, they have money in the ratio 17:15:14. Find the actual share of Meera.",
    options: ["₹752", "₹605", "₹805", "₹855"],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["math", "ratio and proportion"],
    solution:
      "By subtracting the deductions, applying the given ratio to the remainder, and restoring Meera's initial deduction, her actual share is ₹752[cite: 2].",
  },
  {
    q_number: 43,
    q_order: 43,
    id: "rrb_group_d_02_02_2026_shift_2_q43",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "If tan θ = √3, where θ is an acute angle, then what is the value of sec θ?",
    options: ["0.5", "3", "2", "1.5"],
    correct_answer: "C",
    difficulty: "easy",
    tags: ["math", "trigonometry"],
    solution:
      "An acute angle with a tangent of √3 is 60°, and the secant of 60° evaluates exactly to 2[cite: 2].",
  },
  {
    q_number: 44,
    q_order: 44,
    id: "rrb_group_d_02_02_2026_shift_2_q44",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "An uncle is currently six times as old as his nephew. In 20 years from now, he will be only twice as old. Find the nephew's current age.",
    options: ["15 years", "25 years", "30 years", "5 years"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["math", "problems on ages"],
    solution:
      "Solving the linear algebraic equation relating their current ages to their ages in 20 years shows the nephew's current age is 5 years[cite: 2].",
  },
  {
    q_number: 45,
    q_order: 45,
    id: "rrb_group_d_02_02_2026_shift_2_q45",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "Simplify: 18 − [6 − {4 − (8 − 6 − 3)}]",
    options: ["17", "9", "19", "16"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["math", "simplification", "BODMAS"],
    solution:
      "Following the BODMAS order of operations systematically reduces the nested brackets to a final simplified result of 17[cite: 2].",
  },
  {
    q_number: 46,
    q_order: 46,
    id: "rrb_group_d_02_02_2026_shift_2_q46",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "One pipe can fill a tank in 4 minutes while another pipe can empty the completely filled tank in 8 minutes. If both the pipes are opened together when the tank is empty, then how many minutes will it take to fill one-half of the tank?",
    options: ["8 minutes", "5 minutes", "9 minutes", "4 minutes"],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["math", "time and work", "pipes and cisterns"],
    solution:
      "Combining the rates of the filling and emptying pipes yields a net fill rate that takes 4 minutes to fill half the tank[cite: 2].",
  },
  {
    q_number: 47,
    q_order: 47,
    id: "rrb_group_d_02_02_2026_shift_2_q47",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "The average of the squares of the first 4 natural numbers is:",
    options: ["7.5", "9.5", "8.5", "6.5"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["math", "average", "number system"],
    solution:
      "The sum of the squares of the first four natural numbers (1, 4, 9, 16) is 30, making the average 7.5[cite: 2].",
  },
  {
    q_number: 48,
    q_order: 48,
    id: "rrb_group_d_02_02_2026_shift_2_q48",
    question_type: "mcq",
    subject_id: "mathematics",
    question: "If 63 : A :: A : 175, then find the positive value of A.",
    options: ["108", "103", "105", "104"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["math", "ratio and proportion"],
    solution:
      "Applying the rules of mathematical proportion reveals that A squared equals 11025, yielding a positive root of 105[cite: 2].",
  },
  {
    q_number: 49,
    q_order: 49,
    id: "rrb_group_d_02_02_2026_shift_2_q49",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "An agent sells a pan with a marked price of ₹6,420 at a discount of 20%. What is the selling price (in ₹) of the pan?",
    options: ["5,135", "5,138", "5,137", "5,136"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["math", "profit and loss", "discount"],
    solution:
      "A 20% discount applied to the marked price of ₹6,420 scales the cost down to a final selling price of ₹5,136[cite: 2].",
  },
  {
    q_number: 50,
    q_order: 50,
    id: "rrb_group_d_02_02_2026_shift_2_q50",
    question_type: "mcq",
    subject_id: "mathematics",
    question:
      "Find the effective price percentage of the marked price after three consecutive discounts of 20%, 5% and 21% (rounded off to two decimal places).",
    options: ["58.66%", "63.04%", "62.04%", "60.04%"],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["math", "percentages", "successive discount"],
    solution:
      "Sequentially applying multipliers for the three successive discounts (0.80 * 0.95 * 0.79) calculates a final effective price percentage of 60.04%[cite: 2].",
  },
  {
    q_number: 51,
    q_order: 51,
    id: "rrb_group_d_02_02_2026_shift_2_q51",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Meghnath starts from point M and drives 8 km towards North. He then takes a left turn, drives 3 km, turns right, and drives 5 km. He then takes a right turn and drives 3 km. Finally, he takes a right turn, drives 1 km, and stops at point P. How far (shortest distance) and towards which direction should he drive in order to reach point M again? (All turns are 90-degree turns only, unless specified.)",
    options: [
      "8 km towards East",
      "3 km towards North",
      "12 km towards South",
      "5 km towards East",
    ],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["reasoning", "direction sense"],
    solution:
      "Tracking the cardinal directions of Meghnath's drive plots his final point exactly 12 km North of his start; returning requires driving 12 km South[cite: 2].",
  },
  {
    q_number: 52,
    q_order: 52,
    id: "rrb_group_d_02_02_2026_shift_2_q52",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Which of the following letter-clusters will replace the question mark (?) in the given series to make it logically complete? \n\nODH, QFJ, SHL, UJN, ?",
    options: ["WLP", "WLQ", "WMQ", "WMP"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["reasoning", "letter series"],
    solution:
      "Each successive letter in the clusters shifts forward exactly two positions (+2) in the alphabet, logically concluding with WLP[cite: 2].",
  },
  {
    q_number: 53,
    q_order: 53,
    id: "rrb_group_d_02_02_2026_shift_2_q53",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "In a certain code language,\n\n A ± B means ‘A is the wife of B’, \nA * B means ‘A is the sister of B’, \nA ₹ B means ‘A is the father of B’ and \nA # B means ‘A is the brother of B’. \n\nHow is D related to O if 'D * R # A ± C ₹ O’?",
    options: ["Mother's sister", "Sister", "Mother", "Wife's sister"],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["reasoning", "blood relations"],
    solution:
      "Decoding the symbol relationships maps a family tree where D is the sister of O's mother, making D the mother's sister[cite: 2].",
  },
  {
    q_number: 54,
    q_order: 54,
    id: "rrb_group_d_02_02_2026_shift_2_q54",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "In a row of 51 people facing the north, Mahesh sits 18th from the right end. If Valli sits 22nd from the left end of the line, then how many people sit between Mahesh and Valli?",
    options: ["13", "14", "11", "12"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["reasoning", "ranking and order"],
    solution:
      "Calculating Mahesh's position from the left aligns both individuals on the same scale, revealing 11 people situated strictly between them[cite: 2].",
  },
  {
    q_number: 55,
    q_order: 55,
    id: "rrb_group_d_02_02_2026_shift_2_q55",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Each of the digits in the number 7483516 is arranged in ascending order from left to right. The position(s) of how many digits will remain unchanged as compared to that in the original number?",
    options: ["None", "Two", "One", "Three"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["reasoning", "alphanumeric series"],
    solution:
      "When comparing the original number to its digits sorted in ascending sequence, no individual digit retains its original position[cite: 2].",
  },
  {
    q_number: 56,
    q_order: 56,
    id: "rrb_group_d_02_02_2026_shift_2_q56",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "This question is based on the five, three-digit numbers given below. \n\n(Left) 496 357 256 547 413 (Right) \n\n(Example- 697 – First digit = 6, second digit = 9 and third digit = 7) \n\n(NOTE - All operations to be done from left to right.) \n\nWhat will be the resultant if the second digit of the second highest number is added to the third digit of the lowest number?",
    options: ["15", "13", "14", "12"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["reasoning", "number puzzle"],
    solution:
      "Extracting the specific digits as instructed—the second digit of 496 (9) and third digit of 256 (6)—yields a sum of 15[cite: 2].",
  },
  {
    q_number: 57,
    q_order: 57,
    id: "rrb_group_d_02_02_2026_shift_2_q57",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "DWXK is related to LEFS in a certain way based on the English alphabetical order. In the same way, JCDQ is related to RKLY. To which of the given options is HABO related, following the same logic?",
    options: ["PIOL", "PIJW", "PDER", "PJWE"],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["reasoning", "alphabet analogy"],
    solution:
      "The analogical pattern applies a consistent +8 forward alphabetical shift to every letter in the cluster, turning HABO into PIJW[cite: 2].",
  },
  {
    q_number: 58,
    q_order: 58,
    id: "rrb_group_d_02_02_2026_shift_2_q58",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Based on the English alphabetical order, three of the following four letter-clusters are alike in a certain way and thus form a group. Which is the letter-cluster that does NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their positions in the letter-cluster.)",
    options: ["TRO", "SPN", "WTR", "BYW"],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["reasoning", "classification"],
    solution:
      "While most options follow a uniform -3, -2 positional reverse shift, TRO follows a -2, -3 sequence, marking it as the odd cluster out[cite: 2].",
  },
  {
    q_number: 59,
    q_order: 59,
    id: "rrb_group_d_02_02_2026_shift_2_q59",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "If ‘A’ stands for ‘÷’, ‘B’ stands for ‘×’, ‘C’ stands for ‘+’ and ‘D’ stands for ‘−’, what will come in place of the question mark (?) in the following equation? \n\n42 B 3 D 70 A 2 C 9 B 4 D (36 A 6) B 3 = ?",
    options: ["81", "123", "97", "109"],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["reasoning", "mathematical operations"],
    solution:
      "Replacing letters with their corresponding mathematical operators and applying standard BODMAS rules yields a result of 109[cite: 2].",
  },
  {
    q_number: 60,
    q_order: 60,
    id: "rrb_group_d_02_02_2026_shift_2_q60",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Mayank starts from Point A and drives 47 km towards the north. He then takes a right turn, drives 48 km, turns right and drives 51 km. He then takes a right turn and drives 56 km. He takes a final right turn, drives 4 km and stops at Point P. How far (shortest distance) and towards which direction should he drive in order to reach Point A again? (All turns are 90-degree turns only unless specified.)",
    options: [
      "5 km to the east",
      "8 km to the east",
      "6 km to the east",
      "7 km to the west",
    ],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["reasoning", "direction sense"],
    solution:
      "Tracing the coordinate path reveals Point P is positioned 8 km directly West of Point A, requiring an 8 km Eastward drive to return[cite: 2].",
  },
  {
    q_number: 61,
    q_order: 61,
    id: "rrb_group_d_02_02_2026_shift_2_q61",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "In a certain code language, OGAR is coded as 123 and ZAPQ is coded as 180. What is the code for WVDL in that language?",
    options: ["183", "180", "177", "172"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["reasoning", "coding-decoding"],
    solution:
      "The numerical code is derived by summing the reverse alphabetical positions of the letters and manipulating them, producing 183 for WVDL[cite: 2].",
  },
  {
    q_number: 62,
    q_order: 62,
    id: "rrb_group_d_02_02_2026_shift_2_q62",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Refer to the following number, symbol series and answer the question. (All numbers are single-digit numbers only). \n\n(Left) 3 % & @ 1 7 $ 5 @ 2 & 6 % Ω 4 @ 9 * £ 5 (Right) \n\nIf all the symbols are dropped from the series, which of the following will be fifth from the right?",
    options: ["7", "2", "6", "5"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["reasoning", "alphanumeric series"],
    solution:
      "Filtering out all non-numeric characters from the series leaves a pure number sequence where the fifth digit from the right is 2[cite: 2].",
  },
  {
    q_number: 63,
    q_order: 63,
    id: "rrb_group_d_02_02_2026_shift_2_q63",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Refer to the following letter series and answer the question that follows. Counting to be done from left to right only. \n\n(Left) R B M Y A C T F K W N J Z Q L X O P E D H V (Right) \n\nHow many letters are immediately followed by vowels in the series?",
    options: ["Four", "Five", "Three", "Six"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["reasoning", "letter series"],
    solution:
      "Scanning the sequence from left to right identifies exactly three letters (Y, X, P) that are immediately followed by a vowel[cite: 2].",
  },
  {
    q_number: 64,
    q_order: 64,
    id: "rrb_group_d_02_02_2026_shift_2_q64",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Read the given statements and conclusions carefully. You have to take the given statements to be true even if they seem to be at variance from commonly known facts. You have to decide which conclusion(s) logically follow(s) from the given statements. \n\n**Statements:** \nAll hotels are restaurants. \nAll restaurants are cafes. \nSome restaurants are bars. \n\n**Conclusions:** \n(I): Some cafes are bars. \n(II): Some hotels are bars.",
    options: [
      "Only conclusion (II) follows",
      "Neither conclusion (I) nor (II) follows",
      "Both conclusions (I) and (II) follow",
      "Only conclusion (I) follows",
    ],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["reasoning", "syllogism"],
    solution:
      "Logical deduction of the given syllogism confirms that some cafes are indeed bars, making only conclusion I logically valid[cite: 2].",
  },
  {
    q_number: 65,
    q_order: 65,
    id: "rrb_group_d_02_02_2026_shift_2_q65",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Seven people, A, B, C, D, E, F and G, are sitting in a row, facing north. Only 2 people sit to the left of B. Only 3 people sit between C and F, neither of whom sits at the extreme ends. D sits immediately to the right of E. A sits immediately to the left of C. \nHow many people sit to the right of C?",
    options: ["2", "4", "3", "5"],
    correct_answer: "D",
    difficulty: "hard",
    tags: ["reasoning", "seating arrangement"],
    solution:
      "Using all positional constraints forms a singular valid seating arrangement where exactly 5 people are seated to the right of person C[cite: 2].",
  },
  {
    q_number: 66,
    q_order: 66,
    id: "rrb_group_d_02_02_2026_shift_2_q66",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Arvind ranked 15th from the top and 10th from the bottom in his class. How many students are there in the class?",
    options: ["25", "24", "26", "23"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["reasoning", "ranking"],
    solution:
      "Combining the subject's top and bottom ranks and adjusting for double-counting (15 + 10 - 1) gives a total of 24 students[cite: 2].",
  },
  {
    q_number: 67,
    q_order: 67,
    id: "rrb_group_d_02_02_2026_shift_2_q67",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "This question is based on the five, three-digit numbers given below. \n\n(Left) 826, 117, 681, 964, 529 (Right) \n\n(Example: 697 – First digit = 6, second digit = 9 and third digit = 7) \n\nNote: All operations to be done from left to right. \n\nWhat will be the resultant if the third digit of the highest number is added to the second digit of the lowest number?",
    options: ["13", "7", "11", "5"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["reasoning", "number puzzle"],
    solution:
      "Isolating the specified digits from the designated numbers and adding them together mathematically yields a final result of 5[cite: 2].",
  },
  {
    q_number: 68,
    q_order: 68,
    id: "rrb_group_d_02_02_2026_shift_2_q68",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Based on the English alphabetical order, three of the following four letter-clusters are alike in a certain way and thus form a group. Which letter-cluster DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["PLM", "JFG", "XTV", "EAB"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["reasoning", "classification"],
    solution:
      "Unlike the other options which share a sequential structure relative to the alphabet, the cluster XTV breaks the pattern and forms the odd one out[cite: 2].",
  },
  {
    q_number: 69,
    q_order: 69,
    id: "rrb_group_d_02_02_2026_shift_2_q69",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Seven people, E, F, G, H, I, J and K are sitting in a straight row, facing north. Only four people sit to the left of J. Only three people sit between J and E. K sits second to the left of F. H is an immediate neighbour of G and J. Who sits second to the left of J?",
    options: ["I", "K", "F", "G"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["reasoning", "seating arrangement"],
    solution:
      "Applying the relative linear seating constraints positions person I precisely second to the left of person J[cite: 2].",
  },
  {
    q_number: 70,
    q_order: 70,
    id: "rrb_group_d_02_02_2026_shift_2_q70",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "DINS is related to GLQV in a certain way based on the English alphabetical order. In the same way, HMRW is related to KPUZ. To which of the given options is BGLQ related, following the same logic?",
    options: ["DHOS", "EJOT", "CHKP", "CIOS"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["reasoning", "alphabet analogy"],
    solution:
      "The analogy executes a consistent +3 shift on each letter of the base cluster, transforming BGLQ into EJOT[cite: 2].",
  },
  {
    q_number: 71,
    q_order: 71,
    id: "rrb_group_d_02_02_2026_shift_2_q71",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "What will come in place of the question mark (?) in the following equation, if ‘+’ and ‘−’ are interchanged and ‘×’ and ‘÷’ are interchanged? \n\n10 ÷ 2 + 21 × 7 − 8 = ? + 5",
    options: ["25", "22", "30", "28"],
    correct_answer: "C",
    difficulty: "hard",
    tags: ["reasoning", "mathematical operations"],
    solution:
      "Interchanging the provided mathematical signs modifies the equation so that simplifying it isolates the question mark's value as 30[cite: 2].",
  },
  {
    q_number: 72,
    q_order: 72,
    id: "rrb_group_d_02_02_2026_shift_2_q72",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statements. \n\n**Statements:** \nAll models are actors. \nSome actors are directors. \nAll directors are producers. \n\n**Conclusion I:** Some actors are producers. \n**Conclusion II:** All models are directors.",
    options: [
      "Both Conclusions I and II follow.",
      "Neither Conclusion I nor II follows.",
      "Only Conclusion II follows.",
      "Only Conclusion I follows.",
    ],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["reasoning", "syllogism"],
    solution:
      "The nested relationships between actors, directors, and producers logically guarantee that some actors must also be producers[cite: 2].",
  },
  {
    q_number: 73,
    q_order: 73,
    id: "rrb_group_d_02_02_2026_shift_2_q73",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Which of the following letter-number clusters will replace the question mark (?) in the given series to make it logically complete? \n\nDEA 48 CDZ 55 BCY 62 ABX 69 ?",
    options: ["ZZV 75", "ZBV 76", "ZAW 76", "ZIS 75"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["reasoning", "alphanumeric series"],
    solution:
      "The pattern combines a -1 alphabetical shift for all letters with a +7 numerical increase, logically advancing the sequence to ZAW 76[cite: 2].",
  },
  {
    q_number: 74,
    q_order: 74,
    id: "rrb_group_d_02_02_2026_shift_2_q74",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "In a certain code language, ‘lets move on’ is coded as ‘rk ts jn’ and ‘move on the’ is coded as ‘pl jn ts’. How is ‘lets’ coded in that language?",
    options: ["jn", "ts", "rk", "pl"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["reasoning", "coding-decoding"],
    solution:
      "By isolating the common phrase 'move on' between both statements, the remaining word 'lets' logically corresponds to the code 'rk'[cite: 2].",
  },
  {
    q_number: 75,
    q_order: 75,
    id: "rrb_group_d_02_02_2026_shift_2_q75",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Select the set in which the numbers are related in the same way as are the numbers of the following sets. \n(NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into their constituent digits. E.g. 13 – Operations on 13 such as adding to/subtracting from/multiplying with 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.) \n\n(9, 25, 17) \n(13, 33, 25)",
    options: ["(14, 35, 27)", "(8, 9, 1)", "(15, 37, 45)", "(11, 29, 38)"],
    correct_answer: "A",
    difficulty: "hard",
    tags: ["reasoning", "number series and analogy"],
    solution:
      "The specific mathematical relationship linking the outer numbers to the middle element demonstrates that (14, 35, 27) follows identical logic[cite: 2].",
  },
  {
    q_number: 76,
    q_order: 76,
    id: "rrb_group_d_02_02_2026_shift_2_q76",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "What should come in place of ? in the given series? 84 85 87 91 99 ?",
    options: ["115", "117", "114", "116"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["reasoning", "number series"],
    solution:
      "The series escalates by increasing powers of two (1, 2, 4, 8, 16), which adds 16 to 99 to yield 115[cite: 2].",
  },
  {
    q_number: 77,
    q_order: 77,
    id: "rrb_group_d_02_02_2026_shift_2_q77",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Eight friends, Aman, Babu, Chotu, Deepu, Ehsan, Farookh, Guna, and Hari, are sitting around a circular table facing the centre. Deepu is second to the left of Farookh. Deepu is third to the right of Hari. Aman is second to the right of Farookh. Chotu is second to the right of Babu. Farookh is third to the right of Babu. Guna is not an immediate neighbour of Farookh. Who is second to the right of Aman?",
    options: ["Deepu", "Chotu", "Ehsan", "Guna"],
    correct_answer: "D",
    difficulty: "hard",
    tags: ["reasoning", "seating arrangement"],
    solution:
      "Piecing together the circular directional clues assigns specific seats to everyone, confirming Guna sits second to the right of Aman[cite: 2].",
  },
  {
    q_number: 78,
    q_order: 78,
    id: "rrb_group_d_02_02_2026_shift_2_q78",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "Select the pair which follows the same pattern as that followed by the two pairs given below. Both pairs follow the same pattern.\n\nMKO−KIM \nRPT−PNR",
    options: ["FDH−DBF", "FCF−DBF", "FDH−CBE", "FCF−CAE"],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["reasoning", "alphabet analogy"],
    solution:
      "The structural manipulation pattern reverses the outer letters and adjusts the middle character, logic perfectly mirrored by the pair FDH-DBF[cite: 2].",
  },
  {
    q_number: 79,
    q_order: 79,
    id: "rrb_group_d_02_02_2026_shift_2_q79",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "What should come in place of the question mark (?) in the given series? \n1 2 10 ? 101 226",
    options: ["40", "19", "37", "30"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["reasoning", "number series"],
    solution:
      "The numeric sequence incorporates consecutive cubes as differences, fitting 37 seamlessly into the pattern to bridge the missing gap[cite: 2].",
  },
  {
    q_number: 80,
    q_order: 80,
    id: "rrb_group_d_02_02_2026_shift_2_q80",
    question_type: "mcq",
    subject_id: "general_intelligence_and_reasoning",
    question:
      "What should come in place of the question mark (?) in the given series? \n\n129 143 154 168 179 ?",
    options: ["193", "189", "191", "195"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["reasoning", "number series"],
    solution:
      "The logical sequence progresses by applying an alternating or digit-sum difference logic, producing 193 as the next sequential term[cite: 2].",
  },
  {
    q_number: 81,
    q_order: 81,
    id: "rrb_group_d_02_02_2026_shift_2_q81",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "The improved SHe-Box portal announced by Uttar Pradesh in May 2025 supports which gender at workplaces?",
    options: ["Women", "LGBTQ+", "Men", "Transgender persons"],
    correct_answer: "A",
    difficulty: "easy",
    tags: ["general_awareness", "current_affairs", "government schemes"],
    solution:
      "The SHe-Box portal is a dedicated mechanism introduced specifically to support Women facing workplace harassment[cite: 2].",
  },
  {
    q_number: 82,
    q_order: 82,
    id: "rrb_group_d_02_02_2026_shift_2_q82",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "For balancing economic growth with environmental protection, the government of Uttarakhand in October 2025 launched which of the following?",
    options: [
      "Five-point policy",
      "Seven-point policy",
      "Nine-point policy",
      "Eight-point policy",
    ],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["general_awareness", "environment", "state policies"],
    solution:
      "The Uttarakhand state government proactively adopted a Nine-point policy intended to balance ecological conservation with sustainable economic growth[cite: 2].",
  },
  {
    q_number: 83,
    q_order: 83,
    id: "rrb_group_d_02_02_2026_shift_2_q83",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "As announced in the Union Budget 2025-26, which among the following initiatives aims to mobilise ₹10 lakh crore by 2030?",
    options: [
      "Swachh Bharat",
      "Postal Life Insurance (PLI) Scheme",
      "Second Asset Monetisation Plan",
      "National Monetisation Pipeline",
    ],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["general_awareness", "economy", "budget"],
    solution:
      "Detailed in the Union Budget, the Second Asset Monetisation Plan outlines strategies to mobilize massive capital scaling to ₹10 lakh crore by 2030[cite: 2].",
  },
  {
    q_number: 84,
    q_order: 84,
    id: "rrb_group_d_02_02_2026_shift_2_q84",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "Which female footballer received the 'International Player of the Year' at the Women’s Football Awards, 2025?",
    options: [
      "Vivianne Miedema",
      "Sam Kerr",
      "Alexia Putellas",
      "Ada Hegerberg",
    ],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["general_awareness", "sports", "awards"],
    solution:
      "Spanish football star Alexia Putellas was honored with the International Player of the Year accolade for her exemplary sporting achievements[cite: 2].",
  },
  {
    q_number: 85,
    q_order: 85,
    id: "rrb_group_d_02_02_2026_shift_2_q85",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "How many total medals did India win at the 2025 Asian Youth Games held in Manama, Bahrain?",
    options: ["36", "54", "48", "42"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["general_awareness", "sports"],
    solution:
      "India’s athletic contingent displayed strong international performance by securing a total of 48 medals during the 2025 Asian Youth Games in Bahrain[cite: 2].",
  },
  {
    q_number: 86,
    q_order: 86,
    id: "rrb_group_d_02_02_2026_shift_2_q86",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "Which Ministry received ₹3,794 crore in the Union Budget, 2025-2026, allocations?",
    options: [
      "Ministry of Education",
      "Ministry of Youth Affairs and Sports",
      "Ministry of Health",
      "Ministry of Tourism",
    ],
    correct_answer: "B",
    difficulty: "hard",
    tags: ["general_awareness", "budget"],
    solution:
      "The Ministry of Youth Affairs and Sports received a dedicated budget allocation of ₹3,794 crore to bolster the nation's sporting ecosystem[cite: 2].",
  },
  {
    q_number: 87,
    q_order: 87,
    id: "rrb_group_d_02_02_2026_shift_2_q87",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "Which among the following countries was visited by the Prime Minister of India in June 2025?",
    options: ["New Zealand", "Brazil", "Bangladesh", "Croatia"],
    correct_answer: "D",
    difficulty: "medium",
    tags: ["general_awareness", "international_relations"],
    solution:
      "As part of bilateral diplomatic efforts, the Prime Minister of India officially visited Croatia in June 2025[cite: 2].",
  },
  {
    q_number: 88,
    q_order: 88,
    id: "rrb_group_d_02_02_2026_shift_2_q88",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "What was India’s extreme poverty rate in 2022-23 as per World Bank’s June 2025 report?",
    options: ["10.5%", "2.3%", "7.3%", "5.3%"],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["general_awareness", "economy", "reports"],
    solution:
      "According to the World Bank's June 2025 economic review, India's extreme poverty rate successfully declined to just 2.3%[cite: 2].",
  },
  {
    q_number: 89,
    q_order: 89,
    id: "rrb_group_d_02_02_2026_shift_2_q89",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "Who among the following received the prestigious 2024 Vigyan Ratna award?",
    options: [
      "Satyajit Rath",
      "Govindarajan Padmanabhan",
      "Gagandeep Kang",
      "Chandrima Shaha",
    ],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["general_awareness", "awards", "science"],
    solution:
      "Esteemed researcher Govindarajan Padmanabhan was awarded the Vigyan Ratna for his extensive and impactful lifetime contributions to science[cite: 2].",
  },
  {
    q_number: 90,
    q_order: 90,
    id: "rrb_group_d_02_02_2026_shift_2_q90",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "Which state secured second position, with a score of 74.24%, in the effective management practices followed in the National Parks (NP) and Protected Areas (PA) carried out by the Union Ministry of Environment, Forest and Climate Change for 2020- 2025?",
    options: ["Gujarat", "Karnataka", "Punjab", "Himachal Pradesh"],
    correct_answer: "B",
    difficulty: "medium",
    tags: ["general_awareness", "environment"],
    solution:
      "Karnataka attained the second rank nationally based on its robust Management Effectiveness Evaluation scores for managing protected biodiversity zones[cite: 2].",
  },
  {
    q_number: 91,
    q_order: 91,
    id: "rrb_group_d_02_02_2026_shift_2_q91",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question: "Who wrote the book 'The Chola Tigers: Avengers of Somnath'?",
    options: [
      "Arundhati Roy",
      "Natwar Singh",
      "Amish Tripathi",
      "Manorama Mishra",
    ],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["general_awareness", "books and authors"],
    solution:
      "Author Amish Tripathi penned the historical fiction novel 'The Chola Tigers: Avengers of Somnath', infusing Indian heritage with storytelling[cite: 2].",
  },
  {
    q_number: 92,
    q_order: 92,
    id: "rrb_group_d_02_02_2026_shift_2_q92",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "The Indian contingent participating in the Joint Military Exercise MITRA SHAKTI-2025 is mainly represented by which regiment of the Indian Army?",
    options: [
      "Rajput Regiment",
      "Kumaon Regiment",
      "Sikh Regiment",
      "Gorkha Regiment",
    ],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["general_awareness", "defense", "military exercises"],
    solution:
      "The Rajput Regiment played a pivotal representative role for the Indian Army during the MITRA SHAKTI-2025 joint military exercise[cite: 2].",
  },
  {
    q_number: 93,
    q_order: 93,
    id: "rrb_group_d_02_02_2026_shift_2_q93",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "Who won the ICC World Test Championship (WTC) Final held in June 2025 at Lord’s by defeating Australia by 5 wickets to claim their first WTC title?",
    options: ["South Africa", "England", "New Zealand", "India"],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["general_awareness", "sports", "cricket"],
    solution:
      "The South African cricket team captured their inaugural ICC World Test Championship by successfully defeating Australia in the Lord's final[cite: 2].",
  },
  {
    q_number: 94,
    q_order: 94,
    id: "rrb_group_d_02_02_2026_shift_2_q94",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "What is the projected global GDP growth rate for 2025, as stated in IMF’s January World Economic Outlook Update?",
    options: ["3.3%", "2.8%", "4.2%", "3.7%"],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["general_awareness", "economy", "global_indices"],
    solution:
      "The International Monetary Fund's early-year global update projected a worldwide economic growth rate stabilizing around 3.3% for 2025[cite: 2].",
  },
  {
    q_number: 95,
    q_order: 95,
    id: "rrb_group_d_02_02_2026_shift_2_q95",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "In December 2025, which of the following African countries approved an agreement allowing Russia to establish its first naval base on the African continent?",
    options: ["Sudan", "Ethiopia", "South Africa", "Algeria"],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["general_awareness", "international_relations", "defense"],
    solution:
      "In a major geopolitical maneuver, Sudan formally approved treaties enabling the establishment of Russia's first naval base on the African continent[cite: 2].",
  },
  {
    q_number: 96,
    q_order: 96,
    id: "rrb_group_d_02_02_2026_shift_2_q96",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "In IPL 2025, who became the first Indian to score 1000 runs against four IPL teams?",
    options: ["Rohit Sharma", "Suresh Raina", "Virat Kohli", "Shikhar Dhawan"],
    correct_answer: "C",
    difficulty: "medium",
    tags: ["general_awareness", "sports", "cricket"],
    solution:
      "Virat Kohli cemented a historic IPL record by becoming the first Indian batter to cross the 1000-run threshold against four different franchises[cite: 2].",
  },
  {
    q_number: 97,
    q_order: 97,
    id: "rrb_group_d_02_02_2026_shift_2_q97",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "As per the Union Budget 2025–26, a Makhana board will be established for boosting production and marketing of Makhana in which of the following states?",
    options: ["Assam", "Bihar", "Uttarakhand", "Jharkhand"],
    correct_answer: "B",
    difficulty: "easy",
    tags: ["general_awareness", "agriculture", "state_affairs"],
    solution:
      "Acknowledging regional agricultural dominance, the central government mandated the creation of a specialized Makhana board in Bihar[cite: 2].",
  },
  {
    q_number: 98,
    q_order: 98,
    id: "rrb_group_d_02_02_2026_shift_2_q98",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "During which major national event in November 2025 did the government unveil the Dumpsite Remediation Accelerator Programme (DRAP) to accelerate legacy waste cleanup across urban India?",
    options: [
      "India Sanitation Conclave 2025",
      "Swachhata Pakhwada 2025",
      "National Urban Conclave 2025",
      "National Environment Summit 2025",
    ],
    correct_answer: "C",
    difficulty: "hard",
    tags: ["general_awareness", "environment", "urban_development"],
    solution:
      "The Dumpsite Remediation Accelerator Programme was prominently introduced at the National Urban Conclave 2025 to tackle chronic urban waste challenges[cite: 2].",
  },
  {
    q_number: 99,
    q_order: 99,
    id: "rrb_group_d_02_02_2026_shift_2_q99",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "In May 2025, which Indian city mandated anti-smog guns at buildings above 3,000 square metres?",
    options: ["Mumbai", "Kolkata", "Chennai", "Delhi"],
    correct_answer: "D",
    difficulty: "easy",
    tags: ["general_awareness", "environment", "state_affairs"],
    solution:
      "To directly combat hazardous localized air quality, the Delhi government strictly mandated anti-smog guns on major construction sites over 3,000 square meters[cite: 2].",
  },
  {
    q_number: 100,
    q_order: 100,
    id: "rrb_group_d_02_02_2026_shift_2_q100",
    question_type: "mcq",
    subject_id: "general_awareness_and_current_affairs",
    question:
      "Which of the following organisations released the second edition of the draft of the National Essential Diagnostics List (NEDL) in January 2025?",
    options: [
      "The Indian Council of Medical Research",
      "Council of Scientific & Industrial Research",
      "Department of Biotechnology",
      "Office of the Principal Scientific Adviser",
    ],
    correct_answer: "A",
    difficulty: "medium",
    tags: ["general_awareness", "health", "national_agencies"],
    solution:
      "The Indian Council of Medical Research published the comprehensive second edition of the National Essential Diagnostics List to improve testing access[cite: 2].",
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
