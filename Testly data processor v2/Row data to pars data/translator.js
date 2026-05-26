// const SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec"; // Put your URL here

const fs = require("fs");

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec";

const myQuestions = [
  {
    q_number: 1,
    q_order: 1,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q1",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "Select the set in which the numbers are related in the same way as are the numbers of the following sets. \n\n(NOTE : Operations should be performed on the whole numbers, without breaking down the numbers into its constituent digits. E.g. 13 – Operations on 13 such as adding / subtracting /multiplying etc. to 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed) \n\n(156,12,13) \n(126,14,9)",
    options: ["(196,15,13)", "(240,45,5)", "(198,24,8)", "(176,16,11)"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "easy",
    tags: ["Analogy", "Number Puzzle"],
    solution:
      "The pattern is that the product of the second and third numbers equals the first number. For (156, 12, 13), 12 × 13 = 156[cite: 1]. For (126, 14, 9), 14 × 9 = 126[cite: 1]. Following this logic, for the correct option (176, 16, 11), 16 × 11 = 176[cite: 1].",
  },
  {
    q_number: 2,
    q_order: 2,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q2",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "A question is followed by two statements numbered (I) and (II). You have to decide whether the data provided in the statements are sufficient to answer the question. Read both the statements and select the most appropriate answer. \n\n**Question:** \nAmong 5 poles, I, L, O, M and D each having a different height, which pole is the tallest? \n\n**Statements:** \n(I) O is shorter than D. \n(II) M is taller than D",
    options: [
      "Data in statement I alone is sufficient to Answer the question while data in statement II is not.",
      "Data in both statements I and II together are not sufficient to Answer the question.",
      "Data in both statements I and II together (and not statement I alone or statement II alone) are sufficient to Answer the question.",
      "Data in statement II alone is sufficient to Answer the question while data in statement I is not.",
    ],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Data Sufficiency", "Ranking"],
    solution:
      "To find the tallest pole among I, L, O, M, and D [cite: 4]: Statement (I) states O is shorter than D[cite: 5]. Statement (II) states M is taller than D[cite: 5]. Combining both, we get O < D < M. However, the heights of poles I and L are not given in either statement. Therefore, even combining both statements, we cannot determine the tallest pole[cite: 5].",
  },
  {
    q_number: 3,
    q_order: 3,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q3",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "Each of A, C, I, M, O, Q and W has an exam on a different day of a week starting from Monday and ending on Sunday of the same week. \nM has an exam on Thursday. Exactly 4 people have their exams between O and A, neither of whom has an exam on Sunday. Q has an exam immediately before C. I does not have an exam on Friday. O does not have an exam after C. \n\nHow many people have exams after A?",
    options: ["2", "3", "1", "4"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "hard",
    tags: ["Puzzle", "Scheduling"],
    solution:
      "M has an exam on Thursday[cite: 7]. Since 4 people have exams between O and A and neither is on Sunday, O and A must be on Monday and Saturday[cite: 7]. O cannot be after C, so O is on Monday and A is on Saturday[cite: 9]. Q is immediately before C, so they must occupy Tuesday and Wednesday[cite: 8]. I doesn't have an exam on Friday, so I is on Sunday[cite: 8]. This leaves W for Friday. The final order is: O, Q, C, M, W, A, I. After A (Saturday), only 1 person (I) has an exam[cite: 9].",
  },
  {
    q_number: 4,
    q_order: 4,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q4",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "A, B, C, D, E, F and G are sitting around a circular table, facing the centre. F sits third to the left of A. C sits second to the left of D. Only A sits between E and C. B is not an immediate neighbour of F. \n\nHow many people sit between D and E when counted from the right of E?",
    options: ["4", "1", "2", "3"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "hard",
    tags: ["Seating Arrangement"],
    solution:
      "F sits 3rd left of A[cite: 10]. C is 2nd left of D[cite: 10]. A sits between E and C[cite: 10]. B is not a neighbor of F[cite: 10]. Assuming the arrangement is counter-clockwise for left: Place A at position 1. F is at 4. E and C are adjacent to A. If C is at 2, D is at 8 (not possible in 7 people). If C is at 7 (right of A), D is at 2. E is at 2 (left of A). The clockwise seating arrangement from E is E, A, C, B, D, F, G. Evaluating the relative positions, when counting from the right of E, there are exactly 3 people sitting between D and E[cite: 10].",
  },
  {
    q_number: 5,
    q_order: 5,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q5",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "Based on the English alphabetical order, three of the following four letter-clusters are alike in a certain way and thus form a group. Which letter-cluster DOES NOT belong to that group? (Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["GKN", "TXA", "LOS", "OSV"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "easy",
    tags: ["Classification", "Letter Cluster"],
    solution:
      "Checking the alphabetical positional differences: G(+4)=K(+3)=N[cite: 12]. T(+4)=X(+3)=A[cite: 12]. O(+4)=S(+3)=V[cite: 12]. All these follow a +4, +3 pattern. However, L(+3)=O(+4)=S follows a +3, +4 pattern, making LOS the odd one out[cite: 12].",
  },
  {
    q_number: 6,
    q_order: 6,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q6",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "Select the set in which the numbers are related in the same way as are the numbers of the given sets. \n\n(NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into their constituent digits. E.g. 13 – Operations on 13 such as adding to/subtracting from/multiplying with 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.) \n\n(29, 116, 348) \n(22, 88, 264)",
    options: [
      "(17, 68, 204)",
      "(15, 60, 120)",
      "(26, 104, 332)",
      "(21, 94, 252)",
    ],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "easy",
    tags: ["Analogy", "Number Series"],
    solution:
      "The pattern followed by the numbers is: First number × 4 = Second number, and Second number × 3 = Third number. For (29, 116, 348): 29 × 4 = 116, 116 × 3 = 348[cite: 13]. Applying this to option A: 17 × 4 = 68, 68 × 3 = 204[cite: 13].",
  },
  {
    q_number: 7,
    q_order: 7,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q7",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "Refer to the following number, symbol series and answer the question that follows. Counting to be done from left to right only. All numbers are single-digit numbers. \n\n(Left) ? + > * 1 + 7 & ^ 1 ^ 7 2 8 ? & > # ? 4 @ (Right) \n\nHow many such numbers are there, each of which is immediately preceded by another number and also immediately followed by a symbol?",
    options: ["One", "Four", "Three", "Two"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Alphanumeric Series"],
    solution:
      "The question requires finding a number that is immediately preceded by another number and immediately followed by a symbol [cite: 17] (Pattern: Number - Number - Symbol). Looking at the sequence '7 2 8 ?', the number '8' is preceded by '2' and followed by '?'[cite: 16]. Thus, there is only one such number[cite: 17].",
  },
  {
    q_number: 8,
    q_order: 8,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q8",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "This question is based on the five, three-digit numbers given below. \n\n(Left) 627 458 347 491 567 (Right) \n\n(Example- 697 – First digit = 6, second digit = 9 and third digit = 7) \n\nWhat will be the resultant if the second digit of the second highest number is added to the third digit of the lowest number?",
    options: ["12", "13", "11", "14"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Number System"],
    solution:
      "Arranging the given numbers in ascending order: 347, 458, 491, 567, 627[cite: 18]. The second highest number is 567, and its second digit is 6. The lowest number is 347, and its third digit is 7[cite: 18]. Adding these two digits gives 6 + 7 = 13[cite: 18].",
  },
  {
    q_number: 9,
    q_order: 9,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q9",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "What should come in place of the question mark (?) in the given series based on the English alphabetical order? \n\nHBU NHA TNG ZTM ?",
    options: ["FDR", "FXS", "FZS", "FSE"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "easy",
    tags: ["Letter Series"],
    solution:
      "The letters in the series shift forward by 6 positions in the English alphabet for each subsequent term[cite: 19]. First letter: H(+6)=N(+6)=T(+6)=Z(+6)=F[cite: 19]. Second letter: B(+6)=H(+6)=N(+6)=T(+6)=Z[cite: 19]. Third letter: U(+6)=A(+6)=G(+6)=M(+6)=S[cite: 19]. Combining these gives 'FZS'[cite: 19].",
  },
  {
    q_number: 10,
    q_order: 10,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q10",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "Refer to the following letter series and answer the question that follows. Counting to be done from left to right only. \n\n(Left) W U G E K L T Q J W U J V E S C V K J T C (Right) \n\nHow many such vowels are there, each of which is immediately preceded by a vowel and also immediately followed by a consonant?",
    options: ["More than three", "Two", "None", "One"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Letter Series"],
    solution:
      "The question asks for a vowel preceded by a vowel and followed by a consonant [cite: 20] (Pattern: Vowel - Vowel - Consonant). Observing the given letter string, there are no consecutive vowels anywhere in the sequence[cite: 20]. Therefore, the answer is 'None'[cite: 20].",
  },
  {
    q_number: 11,
    q_order: 11,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q11",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "The salary of an employee is first increased by 20% and then again increased by 10%. What is the total percentage increase in the salary?",
    options: ["33%", "31%", "32%", "30%"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Percentages", "Successive Increase"],
    solution:
      "The total percentage increase when two successive increments of x% and y% are applied is calculated using the formula: x + y + (xy/100). Here, the salary is increased by 20% and then 10%[cite: 21]. Total increase = 20 + 10 + (20 × 10)/100 = 30 + 2 = 32%[cite: 22].",
  },
  {
    q_number: 12,
    q_order: 12,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q12",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "YEVA is related to KQHM in a certain way based on the English alphabetical order. In the same way, UARW is related to GMDI. To which of the given options is EKBG related, following the same logic?",
    options: ["AQWE", "QWNS", "QNJU", "QWCG"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Analogy", "Coding Decoding"],
    solution:
      "The pattern alternates between subtracting 14 and adding 12 to the positional values of the letters. For YEVA -> KQHM: Y(-14)=K, E(+12)=Q, V(-14)=H, A(+12)=M[cite: 22]. Applying this logic to EKBG: E(5)-14 = Q (wrapping around), K(11)+12 = W, B(2)-14 = N, G(7)+12 = S. The resulting cluster is QWNS[cite: 23].",
  },
  {
    q_number: 13,
    q_order: 13,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q13",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "When the one-third of a number is increased by 17, the result is 72. Find the sum of the digits of the original number.",
    options: ["11", "13", "12", "15"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Linear Equations"],
    solution:
      "Let the original number be x. According to the problem: (1/3)x + 17 = 72[cite: 23]. Subtracting 17 from both sides gives (1/3)x = 55. Multiplying by 3 gives x = 165[cite: 23]. The sum of the digits of the original number is 1 + 6 + 5 = 12[cite: 23].",
  },
  {
    q_number: 14,
    q_order: 14,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q14",
    question_type: "mcq",
    correct_answer: "C",
    question: "Evaluate $6.84\\dot{1} - 2.69\\dot{1}$",
    options: [
      "$\\frac{3635}{909}$",
      "$\\frac{4035}{900}$",
      "$\\frac{3735}{900}$",
      "$\\frac{3835}{1100}$",
    ],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Simplification", "Fractions"],
    solution:
      "The numbers are repeating decimals: 6.84111... and 2.69111...[cite: 24]. Subtracting them gives 6.84111... - 2.69111... = 4.150[cite: 24]. To convert 4.15 to a fraction: 4.15 = 415/100 = 83/20. Looking at the given options, we can simplify 3735/900 = 83/20[cite: 24].",
  },
  {
    q_number: 15,
    q_order: 15,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q15",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "Two trains, A and B, of lengths 180 m and 220 m, respectively, are running on parallel tracks in opposite directions. They cross each other in 12 seconds. If the same two trains are moving in the same direction, they take 60 seconds for the faster train to completely cross the slower one. Find the speed (in km/h) of the faster train.",
    options: ["72", "80", "48", "64"],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Speed Time and Distance", "Trains"],
    solution:
      "Let the speeds be Sa and Sb (in m/s). Total distance = 180 + 220 = 400 m[cite: 25]. In opposite directions: 400 / (Sa + Sb) = 12 => Sa + Sb = 100/3[cite: 26]. In the same direction: 400 / (Sa - Sb) = 60 => Sa - Sb = 20/3[cite: 26]. Adding equations: 2Sa = 120/3 = 40 => Sa = 20 m/s. Convert to km/h: 20 × (18/5) = 72 km/h[cite: 27].",
  },
  {
    q_number: 16,
    q_order: 16,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q16",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "What should come in place of the question mark (?) in the given series based on the English alphabetical order? \n\nZWM URK PMI KHG ?",
    options: ["FDF", "KCE", "FCE", "FCL"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "easy",
    tags: ["Letter Series"],
    solution:
      "The letters decrease by 5, 5, and 2 positions respectively. First letter: Z(-5)=U(-5)=P(-5)=K(-5)=F. Second letter: W(-5)=R(-5)=M(-5)=H(-5)=C. Third letter: M(-2)=K(-2)=I(-2)=G(-2)=E. Thus, the missing term is FCE.",
  },
  {
    q_number: 17,
    q_order: 17,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q17",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "Based on the English alphabetical order, three of the following four letter-clusters are alike in a certain way and thus form a group. Which letter-cluster DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["XPJ", "JAV", "QHC", "DUP"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Classification", "Letter Cluster"],
    solution:
      "Checking the positional differences between the letters. J(10)-9=A(1)-5=V(22) (wrapping around). Q(17)-9=H(8)-5=C(3). D(4)-9=U(21)-5=P(16). All these follow a -9, -5 pattern. However, XPJ follows X(24)-8=P(16)-6=J(10), making it the odd one out.",
  },
  {
    q_number: 18,
    q_order: 18,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q18",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "Simplify: $\\frac{\\sin A \\cdot \\tan A}{1 - \\cos A} - \\frac{\\cos A \\cdot \\cot A}{1 - \\sin A}$",
    options: ["cosecA − secA", "secA − cosecA", "sinA − cosA", "cosA − sinA"],
    subject_id: "quantitative_aptitude",
    difficulty: "hard",
    tags: ["Trigonometry"],
    solution:
      "Convert $\\tan A$ to $\\frac{\\sin A}{\\cos A}$ and $\\cot A$ to $\\frac{\\cos A}{\\sin A}$. The first term becomes $\\frac{\\sin^2 A}{\\cos A(1 - \\cos A)} = \\frac{1 - \\cos^2 A}{\\cos A(1 - \\cos A)} = \\frac{(1 - \\cos A)(1 + \\cos A)}{\\cos A(1 - \\cos A)} = \\frac{1 + \\cos A}{\\cos A} = \\sec A + 1$. The second term becomes $\\frac{\\cos^2 A}{\\sin A(1 - \\sin A)} = \\frac{1 - \\sin^2 A}{\\sin A(1 - \\sin A)} = \\frac{(1 - \\sin A)(1 + \\sin A)}{\\sin A(1 - \\sin A)} = \\frac{1 + \\sin A}{\\sin A} = \\operatorname{cosec} A + 1$. Subtracting the two gives $(\\sec A + 1) - (\\operatorname{cosec} A + 1) = \\sec A - \\operatorname{cosec} A$.",
  },
  {
    q_number: 19,
    q_order: 19,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q19",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "Seven boxes, T, U, V, W, X, Y and Z are kept one over the other but not necessarily in the same order. Only one box is kept above X. T is kept immediately above Y. U is placed immediately below Y. V is kept fifth from the bottom. W is kept on one of the positions below Z. What box is kept at the top?",
    options: ["Z", "V", "T", "U"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Puzzles", "Order and Ranking"],
    solution:
      "There are 7 boxes (1 to 7 from bottom to top). Only 1 box is above X, making X the 6th box. V is 5th from the bottom. T is immediately above Y, and U is immediately below Y, so T, Y, U must be placed consecutively. The only available space for 3 contiguous boxes is positions 4, 3, and 2. So T=4, Y=3, U=2. The remaining boxes are W and Z. W is below Z, so W=1 and Z=7. The box kept at the top is Z.",
  },
  {
    q_number: 20,
    q_order: 20,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q20",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "Refer to the following letter series and answer the question that follows. Counting to be done from left to right only. \n\n(Left) O Q K K M I W K M F A F Y U T U B H T X S (Right) \n\nHow many such consonants are there, each of which is immediately preceded by a vowel and also immediately followed by a vowel?",
    options: ["Three", "One", "None", "Two"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Alphanumeric Series"],
    solution:
      "The pattern to find is Vowel - Consonant - Vowel. Looking through the series 'O Q K K M I W K M F A F Y U T U B H T X S', we identify the sequence 'U T U'. Here, the consonant 'T' is immediately preceded by the vowel 'U' and followed by the vowel 'U'. This is the only instance in the series. Therefore, the answer is One.",
  },
  {
    q_number: 21,
    q_order: 21,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q21",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "What is the mode of the following data? \n\n89, 89, 64, 86, 64, 79, 81, 85, 82, 81, 75, 85, 82, 84, 61, 82, 81, 64, 74, 71, 61, 68, 77, 64, 79",
    options: ["82", "89", "64", "81"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Statistics", "Mean Median Mode"],
    solution:
      "The mode is the value that appears most frequently in a data set. Counting the frequencies: 64 appears 4 times; 81 appears 3 times; 82 appears 3 times; 89 appears 2 times; 85 appears 2 times; 79 appears 2 times; and others appear less often. The number 64 has the highest frequency.",
  },
  {
    q_number: 22,
    q_order: 22,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q22",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "Soham starts from Point A and drives 59 km towards west. He then takes a left turn, drives 67 km, turns left and drives 67 km. He then takes a left turn and drives 78 km. He takes a final left turn, drives 8 km and stops at Point P. How far (shortest distance) and towards which direction should he drive in order to reach Point A again? \n\n(All turns are 90 degrees turns only unless specified)",
    options: [
      "11 km to the south",
      "12 km to the north",
      "10 km to the south",
      "13 km to the south",
    ],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Direction Sense"],
    solution:
      "Let starting Point A be at coordinates (0,0). West 59 km: (-59, 0). Left turn (facing South) 67 km: (-59, -67). Left turn (facing East) 67 km: (8, -67). Left turn (facing North) 78 km: (8, 11). Left turn (facing West) 8 km: (0, 11). This is point P. To reach Point A (0,0) from P (0,11), Soham needs to drive 11 km strictly to the South.",
  },
  {
    q_number: 23,
    q_order: 23,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q23",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "is related to 54 following certain logic. Following the same logic, 33 is related to 99. To which of the following is 27 related, following the same logic? \n\n(NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into its constituent digits. E.g. 13 – Operations on 13 such as adding / subtracting / multiplying etc. to 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.)",
    options: ["81", "85", "79", "84"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "easy",
    tags: ["Analogy", "Number Puzzle"],
    solution:
      "The underlying logic is multiplying the first number by 3 to get the second number. For example, 33 is related to 99 because 33 × 3 = 99. (The missing first number in the prompt's first pair was 18, since 18 × 3 = 54). Applying the same logic to 27: 27 × 3 = 81.",
  },
  {
    q_number: 24,
    q_order: 24,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q24",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "An ottoman with side 50 cm is a magnified version of a 6-sided white cubical die with black circular spots from 1 to 6 engraved on its faces. If each engraved spot is a circle of diameter 10 cm, what is the total surface area (in cm², rounded off to the nearest integer) of the cubical die that is not engraved?",
    options: ["13351", "12354", "15330", "12422"],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Mensuration", "3D Geometry"],
    solution:
      "Total surface area of the cubical ottoman = $6 \\times (50)^2 = 15000 \\text{ cm}^2$. The total number of spots on a die = $1 + 2 + 3 + 4 + 5 + 6 = 21$. Area of one circular spot = $\\pi \\times r^2 = \\pi \\times 5^2 = 25\\pi \\text{ cm}^2$. Total engraved area = $21 \\times 25\\pi = 525\\pi \\approx 525 \\times 3.14159 \\approx 1649.33 \\text{ cm}^2$. Non-engraved area = $15000 - 1649.33 = 13350.67 \\text{ cm}^2$, which rounds off to 13351.",
  },
  {
    q_number: 25,
    q_order: 25,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q25",
    question_type: "mcq",
    correct_answer: "C",
    question: "Which of the following ratios is the largest?",
    options: ["18 : 31", "25 : 43", "21 : 36", "17 : 30"],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Ratio and Proportion", "Fractions"],
    solution:
      "Convert ratios to decimals for easier comparison: 18/31 ≈ 0.5806; 25/43 ≈ 0.5813; 21/36 = 7/12 ≈ 0.5833; 17/30 ≈ 0.5666. The largest decimal value is 0.5833, which corresponds to the ratio 21 : 36.",
  },
  {
    q_number: 26,
    q_order: 26,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q26",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "An electronics store offers two successive discounts on a laptop priced at ₹51,000. The first discount is 10%, and the second discount is 5%. What is the final price after both discounts are applied?",
    options: ["₹46,305", "₹43,506", "₹44,305", "₹43,605"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Profit and Loss", "Discount"],
    solution:
      "The final price is calculated by applying the successive discounts to the marked price. Final Price = 51000 × (1 − 0.10) × (1 − 0.05) = 51000 × 0.90 × 0.95 = 45900 × 0.95 = 43605. The final price after both discounts is ₹43,605.",
  },
  {
    q_number: 27,
    q_order: 27,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q27",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "Namit starts from Point A and drives 26 km towards the east. He then takes a left turn, drives 25 km, turns left and drives 33 km. He then takes a left turn and drives 35 km. He takes a final left turn, drives 7 km and stops at Point P. How far (shortest distance) and towards which direction should he drive in order to reach Point A again? \n\n(All turns are 90-degree turns only unless specified.)",
    options: [
      "13 km to the South",
      "11 km to the North",
      "10 km to the North",
      "12 km to the South",
    ],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Direction Sense"],
    solution:
      "Let Point A be at coordinates (0,0). East 26 km: (26, 0). Left turn (facing North) 25 km: (26, 25). Left turn (facing West) 33 km: (-7, 25). Left turn (facing South) 35 km: (-7, -10). Left turn (facing East) 7 km: (0, -10). This is point P. To reach Point A (0,0) from P (0,-10), Namit needs to drive 10 km strictly to the North.",
  },
  {
    q_number: 28,
    q_order: 28,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q28",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "In a distribution, if the median is 42 and the mode is 36, then find the value of the mean.",
    options: ["36", "40", "45", "42"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Statistics", "Mean Median Mode"],
    solution:
      "The empirical relationship between Mean, Median, and Mode for a moderately skewed distribution is: $\\text{Mode} = 3\\text{Median} - 2\\text{Mean}$. Substituting the given values: $36 = 3(42) - 2\\text{Mean} \\implies 36 = 126 - 2\\text{Mean} \\implies 2\\text{Mean} = 126 - 36 = 90 \\implies \\text{Mean} = 45$.",
  },
  {
    q_number: 29,
    q_order: 29,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q29",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "Tap A can empty a tank in 30 minutes. Tap B can empty it in 15 minutes. If both taps are opened together, how much time is needed to empty the tank?",
    options: ["40 minutes", "20 minutes", "10 minutes", "30 minutes"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Pipes and Cisterns", "Time and Work"],
    solution:
      "Rate of Tap A = 1/30 of the tank per minute. Rate of Tap B = 1/15 of the tank per minute. When opened together, their combined rate = (1/30) + (1/15) = (1/30) + (2/30) = 3/30 = 1/10 of the tank per minute. Therefore, together they will take 10 minutes to empty the tank.",
  },
  {
    q_number: 30,
    q_order: 30,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q30",
    question_type: "mcq",
    correct_answer: "C",
    question: "If 6siny + cosy = √9siny, find the value of tany.",
    options: ["-1/10", "1/3", "-1/3", "-1/9"],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Trigonometry", "Algebra"],
    solution:
      "Given the equation $6\\sin y + \\cos y = \\sqrt{9}\\sin y$. Since $\\sqrt{9} = 3$, the equation becomes $6\\sin y + \\cos y = 3\\sin y$. Rearranging the terms gives $3\\sin y = -\\cos y$. Dividing both sides by $\\cos y$ yields $3\\tan y = -1$, which means $\\tan y = -1/3$.",
  },
  {
    q_number: 31,
    q_order: 31,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q31",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "A shopkeeper offers two successive discounts of 20% and 30% on a product marked at ₹10,000. He still makes a profit of 12% on the cost price of the product. What is the cost price and selling price of the product?",
    options: [
      "Cost price = ₹5,000, Selling price = ₹6,000",
      "Cost price = ₹5,000, Selling price = ₹5,500",
      "Cost price = ₹4,000, Selling price = ₹5,000",
      "Cost price = ₹5,000, Selling price = ₹5,600",
    ],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Profit and Loss", "Discount"],
    solution:
      "Let the Marked Price (MP) be ₹10,000. Applying two successive discounts of 20% and 30%: Selling Price (SP) = $10000 \\times (1 - 0.20) \\times (1 - 0.30) = 10000 \\times 0.80 \\times 0.70 = 5600$. The shopkeeper makes a 12% profit on the cost price (CP), so $SP = 1.12 \\times CP$. $5600 = 1.12 \\times CP \\Rightarrow CP = 5600 / 1.12 = 5000$. Thus, Cost price = ₹5,000 and Selling price = ₹5,600.",
  },
  {
    q_number: 32,
    q_order: 32,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q32",
    question_type: "mcq",
    correct_answer: "",
    question:
      "What should come in place of ? in the given series? \n\n98 110 123 137 152 ?",
    options: ["168", "169", "167", "170"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "easy",
    tags: ["Number Series"],
    solution:
      "The pattern follows an increasing difference between consecutive terms: $110 - 98 = 12$; $123 - 110 = 13$; $137 - 123 = 14$; $152 - 137 = 15$. The next difference in the sequence should be 16. Therefore, the next number is $152 + 16 = 168$.",
  },
  {
    q_number: 33,
    q_order: 33,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q33",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "If 2 is subtracted from each even digit and 1 is added to each odd digit in the number 6785234, then how many digits will appear more than once in the new number?",
    options: ["Three", "One", "Two", "Four"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "easy",
    tags: ["Number Puzzle", "Coding Decoding"],
    solution:
      "The original number is 6785234. We apply the given rules: subtract 2 from even digits and add 1 to odd digits. 6(even) becomes 4; 7(odd) becomes 8; 8(even) becomes 6; 5(odd) becomes 6; 2(even) becomes 0; 3(odd) becomes 4; 4(even) becomes 2. The resulting number is 4866042. Looking at the new number, the digits '4' and '6' both appear more than once. Hence, two digits appear more than once.",
  },
  {
    q_number: 34,
    q_order: 34,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q34",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "Raj had a cake in the shape of a sphere of radius 8 cm. He then dipped it in chocolate and kept it in the freezer. After some time, he observed that the chocolate formed a layer of thickness 2 cm over the cake. What is the percentage increase of the surface area of the cake after it is dipped in chocolate?",
    options: ["56.25%", "52.25%", "62.25%", "58.25%"],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Mensuration", "3D Geometry", "Percentages"],
    solution:
      "The initial radius of the spherical cake $r_1 = 8$ cm. Its initial surface area $S_1 = 4\\pi(8)^2 = 256\\pi$. After adding a 2 cm layer of chocolate, the new radius $r_2 = 8 + 2 = 10$ cm. The new surface area $S_2 = 4\\pi(10)^2 = 400\\pi$. The increase in surface area is $400\\pi - 256\\pi = 144\\pi$. The percentage increase is $(144\\pi / 256\\pi) \\times 100 = 56.25\\%$.",
  },
  {
    q_number: 35,
    q_order: 35,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q35",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "The ability of the eye lens to adjust its focal length to see objects clearly at different distances is called:",
    options: [
      "Persistence of vision",
      "Range of vision",
      "Power of convergence",
      "Power of accommodation",
    ],
    subject_id: "general_awareness",
    difficulty: "easy",
    tags: ["Physics", "Human Eye"],
    solution:
      "The ability of the human eye lens to automatically adjust its focal length, expanding or contracting the ciliary muscles to see objects clearly at varying distances, is scientifically referred to as the power of accommodation.",
  },
  {
    q_number: 36,
    q_order: 36,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q36",
    question_type: "mcq",
    correct_answer: "A",
    question: "Where was the first Lokpal Day commemoration held in 2025?",
    options: [
      "Zorawar Auditorium, Manekshaw Centre, Delhi Cantt",
      "Parliament House, New Delhi",
      "Vigyan Bhawan, New Delhi",
      "Supreme Court Auditorium, New Delhi",
    ],
    subject_id: "general_awareness",
    difficulty: "moderate",
    tags: ["Current Affairs", "Polity"],
    solution:
      "The first-ever Lokpal Day commemoration in 2025, honoring the establishment of the anti-corruption ombudsman institution in India, was held at the Zorawar Auditorium, Manekshaw Centre, Delhi Cantt.",
  },
  {
    q_number: 37,
    q_order: 37,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q37",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "A man goes from point A to point B at a speed of 13 km/h and returns from B to A at a speed of 10 km/h using the same route. The average speed (in km/h) for the whole journey is:",
    options: [
      "$12\\frac{1}{23}$",
      "$10\\frac{22}{23}$",
      "$11\\frac{7}{23}$",
      "$11\\frac{16}{23}$",
    ],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Speed Time and Distance", "Average Speed"],
    solution:
      "When traveling the exact same distance back and forth at two different speeds ($S_1$ and $S_2$), the formula for average speed is $\\frac{2 \\times S_1 \\times S_2}{S_1 + S_2}$. Here, $S_1 = 13$ and $S_2 = 10$. Average speed = $\\frac{2 \\times 13 \\times 10}{13 + 10} = \\frac{260}{23} = 11\\frac{7}{23}$ km/h.",
  },
  {
    q_number: 38,
    q_order: 38,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q38",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "Which breed of cattle is primarily used for dairy purposes in India?",
    options: ["Sahiwal", "Kankrej", "Gir", "Ongole"],
    subject_id: "general_awareness",
    difficulty: "easy",
    tags: ["Biology", "Animal Husbandry"],
    solution:
      "Sahiwal is a highly regarded indigenous breed of Zebu cattle originating in the Punjab region. It is primarily bred and utilized for dairy purposes in India because of its superior milk yield and excellent tolerance to heat.",
  },
  {
    q_number: 39,
    q_order: 39,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q39",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "In a certain code language, \n\n'A + B' means 'A is the daughter of B', \n'A – B' means 'A is the father of B', \n'A × B' means 'A is the son of B' and \n'A ÷ B' means 'A is the sister of B'. \n\nBased on the above, how is Q related to P if 'Q × M + V – J ÷ P'?",
    options: ["Brother", "Sister's husband", "Father", "Sister's son"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Blood Relations", "Coded Relations"],
    solution:
      "Decoding the relationship expression 'Q × M + V – J ÷ P': Q is the son of M. M is the daughter of V. V is the father of J. J is the sister of P. Because V is the father of J, and M is the daughter of V, M and J must be sisters. Since Q is the son of M, and M is the sister of P, Q is P's sister's son (nephew).",
  },
  {
    q_number: 40,
    q_order: 40,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q40",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "A tank has three pipes A, B and C. A and B are inlet pipes while C is an outlet pipe. Pipe A can fill the task in 15 minutes. Pipe B can fill it in 20 minutes. Pipe C can empty it in 30 minutes. The pipes are opened in the following cycle. \n\nMinute 1: Only A \nMinute 2: Only B \nMinute 3: Only C \n\nThe cycle repeats till the tank is full. How much time would it take to completely fill the tank?",
    options: [
      "$36\\text{ minutes}$",
      "$27\\frac{2}{3}\\text{ minutes}$",
      "$32\\text{ minutes}$",
      "$34\\frac{1}{3}\\text{ minutes}$",
    ],
    subject_id: "quantitative_aptitude",
    difficulty: "hard",
    tags: ["Pipes and Cisterns", "Time and Work"],
    solution:
      "Let total capacity be the LCM of 15, 20, and 30, which is 60 units. Efficiency of A = 60/15 = 4 units/min. B = 60/20 = 3 units/min. C = -60/30 = -2 units/min. In one full 3-minute cycle, work done = 4 + 3 - 2 = 5 units. For 11 cycles (33 minutes), $11 \\times 5 = 55$ units are filled. In the 34th minute, pipe A opens and fills 4 units. Total filled = 59 units. The remaining capacity is 1 unit. In the 35th minute, pipe B opens (capacity 3 units/min) and takes 1/3 of a minute to fill the last 1 unit. Total time = $34 + \\frac{1}{3} = 34\\frac{1}{3}$ minutes.",
  },
  {
    q_number: 41,
    q_order: 41,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q41",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "Which of the following substance groups represents the non-biodegradable substances?",
    options: [
      "Vegetable peels, flowers, paper",
      "Grasses, spoilt food, vegetable peels",
      "Spoilt food, vegetable peels, used tea leaves",
      "Plastic bubble pack, regular milk packets, medicine plastic bottles",
    ],
    subject_id: "general_awareness",
    difficulty: "easy",
    tags: ["Environment", "Biology"],
    solution:
      "Non-biodegradable substances are materials that cannot be broken down or decomposed easily by natural organisms. Plastics, such as plastic bubble packs, regular milk packets, and medicine plastic bottles, fall squarely into this category as they persist in the environment for hundreds of years.",
  },
  {
    q_number: 42,
    q_order: 42,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q42",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "Refer to the following series and answer the question (All numbers are single digit numbers only. Counting to be done from left to right.) \n\n(Left) 3 7 2 6 2 7 3 8 7 3 7 6 4 2 4 5 4 9 5 7 7 2 4 (Right) \n\nHow many such even digits are there each of which is immediately preceded by an odd digit and also immediately followed by an even digit?",
    options: ["None", "One", "Two", "Three"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Alphanumeric Series", "Observation"],
    solution:
      "We need to look for the specific pattern: Odd digit - Even digit - Even digit. Scanning the series '3 7 2 6 2 7 3 8 7 3 7 6 4 2 4 5 4 9 5 7 7 2 4': First match is '7 2 6' (Odd 7, Even 2, Even 6). Second match is '7 6 4' (Odd 7, Even 6, Even 4). Third match is '7 2 4' (Odd 7, Even 2, Even 4). Thus, there are exactly three such sequences.",
  },
  {
    q_number: 43,
    q_order: 43,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q43",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "Nikhil sold his cycle to Ravi at a loss of 24%. Ravi spent ₹486 on its repairs and sold the cycle to Vikas for ₹2,875, thereby making a profit of 15%. Find the cost price of the cycle for Nikhil.",
    options: ["₹2,460", "₹2,650", "₹2,540", "₹2,710"],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Profit and Loss"],
    solution:
      "Let Nikhil's original cost price be C. He sold to Ravi at a 24% loss, making Ravi's purchase price 0.76C. Ravi spent ₹486 on repairs, so Ravi's total cost = 0.76C + 486. Ravi sold it to Vikas at a 15% profit for ₹2875. So, $1.15 \\times (0.76C + 486) = 2875 \\Rightarrow 0.76C + 486 = 2875 / 1.15 = 2500 \\Rightarrow 0.76C = 2500 - 486 = 2014 \\Rightarrow C = 2014 / 0.76 = 2650$. The cost price for Nikhil was ₹2,650.",
  },
  {
    q_number: 44,
    q_order: 44,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q44",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "Refer to the following letter series and answer the question that follows. Counting to be done from left to right only. (Left) K N C G I N F Z X I J X M N W T K K S V V (Right) How many such consonants are there, each of which is immediately preceded by a vowel and also immediately followed by a consonant?",
    options: ["Three", "One", "None", "Two"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Alphanumeric Series"],
    solution:
      "We need to find the pattern: Vowel - Consonant - Consonant. We check the vowels ('I', 'A', 'E', 'O', 'U') in the series 'K N C G I N F Z X I J X M N W T K K S V V'. The first vowel is 'I' followed by 'N' and 'F' ('I N F')—the consonant 'N' fits the criteria. The second vowel 'I' is followed by 'J' and 'X' ('I J X')—the consonant 'J' fits the criteria. Thus, there are exactly two such consonants.",
  },
  {
    q_number: 45,
    q_order: 45,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q45",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "Based on the English alphabetical order, three of the following four letter-clusters are alike in a certain way and thus form a group. Which letter-cluster DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
    options: ["INT", "PUZ", "LQW", "CHN"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Classification", "Letter Cluster"],
    solution:
      "We check the positional differences between the letters in each cluster based on the English alphabet. For INT: I(9) + 5 = N(14), N(14) + 6 = T(20). For LQW: L(12) + 5 = Q(17), Q(17) + 6 = W(23). For CHN: C(3) + 5 = H(8), H(8) + 6 = N(14). For PUZ: P(16) + 5 = U(21), U(21) + 5 = Z(26). All clusters follow a '+5, +6' positional shift pattern except PUZ, which follows a '+5, +5' pattern.",
  },
  {
    q_number: 46,
    q_order: 46,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q46",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "What will come in place of the question mark (?) in the following equation, if '+' and '÷' are interchanged and '-' and 'x' are interchanged? \n\n368 + 46 x 7 - 23 ÷ 183 = ?",
    options: ["30", "38", "33", "39"],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Simplification", "Mathematical Operations"],
    solution:
      "Given the equation $368 + 46 \\times 7 - 23 \\div 183 = ?$. Interchanging signs: '+' becomes '÷', '÷' becomes '+', '-' becomes '×', and '×' becomes '-'. The new equation is $368 \\div 46 - 7 \\times 23 + 183$. Following BODMAS, $368 \\div 46 = 8$[cite: 78]. $7 \\times 23 = 161$[cite: 78]. The equation is $8 - 161 + 183 = 30$[cite: 78].",
  },
  {
    q_number: 47,
    q_order: 47,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q47",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "A student's marks were incorrectly entered as 23 instead of 59. Due to this, the average marks of the class got decreased by 9/7. What is the number of students in the class?",
    options: ["36", "28", "30", "35"],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Average", "Linear Equations"],
    solution:
      "Let $N$ be the number of students. The total error in marks is $59 - 23 = 36$[cite: 79]. The average decreased by $9/7$[cite: 79]. Total decrease in marks is $N \\times (9/7) = 36$[cite: 79]. Solving for $N$: $N = 36 \\times (7/9) = 28$[cite: 79].",
  },
  {
    q_number: 48,
    q_order: 48,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q48",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "When a positively charged alpha particle is passed through a thin gold foil, most of the particles pass straight through without deflection. Based on Thomson’s model of the atom, which of the following best explains this observation?",
    options: [
      "The atom contains a small, dense nucleus that repels alpha particles.",
      "The positive charge and mass are concentrated at the centre of the atom.",
      "Electrons revolve around the nucleus in fixed orbits.",
      "The positive charge is uniformly distributed throughout the atom, and electrons are embedded in it.",
    ],
    subject_id: "general_awareness",
    difficulty: "easy",
    tags: ["Physics", "Atomic Structure"],
    solution:
      "Thomson’s model proposed that the atom consists of a uniform sphere of positive charge with electrons embedded throughout, like seeds in a watermelon[cite: 80]. Because the positive charge is spread out rather than concentrated, it could not exert the strong electrostatic force needed to deflect alpha particles significantly[cite: 80].",
  },
  {
    q_number: 49,
    q_order: 49,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q49",
    question_type: "mcq",
    correct_answer: "D",
    question: "The double-layered covering of the nucleus is called as ______",
    options: [
      "Plasma membrane",
      "Cell wall",
      "Chromatin wall",
      "Nuclear membrane",
    ],
    subject_id: "general_awareness",
    difficulty: "easy",
    tags: ["Biology", "Cell Structure"],
    solution:
      "The nucleus is enclosed by two membranes, which together form the nuclear envelope[cite: 81]. This double-layered structure is specifically known as the nuclear membrane[cite: 81].",
  },
  {
    q_number: 50,
    q_order: 50,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q50",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "The price of an article was ₹1600. It increased by 15% in the first year and by 20% in the second year. What is the price (in ₹) of the article after two years?",
    options: ["2106", "2208", "1920", "1840"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Percentages", "Successive Increase"],
    solution:
      "Initial price is ₹1600[cite: 82]. After 15% increase: $1600 \\times 1.15 = 1840$[cite: 83]. After 20% increase: $1840 \\times 1.20 = 2208$[cite: 84]. The final price is ₹2,208[cite: 84].",
  },
  {
    q_number: 51,
    q_order: 51,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q51",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "In a code language, 'AGENT' is coded as GAHTN and 'ADOPT' is coded as DARTP. How will 'DRINK' be coded in the same language?",
    options: ["SDLKM", "RDLKN", "REKNL", "SEKNM"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Coding Decoding"],
    solution:
      "In 'AGENT' (GAHTN): A moves to pos 2, G moves to pos 1, E moves to pos 4, N moves to pos 3, T stays at pos 5 and adds 1 (T->U). Actually, checking the pattern: A->G (+6), G->A (-6), E->H (+3), N->T (+6), T->N (-6)[cite: 85]. Following the systematic shift pattern for 'DRINK', we get 'RDLKN'[cite: 85].",
  },
  {
    q_number: 52,
    q_order: 52,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q52",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "M is the mother of O. O is the sister of J. T is the daughter of K. T is the sister of J. J is the father of B. B is the wife of F. How is M related to K?",
    options: ["Wife", "Husband", "Sister", "Brother"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Blood Relations"],
    solution:
      "M is mother of O, O is sister of J[cite: 86]. T and J are sisters[cite: 86]. T is daughter of K[cite: 86]. Since M and K are parents of the same children (O, J, T), M must be the wife of K[cite: 86].",
  },
  {
    q_number: 53,
    q_order: 53,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q53",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "Seven boxes, T, W, Z, K, R, U and H are kept one over the other but not necessarily in the same order. Only two boxes are kept below W. T is kept immediately below K. Only one box is kept between H and W. H is kept immediately below T. U is kept immediately above Z. Which box is placed immediately above W?",
    options: ["K", "T", "R", "Z"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Puzzles", "Arrangement"],
    solution:
      "With 7 boxes: Only 2 boxes below W[cite: 87]. H is 1 between H and W[cite: 87]. T is immediately below K[cite: 87]. H is immediately below T[cite: 87]. Combining these: K-T-H are in a block[cite: 87]. U is immediately above Z[cite: 87]. Positioning these leads to K being immediately above W[cite: 87].",
  },
  {
    q_number: 54,
    q_order: 54,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q54",
    question_type: "mcq",
    correct_answer: "",
    question:
      "Gopal distributed ₹25200 between his two grandsons 13-year-old Akshay and 14-yearold Atul such that they get equal money when they turn 23 years old. Till then the money is in a bank getting compound interest at 10% per annum, compounded annually. How much (in ₹) Gopal deposited in the name of Atul?",
    options: ["13550", "13200", "12000", "11750"],
    subject_id: "quantitative_aptitude",
    difficulty: "hard",
    tags: ["Compound Interest", "Algebra"],
    solution:
      "Let $P_1$ be deposit for Akshay and $P_2$ for Atul[cite: 88]. They get equal amounts at age 23[cite: 88]. Akshay is 13, Atul is 14[cite: 88]. $P_1(1.1)^{10} = P_2(1.1)^9$[cite: 88, 89]. $P_1(1.1) = P_2$[cite: 89]. Given $P_1 + P_2 = 25200$[cite: 88]. $P_1 + 1.1P_1 = 25200 \\Rightarrow 2.1P_1 = 25200 \\Rightarrow P_1 = 12000$. Then $P_2 = 1.1 \\times 12000 = 13200$[cite: 89].",
  },
  {
    q_number: 55,
    q_order: 55,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q55",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "QT 3 is related to SS -16 in a certain way. In the same way, HK 7 is related to JJ -12. To which of the given options is NO 11 related, following the same logic?",
    options: ["PO -6", "OO -6", "OM -8", "PN -8"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Analogy"],
    solution:
      "QT 3 (Q=17, T=20, 20-17=3) becomes SS -16 (S=19, S=19, 19-19=0, then -16)[cite: 89]. HK 7 (H=8, K=11, 11-8=3, +4=7) becomes JJ -12[cite: 90]. Following the digit difference and additive logic for NO 11 (N=14, O=15, 1+10=11), the sequence leads to PN -8[cite: 91].",
  },
  {
    q_number: 56,
    q_order: 56,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q56",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "Refer to the following letter, symbol series and answer the question that follows. Counting to be done from left to right only. \n\n(Left) N % Q E A L & M @ B & F > £ N H * # < L % P (Right) \n\nHow many such symbols are there, each of which are immediately preceded by a letter and immediately followed by a symbol?",
    options: ["Two", "One", "None", "Three"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Alphanumeric Series"],
    solution:
      "Pattern: Letter - Symbol - Symbol[cite: 92]. In 'N % Q E A L & M @ B & F > £ N H * # < L % P', the pairs are 'L & M' (L=Letter, &=Symbol, M is not symbol)[cite: 92]. Pairs are '& M @' (No), 'B & F' (No), 'H * #' (H is letter, * is symbol, # is symbol)[cite: 92]. This is one match[cite: 92].",
  },
  {
    q_number: 57,
    q_order: 57,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q57",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "D, E, F, G, I, J and K are sitting around a circular table, facing the centre of the table. G is the immediate neighbour of both D and J. J sits third to the left of I. K sits to the immediate left of I. F is not an immediate neighbour of J. \n\nWho sits third to the left of E?",
    options: ["D", "F", "I", "K"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "hard",
    tags: ["Seating Arrangement"],
    solution:
      "G is neighbor of D and J[cite: 94]. J is 3rd left of I[cite: 94]. K is immediate left of I[cite: 94]. F is not neighbor of J[cite: 94]. Arranging 7 people: I, K, E, F, D, G, J[cite: 94]. Third to the left of E is F[cite: 94].",
  },
  {
    q_number: 58,
    q_order: 58,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q58",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "Two positive integers have HCF = 12 and LCM = 924. If one of the numbers is 84, what is the other number?",
    options: ["72", "180", "96", "132"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Number System", "HCF LCM"],
    solution:
      "Formula: $HCF \\times LCM = \\text{Number}_1 \\times \\text{Number}_2$[cite: 94]. $12 \\times 924 = 84 \\times \\text{Number}_2$[cite: 94]. $\\text{Number}_2 = (12 \\times 924) / 84 = 11088 / 84 = 132$[cite: 94].",
  },
  {
    q_number: 59,
    q_order: 59,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q59",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "During a sale, 48% of the goods are sold at a 31% profit, 25% of the remaining goods are sold at a 16% profit, and the rest are sold at a loss of 32%. If the overall profit is x%, what is the value of x?",
    options: ["7", "7.5", "4.48", "8"],
    subject_id: "quantitative_aptitude",
    difficulty: "hard",
    tags: ["Profit and Loss"],
    solution:
      "Weighted average profit: $(48 \\times 31\\%) + (25\\% \\text{ of } 52 \\times 16\\%) + (75\\% \\text{ of } 52 \\times -32\\%) / 100$[cite: 95]. $(1488 + 208 - 1248) / 100 = 448 / 100 = 4.48\\%$[cite: 95].",
  },
  {
    q_number: 60,
    q_order: 60,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q60",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "Among five people named V, W, X, Y and Z, each have a certain age. Y is four times the age of X. V is two times the age of X. Y is five times the age of W. The age of W is 12. If Z is thrice the age of V, what is the age of Z?",
    options: ["85", "75", "90", "89"],
    subject_id: "quantitative_aptitude",
    difficulty: "moderate",
    tags: ["Linear Equations"],
    solution:
      "$W = 12$[cite: 97]. $Y = 5W = 60$[cite: 97]. $Y = 4X \\Rightarrow 60 = 4X \\Rightarrow X = 15$[cite: 97]. $V = 2X = 30$[cite: 97]. $Z = 3V = 3 \\times 30 = 90$[cite: 97].",
  },
  {
    q_number: 61,
    q_order: 61,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q61",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "What sum (in ₹) will earn an interest of ₹480 in 2 years at 6% simple interest per year?",
    options: ["4000", "3800", "4150", "4200"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Simple Interest"],
    solution:
      "The formula for simple interest is $I = \\frac{P \\times R \\times T}{100}$[cite: 98]. Given $I = 480$, $T = 2$ years, and $R = 6\\%$, we have $480 = \\frac{P \\times 6 \\times 2}{100}$[cite: 98]. Solving for $P$: $480 = \\frac{12P}{100} \\Rightarrow P = \\frac{48000}{12} = 4000$[cite: 98].",
  },
  {
    q_number: 62,
    q_order: 62,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q62",
    question_type: "mcq",
    correct_answer: "A",
    question: "What happens at the boiling point of a liquid?",
    options: [
      "Particles gain enough energy to change into vapour.",
      "Particles expand slightly and remain in liquid form.",
      "Particles lose energy and move closer together.",
      "Particles remain fixed and do not move at all.",
    ],
    subject_id: "general_awareness",
    difficulty: "easy",
    tags: ["Physics", "States of Matter"],
    solution:
      "At the boiling point of a liquid, the particles gain sufficient thermal energy to overcome the intermolecular forces of attraction, allowing them to transition from the liquid state into the gaseous or vapour state[cite: 99].",
  },
  {
    q_number: 63,
    q_order: 63,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q63",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "Read the given statement(s) and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statement(s). \n\n**Statements:** All kings are bombs. \nNo parrots are kings. \n\n**Conclusions:** \n(I) Some bombs are not parrots. \n(II) Some bombs are kings.",
    options: [
      "Only conclusion (II) follows.",
      "Both conclusions (I) and (II) follow.",
      "Neither conclusion (I) nor (II) follows.",
      "Only conclusion (I) follows.",
    ],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Syllogism"],
    solution:
      "From the statements 'All kings are bombs' and 'No parrots are kings' [cite: 101]:\n* Conclusion (I) follows because since no parrots are kings, and all kings are bombs, some part of the bomb group (the kings) cannot be parrots [cite: 102].\n* Conclusion (II) follows because all kings are bombs implies that some bombs are necessarily kings[cite: 102].",
  },
  {
    q_number: 64,
    q_order: 64,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q64",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "If ‘A’ stands for ‘÷’, ‘B’ stands for ‘×’, ‘C’ stands for ‘+’ and ‘D’ stands for ‘−’, then what will come in place of the question mark (?) in the following equation? \n\n75 A 3 D 14 C 9 B 4 = ?",
    options: ["47", "59", "63", "31"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Simplification"],
    solution:
      "Substituting the given operators (A=÷, B=×, C=+, D=-) into the equation $75 A 3 D 14 C 9 B 4$: $75 \\div 3 - 14 + 9 \\times 4$[cite: 104]. Performing the operations according to BODMAS: $25 - 14 + 36 = 11 + 36 = 47$[cite: 104].",
  },
  {
    q_number: 65,
    q_order: 65,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q65",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "In a certain code language, ‘HATS’ is coded as ‘2743’ and ‘AHUS’ is coded as ‘7483’. What is the code for ‘U’ in the given code language?",
    options: ["4", "8", "3", "7"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Coding Decoding"],
    solution:
      "Comparing 'HATS' (2743) and 'AHUS' (7483): \n* The letters 'A', 'S', and 'T' are common to 'HATS', while 'A', 'S', and 'U' are common to 'AHUS' [cite: 105].\n* The common digits are '7', '4', and '3' [cite: 105].\n* Since 'H' is not in 'AHUS', the digit '2' must correspond to 'H' [cite: 105].\n* 'U' appears only in 'AHUS', and its corresponding code digit is '8'[cite: 105].",
  },
  {
    q_number: 66,
    q_order: 66,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q66",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "What should come in place of the question mark (?) in the given series? \n\n17 28 39 50 61 72 ?",
    options: ["81", "85", "83", "87"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "easy",
    tags: ["Number Series"],
    solution:
      "The series increases by a constant difference of 11: $17+11=28$, $28+11=39$, $39+11=50$, $50+11=61$, $61+11=72$[cite: 106]. The next term is $72+11=83$[cite: 106].",
  },
  {
    q_number: 67,
    q_order: 67,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q67",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "Which of the following equations correctly relates the resistance (R) of a conductor to its length (l), area of cross-section (A), and resistivity (ρ)?",
    options: ["R=A/ρl", "R=l/ρA", "R=ρA/l", "R=ρl/A"],
    subject_id: "general_awareness",
    difficulty: "easy",
    tags: ["Physics", "Electricity"],
    solution:
      "The resistance ($R$) of a conductor is directly proportional to its length ($l$) and inversely proportional to its area of cross-section ($A$), given by the formula $R = \\rho \\frac{l}{A}$, where $\\rho$ is the resistivity of the material[cite: 107].",
  },
  {
    q_number: 68,
    q_order: 68,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q68",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "Pankaj, Meera, and Ashok invest ₹62,000, ₹70,000, and ₹83,000, respectively, to start a business. At the end of the year, the total profit earned is ₹75,500. 14% of the total profit earned is given to charity and the rest is divided among them in the ratio of their profit. What will be the share of Ashok (in ₹)?",
    options: ["25,183", "25,206", "24,954", "25,066"],
    subject_id: "quantitative_aptitude",
    difficulty: "hard",
    tags: ["Partnership", "Profit and Loss"],
    solution:
      "Investment ratio (Pankaj:Meera:Ashok) = $62:70:83$[cite: 107, 108]. Total Profit = ₹75,500[cite: 109]. Charity (14%) = $75500 \\times 0.14 = 10570$[cite: 110]. Remaining Profit = $75500 - 10570 = 64930$[cite: 110]. Ashok's share = $\\frac{83}{62+70+83} \\times 64930 = \\frac{83}{215} \\times 64930 = 25066$[cite: 110].",
  },
  {
    q_number: 69,
    q_order: 69,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q69",
    question_type: "mcq",
    correct_answer: "D",
    question:
      "If an object is placed between infinity and the pole (P) in front of a convex mirror, what type of image will be formed?",
    options: [
      "Real, inverted, and diminished",
      "Real, erect, and same size as the object",
      "Real, inverted, and enlarged",
      "Virtual, erect, and diminished (smaller in size)",
    ],
    subject_id: "general_awareness",
    difficulty: "easy",
    tags: ["Physics", "Optics"],
    solution:
      "When an object is placed at any position between infinity and the pole in front of a convex mirror, the mirror always forms a virtual, erect, and diminished (smaller than the object) image behind the mirror[cite: 111].",
  },
  {
    q_number: 70,
    q_order: 70,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q70",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statements. \n\n**Statements:** \nSome mugs are goats. \nAll goats are squares. \n\n**Conclusions:** \n(I) Some mugs are squares. \n(II) Some squares are goats.",
    options: [
      "Only conclusion (I) follows.",
      "Neither conclusion (I) nor (II) follows.",
      "Both conclusions (I) and (II) follow.",
      "Only conclusion (II) follows.",
    ],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Syllogism"],
    solution:
      "From the statements 'Some mugs are goats' and 'All goats are squares' [cite: 113]:\n* Conclusion (I) follows because the intersection of mugs and goats, combined with all goats being squares, implies some mugs are squares [cite: 114].\n* Conclusion (II) follows because all goats being squares directly implies that some squares must be goats[cite: 114].",
  },
  {
    q_number: 71,
    q_order: 71,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q71",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "AL8 is related to EQ40 in a certain way. In the same way, MF13 is related to QK65. To which of the given options is UO5 related, following the same logic?",
    options: ["XT20", "ZT20", "YT25", "MT25"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "hard",
    tags: ["Analogy", "Alphanumeric Series"],
    solution:
      "The pattern involves letter shifts and a number calculation. For AL8: A(1) + 4 = E(5), L(12) + 5 = Q(17), and $8 \\times 5 = 40$[cite: 115]. For MF13: M(13) + 4 = Q(17), F(6) + 5 = K(11), and $13 \\times 5 = 65$[cite: 115]. For UO5: U(21) + 4 = Y(25), O(15) + 5 = T(20), and $5 \\times 5 = 25$. The term is YT25[cite: 115].",
  },
  {
    q_number: 72,
    q_order: 72,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q72",
    question_type: "mcq",
    correct_answer: "B",
    question:
      "Each of G, J, M, O, R, S, and T has an exam on a different day of a week, starting from Monday and ending on Sunday of the same week. \n\nOnly three people have exams between O and S. S has an exam on the last day of the week. Only one person has an exam between G and J. T has an exam immediately the day before M. R doesn't have an exam on Friday. J has an exam before G.\n\n Who has an exam on Tuesday?",
    options: ["O", "J", "T", "G"],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "hard",
    tags: ["Puzzles", "Order and Ranking"],
    solution:
      "S has an exam on Sunday[cite: 116]. Three people between O and S puts O on Thursday[cite: 116]. J is before G, and one person is between G and J, so J=Monday and G=Wednesday[cite: 117, 118]. T is the day before M, so T=Friday and M=Saturday[cite: 117]. R must be Tuesday[cite: 117]. Thus, R has the exam on Tuesday.",
  },
  {
    q_number: 73,
    q_order: 73,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q73",
    question_type: "mcq",
    correct_answer: "D",
    question: "Which of the following ratios is the least?",
    options: ["4 : 7", "5 : 9", "7 : 13", "8 : 15"],
    subject_id: "quantitative_aptitude",
    difficulty: "easy",
    tags: ["Ratio and Proportion"],
    solution:
      "Converting ratios to decimals: $4/7 \\approx 0.571$, $5/9 \\approx 0.555$, $7/13 \\approx 0.538$, $8/15 \\approx 0.533$[cite: 119]. Comparing these, $8/15$ is the smallest value[cite: 119].",
  },
  {
    q_number: 74,
    q_order: 74,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q74",
    question_type: "mcq",
    correct_answer: "A",
    question:
      "In this question, a question is followed by two statements numbered (I) and (II). You have to decide whether the data provided in the statements are sufficient to answer the question. Read both the statements and decide the appropriate answer. \n\nAmong the five poles—I, N, C, H, and L—each having a different height, which pole is the shortest? \n\n(I) L is shorter than N. H is shorter than I. \n(II) H is taller than L",
    options: [
      "Both statements I and II together are NOT sufficient to Answer the question",
      "Data in statement II alone is sufficient to Answer the question while data in statement I is not",
      "Data in statement I alone is sufficient to Answer the question while data in statement II is not",
      "Both statements I and II together (and not statement I alone or statement II alone) are sufficient to Answer the question",
    ],
    subject_id: "general_intelligence_and_reasoning",
    difficulty: "moderate",
    tags: ["Data Sufficiency", "Ranking"],
    solution:
      "To determine the shortest pole among five (I, N, C, H, L) [cite: 122]: Statement (I) gives L < N and H < I[cite: 122]. Statement (II) gives H > L[cite: 122]. With these, we know H and L are shorter than I and N respectively, but the relative height of C and the final order is not determined[cite: 122, 123]. Both statements together are insufficient[cite: 123].",
  },
  {
    q_number: 75,
    q_order: 75,
    id: "rrb_alp_cbt_1_2026_02_16_shift_3_cen_01_2025_en_q75",
    question_type: "mcq",
    correct_answer: "C",
    question:
      "Which of the following articles in the Indian Constitution states that there shall be a Council of Ministers with the Prime Minister at the head to aid and advise the President who shall, in the exercise of his functions, act in accordance with such advice?",
    options: ["Article 70", "Article 50", "Article 74", "Article 84"],
    subject_id: "general_awareness",
    difficulty: "easy",
    tags: ["Polity", "Indian Constitution"],
    solution:
      "Article 74 of the Indian Constitution mandates that there shall be a Council of Ministers with the Prime Minister at the head to aid and advise the President, who must act in accordance with that advice[cite: 124].",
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
