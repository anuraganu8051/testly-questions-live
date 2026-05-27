// const SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec"; // Put your URL here

const fs = require("fs");

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec";

const myQuestions = [
    {
        "q_number": 1,
        "q_order": 1,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q1",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "Simplify: 2 − [2 − 3{2 − (2 − 4)} ÷ 2]",
        "options": [
            "2",
            "4",
            "6",
            "8"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Simplification",
            "BODMAS"
        ],
        "solution": [
            "According to the BODMAS rule, first solve the innermost parenthesis: (2 − 4) = −2, making the expression inside the curly braces {2 − (−2)} = 4[cite: 1].",
            "Next, multiply by 3 to get 12, and divide by 2 as per the order of operations, resulting in 6 inside the square brackets[cite: 1].",
            "Finally, subtract this result from the initial 2 to evaluate the bracket as (2 − 6) = −4, leading to the final step 2 − (−4) = 6[cite: 1, 2]."
        ]
    },
    {
        "q_number": 2,
        "q_order": 2,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q2",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "Arman starts from Point A and drives 61 km towards west. He then takes a right turn, drives 58 km, turns right and drives 64 km. He then takes a right turn and drives 71 km. He takes a final right turn, drives 3 km and stops at Point P. How far (shortest distance) and towards which direction should he drive in order to reach Point A again? (All turns are 90 degrees turns only unless specified)",
        "options": [
            "15 km to the south",
            "13 km to the north",
            "14 km to the south",
            "12 km to the north"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Direction Sense",
            "Distance Calculation"
        ],
        "solution": [
            "Arman's horizontal movement cancels out perfectly: he travels 61 km West, 64 km East, and 3 km West, keeping him on the same vertical axis as his starting Point A[cite: 3].",
            "His vertical movement consists of 58 km North followed by a right turn directing him 71 km South, leaving him 13 km South of his initial position[cite: 3].",
            "Therefore, to return to Point A from his current location (Point P), he must drive exactly 13 km straight to the North[cite: 3, 4]."
        ]
    },
    {
        "q_number": 3,
        "q_order": 3,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q3",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "A and B can do a piece of work in 10 days, B and C in 15 days and C and A in 20 days. In how many days can C alone do the work?",
        "options": [
            "140 days",
            "130 days",
            "150 days",
            "120 days"
        ],
        "subject_id": "mathematics",
        "difficulty": "hard",
        "tags": [
            "Time and Work",
            "Efficiency"
        ],
        "solution": [
            "Let the total work be the least common multiple of 10, 15, and 20 days, which is 60 units, making the combined efficiencies of (A+B) = 6, (B+C) = 4, and (C+A) = 3 units per day[cite: 5].",
            "Adding these efficiencies yields 2(A+B+C) = 13, meaning the combined efficiency of all three individuals working together is 6.5 units per day[cite: 5, 6].",
            "Subtracting (A+B)'s efficiency (6) from the total (6.5) gives C's solo efficiency as 0.5 units per day, so C alone takes 60 ÷ 0.5 = 120 days to finish the work[cite: 6]."
        ]
    },
    {
        "q_number": 4,
        "q_order": 4,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q4",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Refer to the following number, symbol series and answer the question that follows. Counting to be done from left to right only. All numbers are single-digit numbers. \n\n(Left) ^ 7 + > 6 $ > 2 8 4 6 \\ 2 & 9 ? + ^ # < % (Right) \n\nHow many such numbers are there each of which is immediately preceded by a symbol and also immediately followed by a symbol?",
        "options": [
            "Four",
            "Three",
            "One",
            "Two"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Alphanumeric Series",
            "Pattern Recognition"
        ],
        "solution": [
            "The criteria require identifying single-digit numbers in the series that are sandwiched directly between two symbols[cite: 7, 8].",
            "Scanning the sequence from left to right, we find four instances: 7 is between '^' and '+', 6 is between '>' and '$', 2 is between '\\' and '&', and 9 is between '&' and '?'[cite: 9].",
            "Because there are exactly four numbers matching this specific pattern, the correct answer is 'Four'[cite: 10]."
        ]
    },
    {
        "q_number": 5,
        "q_order": 5,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q5",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Which of the following ratios is the greatest: 8 : 11, 5 : 7, 13 : 17, or 11 : 13?",
        "options": [
            "11 : 13",
            "5 : 7",
            "8 : 11",
            "13 : 17"
        ],
        "subject_id": "mathematics",
        "difficulty": "easy",
        "tags": [
            "Ratio and Proportion",
            "Fractions"
        ],
        "solution": [
            "To accurately compare these ratios, it is easiest to convert each fraction into its decimal equivalent[cite: 11].",
            "Calculating the values yields: 8/11 ≈ 0.727, 5/7 ≈ 0.714, 13/17 ≈ 0.764, and 11/13 ≈ 0.846[cite: 11].",
            "Comparing the decimal results, 0.846 is the largest number, confirming that 11 : 13 is the greatest ratio among the choices[cite: 11, 12]."
        ]
    },
    {
        "q_number": 6,
        "q_order": 6,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q6",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statements. \n\n**Statements:** \nAll cricketers are doctors. \nAll cricketers are pilots. \n\n**Conclusions:** \n(I) Some doctors are pilots. \n(II) All pilots are cricketers.",
        "options": [
            "Only conclusion (II) follows",
            "Both conclusions (I) and (II) follow",
            "Only conclusion (I) follows",
            "Neither conclusion (I) nor (II) follows"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Syllogism",
            "Logical Deduction"
        ],
        "solution": [
            "The provided statements indicate that the entire group of 'cricketers' fits entirely within both the 'doctors' group and the 'pilots' group[cite: 15].",
            "This creates a guaranteed intersection between doctors and pilots where the cricketers are located, meaning at least some doctors are indeed pilots, validating Conclusion (I)[cite: 15, 16].",
            "However, there is no information dictating that the broader 'pilots' group consists only of cricketers, so Conclusion (II) is invalid, leaving only the first conclusion as logically sound[cite: 16]."
        ]
    },
    {
        "q_number": 7,
        "q_order": 7,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q7",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "In a certain code language, \n\n'A # B' means ‘A is the daughter of B’, \n'A @ B' means ‘A is the brother of B’, \n'A + B' means ‘A is the wife of B’ and \n'A - B' means ‘ A is the father of B’. \n\nBased on the above, how is D related to R if ‘D @ M # S - P + R’?",
        "options": [
            "Wife's father",
            "Wife's brother",
            "Father",
            "Brother"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "hard",
        "tags": [
            "Blood Relations",
            "Coded Relations"
        ],
        "solution": [
            "Breaking down the coded expression 'D @ M # S - P + R', we determine that D is the brother of M, and M is the daughter of S, which makes D the son of S[cite: 17, 18].",
            "Continuing the chain, S is the father of P (making D, M, and P siblings), and P is the wife of R[cite: 17, 18].",
            "Since D is the brother of P, and P is married to R, D holds the relationship of being R's wife's brother[cite: 18]."
        ]
    },
    {
        "q_number": 8,
        "q_order": 8,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q8",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "Five friends Varun, Ankit, Neha, Adya and Ruby are of different ages. Only Adya is older than Ankit. Exactly two people are younger than Ruby. Varun is younger than Neha. How many people among them are older than Neha?",
        "options": [
            "Four",
            "Three",
            "Two",
            "One"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Order and Ranking",
            "Age Puzzle"
        ],
        "solution": [
            "The condition that 'Only Adya is older than Ankit' establishes Adya as the oldest and Ankit as the second oldest of the five friends[cite: 19, 20].",
            "Because exactly two people are younger than Ruby, she must occupy the third (middle) position in the age ranking[cite: 20].",
            "With Varun being younger than Neha, Neha must be fourth and Varun fifth, meaning exactly three people (Adya, Ankit, and Ruby) are older than Neha[cite: 20, 21]."
        ]
    },
    {
        "q_number": 9,
        "q_order": 9,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q9",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "When a sound is produced, what travels through the medium?",
        "options": [
            "The disturbance created by the sound source",
            "The particles of the medium",
            "Neither particles nor disturbance",
            "Both the particles and the disturbance"
        ],
        "subject_id": "general_science",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Sound Waves"
        ],
        "solution": [
            "Sound propagates as a mechanical wave requiring a medium to travel, such as air, liquid, or solid[cite: 22].",
            "While the particles of the medium oscillate back and forth around their mean positions, they do not physically travel forward with the wave[cite: 22].",
            "Instead, it is the mechanical disturbance or energy created by the sound source that travels through the medium to reach the listener[cite: 22, 23]."
        ]
    },
    {
        "q_number": 10,
        "q_order": 10,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q10",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which letter-cluster pair DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
        "options": [
            "VW−ZA",
            "MN−QR",
            "OP−ST",
            "EF−HL"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "easy",
        "tags": [
            "Letter Classification",
            "Odd One Out"
        ],
        "solution": [
            "To find the odd pair, calculate the forward positional shift in the English alphabet for corresponding letters in each cluster[cite: 24].",
            "In the pairs VW−ZA, MN−QR, and OP−ST, each corresponding letter is shifted forward by exactly 4 positions (e.g., V+4=Z, M+4=Q)[cite: 25].",
            "The pair EF−HL breaks this consistent pattern because E shifts to H by +3 and F shifts to L by +6, making it the odd one out[cite: 25]."
        ]
    },
    {
        "q_number": 11,
        "q_order": 11,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q11",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "From a point in the interior of an equilateral triangle, the length of the perpendiculars to the three sides are 18 cm, 30 cm and 39 cm respectively. If the area of the triangle is m√k cm², then find the value of m − k⁷.",
        "options": [
            "333",
            "336",
            "363",
            "306"
        ],
        "subject_id": "mathematics",
        "difficulty": "hard",
        "tags": [
            "Geometry",
            "Equilateral Triangle",
            "Area Calculation"
        ],
        "solution": [
            "For any point inside an equilateral triangle, the sum of the perpendiculars to the sides equals the triangle's overall altitude, so $h = 18 + 30 + 39 = 87\\text{ cm}$[cite: 26].",
            "The area of the triangle can be directly calculated using the altitude formula $\\frac{h^2}{\\sqrt{3}}$, which yields $\\frac{87^2}{\\sqrt{3}} = 2523\\sqrt{3}\\text{ cm}^2$, establishing that $m = 2523$ and $k = 3$[cite: 27].",
            "Substituting these specific values into the required expression $m - k^7$ gives $2523 - 3^7 = 2523 - 2187 = 336$[cite: 27]."
        ]
    },
    {
        "q_number": 12,
        "q_order": 12,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q12",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "Which of the following is commonly known as the Indian bee?",
        "options": [
            "Apis florea",
            "Apis cerana indica",
            "Apis dorsata",
            "Apis mellifera"
        ],
        "subject_id": "general_science",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Zoology",
            "Apiculture"
        ],
        "solution": [
            "There are multiple species of honey bees recognized globally for honey production and pollination[cite: 28].",
            "Among the given scientific names, *Apis cerana indica* is the indigenous subspecies native to the Indian subcontinent[cite: 28].",
            "Due to its geographic origin and widespread local use, it is colloquially known as the Indian bee[cite: 28, 29]."
        ]
    },
    {
        "q_number": 13,
        "q_order": 13,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q13",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "What will come in place of the question mark (?) in the following equation, if '+' and '÷' are interchanged and '-' and 'x' are interchanged? \n\n195 + 5 x 44 - 6 ÷ 320 = ?",
        "options": [
            "95",
            "91",
            "113",
            "109"
        ],
        "subject_id": "mathematics",
        "difficulty": "easy",
        "tags": [
            "Mathematical Operations",
            "BODMAS"
        ],
        "solution": [
            "Following the instructions, interchange the operators in the expression 195 + 5 x 44 - 6 ÷ 320 to get the new equation: 195 ÷ 5 - 44 x 6 + 320[cite: 30, 31].",
            "Applying the BODMAS rule, process the division and multiplication first to get 39 - 264 + 320[cite: 31].",
            "Finally, completing the addition and subtraction results in 359 - 264, giving a final simplified value of 95[cite: 31]."
        ]
    },
    {
        "q_number": 14,
        "q_order": 14,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q14",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "24 is related to 74 following a certain logic. Following the same logic, 36 is related to 110. To which of the given options is 51 related, following the same logic? \n\n(NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into their constituent digits. E.g. 13 – Operations on 13 such as adding to/subtracting from/multiplying with 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.)",
        "options": [
            "151",
            "155",
            "266",
            "261"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Number Analogy",
            "Mathematical Logic"
        ],
        "solution": [
            "The task is to find a consistent mathematical operation applied to whole numbers that accurately maps the first number to the second[cite: 32, 34].",
            "Checking the first two pairs shows a pattern of multiplying by 3 and adding 2: (24 × 3) + 2 = 74, and (36 × 3) + 2 = 110[cite: 32, 33].",
            "Applying this exact same logic to the target number 51 gives (51 × 3) + 2 = 153 + 2 = 155[cite: 33, 34]."
        ]
    },
    {
        "q_number": 15,
        "q_order": 15,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q15",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "LOVE is related to QKYC in a certain way based on the English alphabetical order. In the same way, ILSG is related to NHVE. To which of the following is QNVT related, following the same logic?",
        "options": [
            "UKYR",
            "UKXQ",
            "VJXQ",
            "VJYR"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Letter Analogy",
            "Coding-Decoding"
        ],
        "solution": [
            "Analyzing the word 'LOVE' to 'QKYC' uncovers an alternating shift sequence based on alphabetical positions[cite: 35].",
            "The applied pattern shifts the first letter by +5, the second by -4, the third by +3, and the fourth by -2 (e.g., L+5=Q, O-4=K, V+3=Y, E-2=C)[cite: 35, 36].",
            "Utilizing this identical +5, -4, +3, -2 shifting logic on the word 'QNVT' produces Q+5=V, N-4=J, V+3=Y, and T-2=R, resulting in 'VJYR'[cite: 36]."
        ]
    },
    {
        "q_number": 16,
        "q_order": 16,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q16",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "Refer to the following number and symbol series and answer the question that follows. Counting to be done from left to right only. All numbers are single-digit numbers. \n\n(Left) 1 & 5 * 3 ^ 6 £ $ 2 @ 8 % 7 4 ≺ 9 (Right) \n\nHow many such symbols are there, each of which is immediately preceded by an odd number but not immediately followed by an even number?",
        "options": [
            "One",
            "Three",
            "Two",
            "None"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Alphanumeric Series",
            "Symbol Condition"
        ],
        "solution": [
            "By scanning the sequence left to right for an odd number followed by a symbol followed by a non-even character, we locate two valid groups.",
            "The valid sequences are '1 & 5' and '5 * 3', since '5' and '3' are not even numbers.",
            "Therefore, there are exactly two such symbols ('&' and '*') that satisfy the given conditions."
        ]
    },
    {
        "q_number": 17,
        "q_order": 17,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q17",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Three pipes P, Q and R can fill a tank in 6 hours. After working at it together for 2 hours, R is closed, and P and Q can fill the remaining part in 7 hours. Find the number of hours taken by R alone to fill the tank.",
        "options": [
            "14",
            "18",
            "12",
            "16"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Pipes and Cisterns",
            "Time and Work"
        ],
        "solution": [
            "The combined efficiency of pipes P, Q, and R is 1/6 of the tank per hour, meaning in 2 hours they fill 1/3 of the tank.",
            "Pipes P and Q take 7 hours to fill the remaining 2/3, giving them a combined efficiency of 2/21 per hour.",
            "Subtracting P and Q's rate from the total rate gives R's efficiency as 1/14, meaning R alone requires 14 hours to fill the tank."
        ]
    },
    {
        "q_number": 18,
        "q_order": 18,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q18",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "During a sale, 40% of the goods are sold at a 44% profit, 25% of the remaining goods are sold at a 29% profit and the rest are sold at a 39% loss. If there is an overall profit of x%, then what is the value of x?",
        "options": [
            "4.4%",
            "7.5%",
            "15%",
            "10.5%"
        ],
        "subject_id": "mathematics",
        "difficulty": "hard",
        "tags": [
            "Profit and Loss",
            "Percentage"
        ],
        "solution": [
            "Assuming 100 units of goods at a cost of 1 each, the profit on the first 40 units at 44% is 17.6.",
            "The profit on 25% of the remaining 60 units (15 units) at 29% is 4.35, while the 39% loss on the final 45 units is 17.55.",
            "The net profit is 17.6 + 4.35 - 17.55 = 4.4 on a total cost of 100, which equals an overall 4.4% profit."
        ]
    },
    {
        "q_number": 19,
        "q_order": 19,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q19",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "In a certain code language, \n\n‘A + B’ means ‘A is the mother of B’, \n‘A − B’ means ‘A is the brother of B’, \n‘A × B’ means ‘A is the wife of B’ and \n‘A ÷ B’ means ‘A is the father of B’. \n\nHow is M related to K if ‘J × K − L ÷ M + N’?",
        "options": [
            "Wife’s father",
            "Mother’s husband",
            "Brother’s daughter",
            "Father’s brother"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Blood Relations",
            "Coded Relations"
        ],
        "solution": [
            "Decoding the expression 'J × K − L ÷ M + N' reveals that J is the wife of K, K is the brother of L, and L is the father of M.",
            "This establishes L as a male who has a brother K, making K the paternal uncle of L's child, M.",
            "Therefore, from K's perspective, M is his brother's daughter (niece)."
        ]
    },
    {
        "q_number": 20,
        "q_order": 20,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q20",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "If the interest earned during the 2nd year on a certain sum is ₹8063, and the rate of interest is 10% per annum compounded annually, then the sum is:",
        "options": [
            "₹73300",
            "₹73705",
            "₹74250",
            "₹72750"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Compound Interest"
        ],
        "solution": [
            "Let the principal sum be P; the interest for the first year at 10% is 0.1P, making the total amount after year one 1.1P.",
            "The compound interest for the second year is calculated on this new principal, which is 10% of 1.1P, or 0.11P.",
            "Equating this to the given 2nd-year interest (0.11P = 8063) and solving for P yields ₹73,300."
        ]
    },
    {
        "q_number": 21,
        "q_order": 21,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q21",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "Select the triad which follows the same pattern as that followed by the two triads given below. Both pairs follow the same pattern. \n\nGLMT : MQQW \nDQCL : JVGO",
        "options": [
            "FYZN : LDEQ",
            "HNEX : NSIB",
            "LGTM : RLWP",
            "IOYS : OTCV"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "hard",
        "tags": [
            "Letter Series",
            "Analogy"
        ],
        "solution": [
            "Analyzing the first analogy pair GLMT : MQQW, each letter shifts forward by +6, +5, +4, and +3 positions in the alphabet respectively.",
            "This same +6, +5, +4, +3 shifting pattern applies directly to the second pair DQCL : JVGO.",
            "Testing the options, only 'IOYS : OTCV' perfectly matches this sequence: I+6=O, O+5=T, Y+4=C, and S+3=V."
        ]
    },
    {
        "q_number": 22,
        "q_order": 22,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q22",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "What should come in place of the question mark (?) in the given series based on the English alphabetical order? \n\nCLW WFQ QZK KTE ?",
        "options": [
            "ENT",
            "RDF",
            "ECD",
            "ENY"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Letter Series"
        ],
        "solution": [
            "By observing the first letters of each cluster (C, W, Q, K), we see a consistent backward shift of 6 positions in the alphabet.",
            "This identical -6 pattern applies to the second letters (L, F, Z, T) and the third letters (W, Q, K, E).",
            "Applying a -6 shift to the last cluster 'KTE' yields 'ENY' (K-6=E, T-6=N, E-6=Y)."
        ]
    },
    {
        "q_number": 23,
        "q_order": 23,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q23",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Each of K, L, U, G, A, B and W has an exam on a different day of a week starting from Monday and ending on Sunday of the same week. K has an exam on Tuesday. G has exam on the day immediately before U. Only three people have exams between B and L. L has exam on the day immediately before G. U has an exam on Sunday. W has exam on the day immediately after K. How many people have exams before A?",
        "options": [
            "3",
            "2",
            "1",
            "4"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Scheduling Puzzle",
            "Logical Reasoning"
        ],
        "solution": [
            "Based on the clues, K's exam is on Tuesday, W's is on Wednesday, U's is on Sunday, G's is on Saturday, and L's is on Friday.",
            "With three days between B and L (Friday), B must have the exam on Monday, leaving Thursday for A.",
            "Since A is scheduled for Thursday, exactly three people (B on Monday, K on Tuesday, W on Wednesday) have exams before A."
        ]
    },
    {
        "q_number": 24,
        "q_order": 24,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q24",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "Mohit starts from Point A and drives 24 km towards the east. He then takes a right turn, drives 23 km, turns right and drives 26 km. He then takes a right turn and drives 27 km. He takes a final right turn, drives 2 km and stops at Point P. How far (shortest distance) and towards which direction should he drive in order to reach Point A again? (All turns are 90-degree turns only unless specified.)",
        "options": [
            "2 km to the North",
            "4 km to the South",
            "3 km to the South",
            "1 km to the North"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Direction Sense",
            "Distance Calculation"
        ],
        "solution": [
            "Tracking Mohit's movements conceptually, his east and west travels cancel each other out entirely (24km East + 2km East - 26km West = 0).",
            "His north and south travels yield a net displacement of 4km North (27km North - 23km South).",
            "To return to his exact starting Point A, he must simply drive 4km directly to the South."
        ]
    },
    {
        "q_number": 25,
        "q_order": 25,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q25",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "What is the mode of the following data? \n\n55, 50, 48, 43, 55, 41, 54, 51, 41, 45, 53, 54, 52, 41, 49, 54, 41, 49",
        "options": [
            "41",
            "54",
            "55",
            "49"
        ],
        "subject_id": "mathematics",
        "difficulty": "easy",
        "tags": [
            "Statistics",
            "Mode Calculation"
        ],
        "solution": [
            "The mode of a dataset is the value that appears most frequently among the given numbers.",
            "Counting the occurrences of each number, 41 appears four times, which is more frequent than any other value (e.g., 54 appears three times).",
            "Therefore, the mode of this specific dataset is unequivocally 41."
        ]
    },
    {
        "q_number": 26,
        "q_order": 26,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q26",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "A toy is in the form of a solid cone having a radius of 5 cm and a height of 12 cm. It is mounted on a frustum of a solid cone, with the toy’s vertex pointed upwards, and the frustum’s smaller base having a radius of 5 cm. The larger base of the frustum has a radius of 22 cm. The slant height of the frustum is 32 cm. What is the total surface area (in cm2 ) of the toy?",
        "options": [
            "1314π",
            "1413π",
            "1341π",
            "1431π"
        ],
        "subject_id": "mathematics",
        "difficulty": "hard",
        "tags": [
            "Mensuration",
            "Surface Area",
            "Solid Geometry"
        ],
        "solution": [
            "The total surface area of the toy combines the curved surface area (CSA) of the top cone, the CSA of the frustum, and the area of the frustum's bottom base.",
            "The cone's CSA is πrl = π(5)(13) = 65π, the frustum's CSA is π(r1+r2)l = π(5+22)(32) = 864π, and the bottom base area is πr² = π(22)² = 484π.",
            "Adding these values together (65π + 864π + 484π) gives a total surface area of 1413π cm²."
        ]
    },
    {
        "q_number": 27,
        "q_order": 27,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q27",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "In the following number-pairs, the second number is obtained by applying certain mathematical operations to the first number. Select the set in which the numbers are related in the same way as are the numbers of the following sets. \n\n(NOTE : Operations should be performed on the whole numbers, without breaking down the numbers into its constituent digits. E.g. 13 – Operations on 13 such as adding / subtracting /multiplying etc. to 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed). \n\n3 - 28 \n9 - 730",
        "options": [
            "8 - 645",
            "5 - 124",
            "7 - 342",
            "1 - 2"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Number Analogy",
            "Cubes"
        ],
        "solution": [
            "The logical relationship in the given pairs '3 - 28' and '9 - 730' follows the formula: Second Number = (First Number)³ + 1.",
            "For example, 3³ + 1 = 27 + 1 = 28, and 9³ + 1 = 729 + 1 = 730.",
            "Looking at the options, only the pair '1 - 2' follows this rule, as 1³ + 1 = 1 + 1 = 2."
        ]
    },
    {
        "q_number": 28,
        "q_order": 28,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q28",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "What will come in the place of ‘?’ in the following equation, if ‘+’ and ‘-‘ are interchanged and ‘×’ and ‘÷’ are interchanged? \n\n29 - 6 + 19 × 19 ÷ 8 = ?",
        "options": [
            "25",
            "28",
            "29",
            "27"
        ],
        "subject_id": "mathematics",
        "difficulty": "easy",
        "tags": [
            "Mathematical Operations",
            "BODMAS"
        ],
        "solution": [
            "After making the specified mathematical operator swaps, the equation '29 - 6 + 19 × 19 ÷ 8' transforms into '29 + 6 - 19 ÷ 19 × 8'.",
            "Following the BODMAS rule, first perform division (19 ÷ 19 = 1), then multiplication (1 × 8 = 8).",
            "Finally, execute the addition and subtraction from left to right: 29 + 6 - 8 = 35 - 8 = 27."
        ]
    },
    {
        "q_number": 29,
        "q_order": 29,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q29",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "In a certain code language, ‘CASH’ is coded as ‘1937’ and ‘EAHS’ is coded as ‘9163’. What is the code for ‘E’ in the given code language?",
        "options": [
            "3",
            "9",
            "1",
            "6"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "easy",
        "tags": [
            "Coding-Decoding"
        ],
        "solution": [
            "Comparing the letters of 'CASH' and 'EAHS' with their codes '1937' and '9163', we identify common letters A, H, S and common digits 1, 3, 9.",
            "By eliminating the shared elements, the unique letter 'C' corresponds to the unique digit '7', and the unique letter 'E' corresponds to the unique digit '6'.",
            "Therefore, the exact code for the letter 'E' is 6."
        ]
    },
    {
        "q_number": 30,
        "q_order": 30,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q30",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusion(s) logically follow(s) from the statements. \n\n**Statements:** \nAll speakers are radios. \nNo radio is a television. \n\n**Conclusions:** \n(I) No speaker is a television. \n(II) Some televisions are radios.",
        "options": [
            "Only conclusion (I) follows.",
            "Both conclusions (I) and (II) follow.",
            "Neither conclusion (I) nor (II) follows.",
            "Only conclusion (II) follows."
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Syllogism",
            "Logical Deduction"
        ],
        "solution": [
            "The first statement establishes that all 'speakers' fall completely inside the 'radios' category.",
            "The second statement prevents any overlap between 'radios' and 'televisions', which inherently blocks any overlap between 'speakers' and 'televisions'.",
            "Thus, Conclusion (I) is definitively true, while Conclusion (II) contradicts the given fact that no radio is a television."
        ]
    },
    {
        "q_number": 31,
        "q_order": 31,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q31",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "What sum (in ₹) will earn an interest of ₹480 in 3 years at 5% simple interest per year?",
        "options": [
            "3200",
            "3400",
            "3350",
            "3000"
        ],
        "subject_id": "mathematics",
        "difficulty": "easy",
        "tags": [
            "Simple Interest"
        ],
        "solution": [
            "Using the simple interest formula $SI = \\frac{P \\times R \\times T}{100}$, we substitute the given values to get $480 = \\frac{P \\times 5 \\times 3}{100}$.",
            "Solving this equation for the principal amount (P) gives $P = \\frac{480 \\times 100}{15}$.",
            "Calculating the result yields a principal sum of ₹3200."
        ]
    },
    {
        "q_number": 32,
        "q_order": 32,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q32",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "What should come in place of the question mark (?) in the given series? r\n\n64 68 80 84 96 100 112 ?",
        "options": [
            "124",
            "118",
            "116",
            "120"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "easy",
        "tags": [
            "Number Series"
        ],
        "solution": [
            "The number series follows an alternating addition pattern where consecutive terms increase by +4, and then by +12.",
            "Tracking the sequence (+4, +12, +4, +12, +4, +12), the last operation performed is $100 + 12 = 112$.",
            "To find the next number in the series, we apply the +4 step, resulting in $112 + 4 = 116$."
        ]
    },
    {
        "q_number": 33,
        "q_order": 33,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q33",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "Refer to the following letter series and answer the question that follows. Counting to be done from left to right only. \n\n(Left) A Q D F H S I C X Z A Q D F H G U Z A O G U K (Right) \n\nHow many such consonants are there, each of which is immediately preceded by a vowel and also immediately followed by a vowel?",
        "options": [
            "Three",
            "One",
            "None",
            "Two"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Alphanumeric Series",
            "Pattern Recognition"
        ],
        "solution": [
            "The condition asks us to scan the sequence for a consonant that is sandwiched directly between two vowels (a V-C-V pattern).",
            "Checking the sequence carefully, we identify exactly two valid instances: 'U Z A' (where Z is flanked by U and A) and 'O G U' (where G is flanked by O and U).",
            "Since there are only two such consonants meeting the criteria, the correct answer is 'Two'."
        ]
    },
    {
        "q_number": 34,
        "q_order": 34,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q34",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "On reaching an organ or tissue, arteries divide into smaller and smaller vessels. The smallest vessels have walls that are one cell thick and are called:",
        "options": [
            "arteries",
            "capillaries",
            "veins",
            "arterioles"
        ],
        "subject_id": "general_science",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Circulatory System"
        ],
        "solution": [
            "Arteries are blood vessels that transport oxygenated blood away from the heart, gradually branching into smaller arterioles within organs.",
            "These eventually divide into microscopic, single-cell-thick vessels known as capillaries.",
            "The extremely thin walls of capillaries allow for the efficient exchange of gases, nutrients, and waste products at the cellular level."
        ]
    },
    {
        "q_number": 35,
        "q_order": 35,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q35",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "Each of Akarsh, Bindu, Chetu, Divyansh, Ekam, Fatima and Gudiya has an exam on a different day of a week starting from Monday and ending on Sunday of the same week. Only one person has exam after Ekam. Only two persons have exam before Akarsh. Bindu has exam immediately before Divyansh and only one person has exam between Divyansh and Gudiya. Gudiya has exam on Sunday. Chetu's exam is not on the first day of the week. On which day does Chetu have the exam?",
        "options": [
            "Friday",
            "Tuesday",
            "Wednesday",
            "Monday"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Scheduling Puzzle",
            "Logical Reasoning"
        ],
        "solution": [
            "Based on the clues, Ekam is on Saturday (only one after him), Akarsh is on Wednesday (only two before him), and Gudiya is on Sunday.",
            "With Bindu testing immediately before Divyansh, and exactly one person between Divyansh and Gudiya(Sunday), Divyansh must be Friday and Bindu Thursday.",
            "This leaves Monday and Tuesday for Fatima and Chetu; since Chetu cannot be on the first day, his exam falls on Tuesday."
        ]
    },
    {
        "q_number": 36,
        "q_order": 36,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q36",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "This question is based on the five, three-digit numbers given below. \n\n(Left) 629 574 315 681 459 (Right) \n(Example- 697 – First digit = 6, second digit = 9 and third digit = 7) \n\nWhat will be the resultant if the second digit of the highest number is added to the third digit of the lowest number?",
        "options": [
            "11",
            "10",
            "12",
            "13"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "easy",
        "tags": [
            "Number Operations"
        ],
        "solution": [
            "First, identify the highest number in the given series, which is 681, and extract its second digit, which is 8.",
            "Next, locate the lowest number in the series, which is 315, and extract its third digit, which is 5.",
            "Finally, adding these two specific digits together yields the required resultant: $8 + 5 = 13$."
        ]
    },
    {
        "q_number": 37,
        "q_order": 37,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q37",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "Each vowel in the word CRUMBLE is changed to the letter immediately following it in the English alphabetical order and each consonant is changed to the letter immediately preceding it in the English alphabetical order. Which of the following letters will be third from the left in the new group of letters thus formed?",
        "options": [
            "A",
            "Q",
            "L",
            "V"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "easy",
        "tags": [
            "Coding-Decoding",
            "Alphabet Operations"
        ],
        "solution": [
            "Applying the specific transformation rules to the word 'CRUMBLE', the vowels shift +1 (U->V, E->F) and the consonants shift -1 (C->B, R->Q, M->L, B->A, L->K).",
            "This process generates a completely new arranged sequence of letters: 'BQVLAKF'.",
            "Counting from the left side of this newly formed sequence, the third letter is 'V'."
        ]
    },
    {
        "q_number": 38,
        "q_order": 38,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q38",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "A machine does 1000 J of work in 5 seconds. Its power is:",
        "options": [
            "100 W",
            "500 W",
            "200 W",
            "50 W"
        ],
        "subject_id": "general_science",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Work and Power"
        ],
        "solution": [
            "In physics, power is defined as the rate at which work is done, and it is calculated using the formula $Power = \\frac{Work}{Time}$.",
            "By substituting the values provided in the problem into the formula, we get $Power = \\frac{1000\\text{ J}}{5\\text{ s}}$.",
            "This calculation results in an output of 200 Watts (W)."
        ]
    },
    {
        "q_number": 39,
        "q_order": 39,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q39",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "A speedboat, whose speed is 16 km/hr in still water, travels 40 km downstream and returns in a total of 6 hours 24 minutes. What is the speed of the stream (in km/hr)?",
        "options": [
            "3√7",
            "2√14",
            "3√14",
            "2√7"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Boats and Streams",
            "Speed Distance Time"
        ],
        "solution": [
            "Let the stream's speed be $v$; the time taken to travel downstream is $\\frac{40}{16+v}$ and upstream is $\\frac{40}{16-v}$, summing to 6 hours and 24 minutes (6.4 hours).",
            "Setting up the algebraic equation gives $\\frac{40}{16+v} + \\frac{40}{16-v} = 6.4$, which simplifies to $256 - v^2 = 200$.",
            "Solving for $v^2$ gives 56, meaning the speed of the stream is $\\sqrt{56}$, which further simplifies to $2\\sqrt{14}\\text{ km/hr}$."
        ]
    },
    {
        "q_number": 40,
        "q_order": 40,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q40",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "Select the pair which follows the same pattern as that followed by the two pairs given below. Both pairs follow the same pattern. \n\nALI : BIE \nIIK : JFG",
        "options": [
            "FQO : FNJ",
            "IPN : IMI",
            "BFK : BBG",
            "CJE : DGA"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Letter Analogy"
        ],
        "solution": [
            "The letter analogy follows a precise positional shift pattern where the corresponding letters shift by +1, -3, and -4 positions in the alphabet respectively.",
            "For example, evaluating the first pair 'ALI : BIE' verifies this: A+1=B, L-3=I, and I-4=E.",
            "Applying this exact same logic to the given options, only the pair 'CJE : DGA' matches the pattern successfully (C+1=D, J-3=G, E-4=A)."
        ]
    },
    {
        "q_number": 41,
        "q_order": 41,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q41",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "Each letter in the word VISION is changed to the letter immediately following it in the English alphabetical order, and then all the letters thus formed are arranged in reverse alphabetical order. Which letter will be fourth from the left?",
        "options": [
            "U",
            "W",
            "O",
            "T"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Word Operations",
            "Alphabetical Arrangement"
        ],
        "solution": [
            "First, systematically shift every letter in the word 'VISION' forward by one alphabetical position to generate the new sequence 'WJTPJO'.",
            "Next, rearrange these generated letters in reverse alphabetical order (descending from Z to A), which results in 'WTPOJJ'.",
            "Finally, identifying the fourth character from the left side of this newly sorted sequence gives the letter 'O'."
        ]
    },
    {
        "q_number": 42,
        "q_order": 42,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q42",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "If the mean of 10 observations $x_1, x_2, \\dots, x_{10}$ is 20, then what is the value of $\\sum_{i=1}^{10} \\left(\\frac{3x_i - 4}{5}\\right)$?",
        "options": [
            "113",
            "111",
            "112",
            "110"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Statistics",
            "Mean Calculation"
        ],
        "solution": [
            "Given that the mean of 10 observations is 20, the total sum of all the observations ($\\sum x_i$) equals $10 \\times 20 = 200$.",
            "The target expression $\\sum_{i=1}^{10} \\left(\\frac{3x_i - 4}{5}\\right)$ can be separated linearly into $\\frac{3}{5}\\sum x_i - \\sum \\frac{4}{5}$.",
            "Substituting the sum value into the expanded expression yields $\\frac{3}{5}(200) - 10\\left(\\frac{4}{5}\\right) = 120 - 8 = 112$."
        ]
    },
    {
        "q_number": 43,
        "q_order": 43,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q43",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "In $\\triangle PQR$, points M and N lie on sides PQ and PR respectively, such that $MN \\parallel QR$. If $PM:QM = 4:7$ and the area of $\\triangle PMN = 36\\text{ m}^2$, then find the area of trapezium $MNRQ$.",
        "options": [
            "236.25 cm²",
            "216.36 cm²",
            "222.86 cm²",
            "248.15 cm²"
        ],
        "subject_id": "mathematics",
        "difficulty": "hard",
        "tags": [
            "Geometry",
            "Similar Triangles",
            "Mensuration"
        ],
        "solution": [
            "Because $MN \\parallel QR$, $\\triangle PMN$ is similar to $\\triangle PQR$, meaning the ratio of their areas is the square of the ratio of their corresponding sides: $\\left(\\frac{4}{11}\\right)^2 = \\frac{16}{121}$.",
            "With the area of $\\triangle PMN = 36\\text{ m}^2$ (representing 16 ratio units), the total area of $\\triangle PQR$ (121 units) is calculated as $121 \\times \\left(\\frac{36}{16}\\right) = 272.25\\text{ m}^2$.",
            "The area of the trapezium MNRQ is simply the difference between the two triangles: $272.25 - 36 = 236.25\\text{ m}^2$."
        ]
    },
    {
        "q_number": 44,
        "q_order": 44,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q44",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "A question is followed by two statements numbered (I) and (II). You have to decide whether the data provided in the statements are sufficient to answer the question. Read both the statements and decide the appropriate answer. \n\nQ. Four people – Arvind, Bipin, Chetak, and Divyesh – are seated in a row facing south. \n\nWho is seated second from the left end? \n(I) Bipin is seated immediately to the right of Arvind. \n(II) Divyesh is seated at the extreme right end.",
        "options": [
            "Data in Statement I alone is sufficient to answer the question while data in Statement II is not",
            "Data in both statements I and II together are NOT sufficient to answer the question",
            "Data in both statements I and II together (and not statement I alone or statement II alone) are sufficient to answer the question",
            "Data in Statement II alone is sufficient to answer the question while data in Statement I is not"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Data Sufficiency",
            "Seating Arrangement"
        ],
        "solution": [
            "Statement (II) anchors Divyesh at the extreme right end, while Statement (I) places Bipin immediately to the right of Arvind.",
            "Because the row is facing south, the directions 'left' and 'right' reverse relative to the observer, permitting multiple valid seating combinations for the remaining three individuals.",
            "Since we cannot definitively pinpoint exactly who occupies the second seat from the left end, the combined data from both statements remains insufficient."
        ]
    },
    {
        "q_number": 45,
        "q_order": 45,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q45",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "In this question, a question is followed by two statements numbered (I) and (II). You have to decide whether the data provided in the statements are sufficient to answer the question. Read both the statements and decide the appropriate answer. \n\nAmong the five poles—R, A, M, E, and N—each having a different height, which pole is the shortest? \n\n(I) N is taller than M \n(II) E is taller than N.R is only shorter than one pole",
        "options": [
            "Data in statement I alone is sufficient to answer the question while data in statement II is not",
            "Data in statement II alone is sufficient to answer the question while data in statement I is not",
            "Both statements I and II together (and not statement I alone or statement II alone) are sufficient to answer the question",
            "Both statements I and II together are NOT sufficient to answer the question"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Data Sufficiency",
            "Order and Ranking"
        ],
        "solution": [
            "Statement (II) establishes R as the second tallest pole. Combined with Statement (I) ($N > M$) and Statement (II) ($E > N$), we can deduce the relative hierarchy $E > N > M$.",
            "While we possess a clear comparative sequence for E, N, and M, neither statement provides any comparative data regarding the height of pole A.",
            "Because pole A's relative position is entirely unknown, both statements utilized together are insufficient to definitively conclude which pole is the shortest."
        ]
    },
    {
        "q_number": 46,
        "q_order": 46,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q46",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Six friends D, E, F, G, J and K are sitting in a straight line facing north. No one sits to the right of K. Only one person sits between F and K. Only three people sit between K and J. G sits at some place to the left of D but at some place to the right of E. How many people sit between E and D?",
        "options": [
            "Three",
            "Four",
            "Two",
            "One"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Linear Seating Arrangement",
            "Logical Reasoning"
        ],
        "solution": [
            "Since no one sits to the right of K, K must be at the extreme right (position 6). With one person between F and K, F is at position 4.",
            "Three people sit between K and J, placing J at position 2. This leaves positions 1, 3, and 5 empty for E, G, and D.",
            "Because G is to the right of E and left of D, their order must be E, G, D, filling positions 1, 3, and 5 respectively.",
            "The final arrangement from left to right is E, J, G, F, D, K. There are exactly three people (J, G, F) sitting between E and D."
        ]
    },
    {
        "q_number": 47,
        "q_order": 47,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q47",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Anand purchased an item and spent ₹175 on its repair. He then sold it to Bharath at a profit of 25%. Later, Bharath sold the item for ₹3,402, incurring a loss of 58%. What was Anand’s cost (in ₹) of the item just before selling it to Bharath?",
        "options": [
            "6480",
            "6478",
            "6481",
            "6483"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Profit and Loss"
        ],
        "solution": [
            "Bharath sold the item for ₹3402 at a 58% loss, meaning ₹3402 represents 42% of his cost price. Thus, Bharath's cost price was $3402 \\div 0.42 = 8100$.",
            "Bharath's cost price of ₹8100 is equivalent to Anand's selling price. Since Anand sold it at a 25% profit, this ₹8100 represents 125% of Anand's total cost.",
            "Anand's total cost just before selling (which already includes the initial purchase and repair) is $8100 \\div 1.25 = 6480$."
        ]
    },
    {
        "q_number": 48,
        "q_order": 48,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q48",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "What should come in place of the question mark (?) in the given series based on the English alphabetical order? \n\nDHS HLW LPA PTE ?",
        "options": [
            "TXS",
            "TCD",
            "TXI",
            "TIX"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "easy",
        "tags": [
            "Letter Series",
            "Alphabetical Shifts"
        ],
        "solution": [
            "By analyzing the first letters of each cluster (D, H, L, P), we observe a consistent forward shift of +4 in the English alphabet, so P+4 = T.",
            "The second letters (H, L, P, T) follow the exact same +4 sequence, making the next letter T+4 = X.",
            "The third letters (S, W, A, E) also shift by +4 cyclically through the alphabet, meaning E+4 = I.",
            "Combining these individual shifts, the next letter cluster in the series is 'TXI'."
        ]
    },
    {
        "q_number": 49,
        "q_order": 49,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q49",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "A shopkeeper sells an item for ₹324.3 after giving two successive discounts of 60% and 31% on its marked price. Had he not given any discount, he would have earned a profit of 25%. What is the cost price (in ₹) of the item?",
        "options": [
            "947",
            "917",
            "940",
            "968"
        ],
        "subject_id": "mathematics",
        "difficulty": "hard",
        "tags": [
            "Profit, Loss and Discount"
        ],
        "solution": [
            "Applying two successive discounts of 60% and 31% on the Marked Price (MP) means the Selling Price (SP) is $MP \\times (1 - 0.60) \\times (1 - 0.31)$.",
            "This simplifies to $MP \\times 0.40 \\times 0.69 = MP \\times 0.276$. Given the SP is ₹324.3, we find the MP: $324.3 \\div 0.276 = 1175$.",
            "The shopkeeper would earn a 25% profit if sold at the MP of 1175. Therefore, the Cost Price (CP) is $1175 \\div 1.25 = 940$."
        ]
    },
    {
        "q_number": 50,
        "q_order": 50,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q50",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "If $4x^2 + \\frac{1}{4x^2} = 14$, what is the positive value of $x + \\frac{1}{4x}$?",
        "options": [
            "1",
            "4",
            "2",
            "8"
        ],
        "subject_id": "mathematics",
        "difficulty": "hard",
        "tags": [
            "Algebra",
            "Quadratic Equations"
        ],
        "solution": [
            "We are given the equation $4x^2 + \\frac{1}{4x^2} = 14$ and need to determine the value of the expression $x + \\frac{1}{4x}$.",
            "By substituting $u = 4x^2$, we can solve the resulting quadratic equation $u + \\frac{1}{u} = 14$, which yields $x = \\frac{2 + \\sqrt{3}}{2}$ (taking the positive root).",
            "Substituting this exact value of $x$ into our target expression gives $\\frac{2 + \\sqrt{3}}{2} + \\frac{2 - \\sqrt{3}}{2}$, which perfectly simplifies to 2."
        ]
    },
    {
        "q_number": 51,
        "q_order": 51,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q51",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Select the set in which the numbers are related in the same way as are the numbers of the following sets. \n\n(NOTE : Operations should be performed on the whole numbers, without breaking down the numbers into its constituent digits. E.g. 13 – Operations on 13 such as adding / subtracting /multiplying etc. to 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed) (18, 5, 85) (11, 7, 72)",
        "options": [
            "(15, 6, 85)",
            "(10, 8, 85)",
            "(8, 4, 32)",
            "(9, 7, 68)"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Number Puzzle",
            "Analogy"
        ],
        "solution": [
            "Analyzing the first set (18, 5, 85), the pattern is to multiply the first two numbers and subtract 5: $(18 \\times 5) - 5 = 90 - 5 = 85$.",
            "This logic holds true for the second set (11, 7, 72) as well: $(11 \\times 7) - 5 = 77 - 5 = 72$.",
            "Applying this pattern to the options, only set (15, 6, 85) matches successfully: $(15 \\times 6) - 5 = 90 - 5 = 85$."
        ]
    },
    {
        "q_number": 52,
        "q_order": 52,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q52",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Which of the following functions of mitochondria makes it a powerhouse of the cell?",
        "options": [
            "Generation of ATP",
            "Generation of heat",
            "Generation of enzymes",
            "Generation of NADPH"
        ],
        "subject_id": "general_science",
        "difficulty": "easy",
        "tags": [
            "Cell Biology",
            "Mitochondria"
        ],
        "solution": [
            "Mitochondria are membrane-bound cell organelles often referred to as the powerhouse of the cell.",
            "This nickname is earned because their primary function is the generation of adenosine triphosphate (ATP) through cellular respiration.",
            "ATP serves as the main energy-carrying molecule used to power the vast majority of biochemical reactions within the cell."
        ]
    },
    {
        "q_number": 53,
        "q_order": 53,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q53",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "Refer to the following letter series and answer the question that follows. Counting to be done from left to right only. \n\n(Left) F J A F Y H J I D X Q O B C O P O G F I O G (Right) \n\nHow many such consonants are there, each of which is immediately preceded by a consonant and also immediately followed by a consonant?",
        "options": [
            "5",
            "4",
            "6",
            "3"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Letter Series",
            "Pattern Recognition"
        ],
        "solution": [
            "The criteria ask us to locate a consonant that is sandwiched directly between two other consonants (a C-C-C pattern).",
            "Scanning the string 'F J A F Y H J I D X Q O B C O P O G F I O G', we find three such instances.",
            "These specific middle consonants are 'Y' (in F-Y-H), 'H' (in Y-H-J), and 'X' (in D-X-Q), making a total of 3 valid matches."
        ]
    },
    {
        "q_number": 54,
        "q_order": 54,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q54",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which letter-cluster pair DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
        "options": [
            "OL - JG",
            "UR - PM",
            "SP - LJ",
            "LI - GD"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Letter Classification",
            "Odd One Out"
        ],
        "solution": [
            "Checking the alphabetical distance between the letters in each sub-pair, 'OL' is O-3=L, and 'JG' is J-3=G.",
            "This consistent -3 jump rule applies perfectly to 'UR - PM' (U-3=R, P-3=M) and 'LI - GD' (L-3=I, G-3=D).",
            "However, in 'SP - LJ', while S-3=P holds true, L-2=J breaks the pattern, making it the odd one out."
        ]
    },
    {
        "q_number": 55,
        "q_order": 55,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q55",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "In a certain code language, ‘SONG’ is coded as ‘9785’ and ‘GONE’ is coded as ‘5867’. What is the code for ‘E’ in the given code language?",
        "options": [
            "7",
            "8",
            "5",
            "6"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "easy",
        "tags": [
            "Coding-Decoding",
            "Number Substitution"
        ],
        "solution": [
            "The words 'SONG' (9785) and 'GONE' (5867) share three common letters: O, N, and G.",
            "Their corresponding number codes also share three common digits: 7, 8, and 5.",
            "By eliminating the shared elements, the unique letter 'E' in 'GONE' must correspond to the unique remaining digit in its code, which is 6."
        ]
    },
    {
        "q_number": 56,
        "q_order": 56,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q56",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "L, K, H, M, Z and U live on six different floors of the same building. The lowermost floor in the building is numbered 1, the floor above it is numbered 2 and so on till the topmost floor is numbered 6. L lives immediately below H. Z lives immediately below U. \nOnly three people live between M and Z. K does not live on the topmost floor. H does not live on any floors below U. How many people live between H and K?",
        "options": [
            "Four",
            "One",
            "Three",
            "Two"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "hard",
        "tags": [
            "Floor Puzzle",
            "Logical Reasoning"
        ],
        "solution": [
            "We have specific pairs: L is right below H, and Z is right below U. Since H cannot be below U, the pair (H, L) must be placed physically above the pair (U, Z).",
            "Three people live between M and Z. If U is on floor 3 and Z is on floor 2, M perfectly fits on floor 6 (topmost).",
            "This forces H to floor 5, L to floor 4, and leaves K for floor 1 (satisfying the rule that K is not topmost).",
            "The final top-to-bottom layout is M, H, L, U, Z, K. The people between H(5) and K(1) are L, U, and Z (a total of three people)."
        ]
    },
    {
        "q_number": 57,
        "q_order": 57,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q57",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "The reaction of sodium hydrogen carbonate upon heating produces:",
        "options": [
            "Sodium hydroxide, oxygen, and carbon monoxide at high temperature",
            "Sodium carbonate, water, and carbon dioxide gas during cooking",
            "Sodium chloride, water, and hydrogen gas under normal heating",
            "Sodium sulfate, hydrogen, and carbon dioxide when strongly heated"
        ],
        "subject_id": "general_science",
        "difficulty": "easy",
        "tags": [
            "Chemistry",
            "Chemical Reactions"
        ],
        "solution": [
            "Sodium hydrogen carbonate (NaHCO₃), commonly known as baking soda, undergoes a thermal decomposition reaction upon heating.",
            "The chemical equation for this breakdown is $2NaHCO_3 \\rightarrow Na_2CO_3 + H_2O + CO_2$.",
            "This demonstrates that the process yields sodium carbonate, water vapor, and carbon dioxide gas."
        ]
    },
    {
        "q_number": 58,
        "q_order": 58,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q58",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "If ‘A’ stands for ‘÷’, ‘B’ stands for ‘×’, ‘C’ stands for ‘+’ and ‘D’ stands for ‘−’, then what will come in place of the question mark (?) in the following equation? \n\n26 A 2 C 14 B 4 D 18 = ?",
        "options": [
            "62",
            "44",
            "70",
            "51"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "easy",
        "tags": [
            "Mathematical Operations",
            "BODMAS"
        ],
        "solution": [
            "By substituting the given letter codes with their corresponding mathematical operators, the expression '26 A 2 C 14 B 4 D 18' becomes '26 ÷ 2 + 14 × 4 - 18'.",
            "Following the BODMAS rule, perform the division and multiplication first: $13 + 56 - 18$.",
            "Completing the addition and subtraction from left to right yields $69 - 18 = 51$."
        ]
    },
    {
        "q_number": 59,
        "q_order": 59,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q59",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "A student's marks were incorrectly entered as 32 instead of 96. Due to this error, the average marks of the class decreased by 1. Find the total number of students in the class.",
        "options": [
            "48",
            "54",
            "45",
            "51"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Averages",
            "Error Correction"
        ],
        "solution": [
            "The total reduction in the sum of the class's marks due to the incorrect data entry is $96 - 32 = 64$.",
            "Because this specific numerical error caused the class average to decrease by exactly 1 mark per student, the total number of students must be $64 \\div 1 = 64$.",
            "*(Note: As 64 is not present in the given options, the official exam question likely contained a typo where the intended correct mark was 80, which would yield $80 - 32 = 48$ students.)*"
        ]
    },
    {
        "q_number": 60,
        "q_order": 60,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q60",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "A, B, C, D, E, F and G live on seven different floors of the same building. The lowermost floor in the building is numbered 1, the floor above it is numbered 2 and so on till the topmost floor is numbered 7. Only two persons live above C. Only two persons live between C and E. B lives immediately above E. D lives immediately below F. A does not live on the lowermost floor. On which floor number does A live?",
        "options": [
            "Floor number 3",
            "Floor number 4",
            "Floor number 2",
            "Floor number 6"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "hard",
        "tags": [
            "Floor Puzzle",
            "Vertical Arrangement"
        ],
        "solution": [
            "Since only two persons live above C, C must be stationed on floor 5. With two persons between C and E, E must be placed on floor 2 (as floor 8 doesn't exist).",
            "B lives immediately above E, placing B securely on floor 3. D lives immediately below F, so they occupy an adjacent pair of floors; the only open pair is 7 and 6, so F is on 7 and D is on 6.",
            "The remaining individuals are A and G for floors 4 and 1. Since A cannot be on the lowermost floor, A must live on floor 4, leaving floor 1 for G."
        ]
    },
    {
        "q_number": 61,
        "q_order": 61,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q61",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Which of the following cities hosted World Para Athletics Championships 2025?",
        "options": [
            "New Delhi",
            "Mumbai",
            "Jaipur",
            "Bengaluru"
        ],
        "subject_id": "general_awareness",
        "difficulty": "easy",
        "tags": [
            "Current Affairs",
            "Sports"
        ],
        "solution": [
            "The 2025 World Para Athletics Championships were hosted by New Delhi, India[cite: 150].",
            "This major international multi-sport event featured athletes with physical and intellectual disabilities competing in various track and field events."
        ]
    },
    {
        "q_number": 62,
        "q_order": 62,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q62",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "What should come in place of ? in the given series? 36 40 46 50 56 ?",
        "options": [
            "60",
            "61",
            "62",
            "59"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "easy",
        "tags": [
            "Number Series"
        ],
        "solution": [
            "The series follows a consistent alternating addition pattern of +4 and +6[cite: 151].",
            "Starting from 36, the steps are 36+4=40, 40+6=46, 46+4=50, and 50+6=56[cite: 151, 152].",
            "Following this exact alternating sequence, the next logical step is to add 4, giving 56 + 4 = 60[cite: 152]."
        ]
    },
    {
        "q_number": 63,
        "q_order": 63,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q63",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "What is the overall percentage increase in a number if it is increased successively by 10%, 20%, and 15%?",
        "options": [
            "51.8%",
            "45.8%",
            "41.8%",
            "55.8%"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Percentage",
            "Successive Increment"
        ],
        "solution": [
            "Let the initial number be 100. Successive increases of 10%, 20%, and 15% mean multiplying by the respective factors: $100 \\times 1.10 \\times 1.20 \\times 1.15$[cite: 153].",
            "Calculating this sequence yields $100 \\times 1.32 \\times 1.15 = 151.8$.",
            "Since the final value is 151.8, the overall percentage increase from the original 100 is precisely 51.8%[cite: 153]."
        ]
    },
    {
        "q_number": 64,
        "q_order": 64,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q64",
        "question_type": "mcq",
        "correct_answer": "A",
        "question": "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which letter-cluster pair DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
        "options": [
            "AW - KP",
            "AC-DF",
            "PR- SU",
            "GI-JL"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "medium",
        "tags": [
            "Letter Classification",
            "Odd One Out"
        ],
        "solution": [
            "In the pairs AC-DF, PR-SU, and GI-JL, both letter clusters have an internal gap of +2, and the second cluster starts exactly +1 from the end of the first (e.g., A+2=C, C+1=D, D+2=F)[cite: 155].",
            "However, in the pair AW-KP, the gap between A and W is +22, and K to P is +5[cite: 155].",
            "This completely breaks the established +2 and +1 sequence pattern, making 'AW - KP' the odd one out[cite: 154, 155]."
        ]
    },
    {
        "q_number": 65,
        "q_order": 65,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q65",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "The simplified value of $\\left(\\frac{\\sqrt[3]{2744}}{\\sqrt[4]{4096}}\\right) \\times \\frac{4}{42} \\times 84$ is",
        "options": [
            "15",
            "13",
            "22",
            "14"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Simplification",
            "Roots"
        ],
        "solution": [
            "First, calculate the required roots: the cube root of 2744 is 14 ($14^3 = 2744$), and the fourth root of 4096 is 8 ($8^4 = 4096$)[cite: 156].",
            "Substituting these extracted roots into the original expression provides the equation: $(14/8) \\times (4/42) \\times 84$[cite: 156].",
            "Simplifying this expression yields $(7/4) \\times (4/42) \\times 84 = (1/6) \\times 84 = 14$[cite: 156, 157]."
        ]
    },
    {
        "q_number": 66,
        "q_order": 66,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q66",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "A sum of ₹5,890 is divided between Alok, Gita and Suresh such that if their shares are decreased by ₹320, ₹590 and ₹750, respectively, then they are in the ratio of 9 : 3 : 6. \n\nWhat is the original share of Gita?",
        "options": [
            "₹1,209",
            "₹1,295",
            "₹1,157",
            "₹1,380"
        ],
        "subject_id": "mathematics",
        "difficulty": "hard",
        "tags": [
            "Ratio and Proportion"
        ],
        "solution": [
            "The total deduction from the shares is ₹320 + ₹590 + ₹750 = ₹1660, so the newly divided amount is ₹5890 - ₹1660 = ₹4230[cite: 157, 158].",
            "The new shares are in the ratio 9 : 3 : 6, meaning 18 total parts equal ₹4230, which makes one part worth ₹235 ($4230 \\div 18$)[cite: 158].",
            "Gita's new share is 3 parts ($3 \\times 235 = 705$), meaning her original share before her ₹590 deduction was ₹705 + ₹590 = ₹1,295[cite: 158]."
        ]
    },
    {
        "q_number": 67,
        "q_order": 67,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q67",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "There are 2,100 members in a local group. In 2019, the number of members increased by 15%. In 2020, however, the number decreased by 20%. What is the total number of members after these two changes?",
        "options": [
            "1836",
            "1905",
            "1932",
            "1754"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Percentage"
        ],
        "solution": [
            "The group begins with 2,100 members. A 15% increase in 2019 elevates the total to $2100 \\times 1.15 = 2415$ members[cite: 159, 160].",
            "The subsequent 20% decrease in 2020 must be calculated on this new total, yielding $2415 \\times 0.80 = 1932$ members[cite: 160].",
            "Therefore, the total number of members remaining after both consecutive percentage changes is 1932[cite: 161]."
        ]
    },
    {
        "q_number": 68,
        "q_order": 68,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q68",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "Why is a colloid considered stable?",
        "options": [
            "Its particles react chemically with the dispersion medium.",
            "Its particles can be separated easily by filtration.",
            "Its particles do not settle down when left undisturbed.",
            "Its particles dissolve completely in the dispersion medium."
        ],
        "subject_id": "general_science",
        "difficulty": "easy",
        "tags": [
            "Chemistry",
            "Colloids"
        ],
        "solution": [
            "A colloid is considered chemically stable primarily because its dispersed particles do not settle down to the bottom under the influence of gravity when left undisturbed[cite: 162, 163].",
            "The particles are small enough to remain continuously suspended within the dispersion medium due to continuous random collisions known as Brownian motion."
        ]
    },
    {
        "q_number": 69,
        "q_order": 69,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q69",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "A racer car covers the first 160 km at a speed of 80 km/hr, another 160 km at 120 km/hr and the last 160 km at 80 km/hr. Find out average speed of the racer car for the entire journey.",
        "options": [
            "100 km/hr",
            "95 km/hr",
            "90 km/hr",
            "105 km/hr"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Time Speed and Distance",
            "Average Speed"
        ],
        "solution": [
            "Average speed is calculated by dividing total distance by total time. The total distance covered by the racer is 160 + 160 + 160 = 480 km[cite: 163, 164].",
            "The time taken for each segment is $160/80 = 2$ hrs, $160/120 = 4/3$ hrs, and $160/80 = 2$ hrs, totaling exactly $16/3$ hours[cite: 163, 164].",
            "Dividing the total distance by total time gives $480 \\div (16/3) = 480 \\times 3 / 16 = 90$ km/hr average speed[cite: 165]."
        ]
    },
    {
        "q_number": 70,
        "q_order": 70,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q70",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "D, E, F, G, K, L, and M are sitting around a circular table, facing the centre of the table. F sits fourth to the left of E. M sits fourth to the right of G. Only two people sit between E and G when counted from the left of E. D is not an immediate neighbour of M or E. K is not an immediate neighbour of D. \n\nWho sits third to the right of L?",
        "options": [
            "M",
            "F",
            "K",
            "D"
        ],
        "subject_id": "general_intelligence_reasoning",
        "difficulty": "hard",
        "tags": [
            "Circular Seating Arrangement"
        ],
        "solution": [
            "Numbering the seats 1 to 7 clockwise (facing center means left is clockwise). Place E at 1, making F at 5 (fourth left). Since two people sit between E and G counting from E's left, G occupies seat 4[cite: 166, 167].",
            "M is fourth to the right (anticlockwise) of G(4), placing M at 7. D is not next to M or E, so D must be at 3. K is not next to D, placing K at 6, and leaving L at 2[cite: 167].",
            "With the full clockwise arrangement established as E, L, D, G, F, K, M, the person sitting third to the right (anticlockwise) of L(2) is K(6)[cite: 167]."
        ]
    },
    {
        "q_number": 71,
        "q_order": 71,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q71",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "If the radius of the base of a right circular cylinder is decreased by 19% and its height is increased by 129%, then what is the percentage increase in its volume? \n\n[Give your answer correct to the nearest integer value.]",
        "options": [
            "36%",
            "28%",
            "66%",
            "50%"
        ],
        "subject_id": "mathematics",
        "difficulty": "hard",
        "tags": [
            "Mensuration",
            "Percentage Change"
        ],
        "solution": [
            "The volume of a right circular cylinder is proportional to $r^2h$[cite: 168].",
            "With a 19% decrease, the new radius is $0.81r$, and with a 129% increase, the new height is $2.29h$[cite: 168].",
            "The new volume multiplier is $(0.81)^2 \\times 2.29 = 0.6561 \\times 2.29 \\approx 1.502$, which represents a 50% increase when rounded to the nearest integer[cite: 169]."
        ]
    },
    {
        "q_number": 72,
        "q_order": 72,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q72",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "The marked price of an item is 10% higher than the cost price and a discount of 10% is given on the marked price. What is the percentage gain or loss to the business owner in this sale?",
        "options": [
            "2% gain",
            "1% gain",
            "1% loss",
            "2% loss"
        ],
        "subject_id": "mathematics",
        "difficulty": "easy",
        "tags": [
            "Profit and Loss",
            "Discount"
        ],
        "solution": [
            "Assume the original cost price of the item is 100. Marking it up by 10% makes the marked price 110[cite: 170].",
            "Applying a 10% discount to this marked price of 110 equates to a subtraction of 11, setting the final selling price at 99[cite: 170].",
            "Since the item was sold for 99 but originally cost 100, the business owner incurred a 1% loss[cite: 171]."
        ]
    },
    {
        "q_number": 73,
        "q_order": 73,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q73",
        "question_type": "mcq",
        "correct_answer": "B",
        "question": "Which of the following statements correctly defines refraction of light?",
        "options": [
            "Bending of light when it falls on a mirror",
            "Change in direction of light when it passes from one medium to another",
            "Scattering of light by air molecules",
            "Splitting of light into seven colours"
        ],
        "subject_id": "general_science",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Optics"
        ],
        "solution": [
            "Refraction is fundamentally defined as the change in direction or bending of a light wave as it passes across a boundary from one transparent medium into another[cite: 172].",
            "This optical phenomenon occurs strictly because light travels at different speeds depending on the optical density of the materials it traverses."
        ]
    },
    {
        "q_number": 74,
        "q_order": 74,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q74",
        "question_type": "mcq",
        "correct_answer": "C",
        "question": "A 12 m tall building casts a shadow of 8 m at a certain time of the day. At the same time, a vertical pole with a flag on top casts a shadow of 15 m. If the height of the flag alone is 3 m, find the height of the pole.",
        "options": [
            "21 m",
            "17.5 m",
            "19.5 m",
            "18 m"
        ],
        "subject_id": "mathematics",
        "difficulty": "medium",
        "tags": [
            "Geometry",
            "Heights and Distances"
        ],
        "solution": [
            "At any given time of day, the ratio of an object's actual height to its shadow's length remains constant. For the 12m building, this ratio is $12/8 = 1.5$[cite: 173, 174].",
            "Applying this ratio, the total height of the pole and flag casting a 15m shadow is $15 \\times 1.5 = 22.5\\text{ m}$[cite: 175].",
            "Subtracting the 3m flag from this combined height gives the pole's specific height as $22.5 - 3 = 19.5\\text{ m}$[cite: 176]."
        ]
    },
    {
        "q_number": 75,
        "q_order": 75,
        "id": "rrb_alp_cbt_1_2026_02_17_shift_1_cen_01_2025_en_q75",
        "question_type": "mcq",
        "correct_answer": "D",
        "question": "Which of the following is the correct method to change any provision of the Constitution of India?",
        "options": [
            "Executive Order",
            "Supreme Court Approval",
            "Presidential Ordinance",
            "Constitutional Amendment"
        ],
        "subject_id": "general_awareness",
        "difficulty": "easy",
        "tags": [
            "Indian Polity",
            "Constitution"
        ],
        "solution": [
            "Any change, addition, or removal of provisions within the Constitution of India must be enacted through a formal legal process known as a Constitutional Amendment[cite: 177, 178].",
            "This parliamentary procedure is explicitly governed and structured by Article 368 of the Constitution."
        ]
    }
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
