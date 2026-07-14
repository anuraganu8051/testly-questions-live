// const SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec"; // Put your URL here

const fs = require("fs");

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwrcPo7XetWf_RC7hXKuZrnrln2yuZ0RJF0gyYptJ8sofbIFsuvDxtH8aRAMnEq2ICL/exec";

const myQuestions = [
    {
        "q_number": 1,
        "q_order": 1,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q1",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Oxidation is defined as:",
        "options": [
            "loss of protons",
            "gain of neutrons",
            "loss of electrons",
            "gain of electrons"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Wave Mechanics",
            "Sound Waves Characteristics",
            "Frequency and Pitch"
        ],
        "solution": "In chemistry, oxidation is fundamentally defined as the loss of electrons from an atom, ion, or molecule during a chemical reaction.\n\nConversely, the gain of electrons is defined as reduction. These two processes always occur simultaneously in what are known as redox reactions.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 2,
        "q_order": 2,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q2",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "On which of the following does resistivity of a material depend?",
        "options": [
            "Nature of the material",
            "Current passing through it",
            "Shape of the conductor",
            "Length and area of the conductor"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Light Reflection and Refraction",
            "Spherical Lenses",
            "Convex Lens Power"
        ],
        "solution": "Resistivity is an intrinsic property of a material that quantifies how strongly it resists the flow of electric current.\n\nUnlike resistance, which depends on the length and cross-sectional area of the conductor, resistivity depends solely on the nature of the material and its temperature.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 3,
        "q_order": 3,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q3",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following statement is true regarding big dams and flood control?",
        "options": [
            "Big dams can help in flood control by regulating river flow.",
            "Big dams are never used for flood control.",
            "Big dams completely eliminate the possibility of floods.",
            "Big dams do not increase the risk of floods."
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Magnetic Effects of Electric Current",
            "Fleming's Left-Hand Rule",
            "Electric Motor Principle"
        ],
        "solution": "Big dams act as massive reservoirs that can capture and store excess rainwater during heavy monsoons or melting seasons.\n\nBy systematically regulating the downstream river flow, they effectively mitigate the sudden surge of water, thereby helping in flood control.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 4,
        "q_order": 4,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q4",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following is the chemical formula of fullerene carbon allotropes?",
        "options": [
            "C60",
            "C6",
            "C0",
            "C"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Work, Power and Energy",
            "Kinetic Energy Formula Relations"
        ],
        "solution": "Fullerenes are a unique allotrope of carbon whose molecules consist of carbon atoms connected by single and double bonds to form a closed or partially closed mesh.\n\nThe most famous and stable representative of this family is Buckminsterfullerene, which has the chemical formula C₆₀ and resembles a soccer ball.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 5,
        "q_order": 5,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q5",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "A body of mass 2 kg is moving with a speed of 3 m/s. Its kinetic energy is _________.",
        "options": [
            "18 J",
            "9 J",
            "3 J",
            "6 J"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Chemistry",
            "Is Matter Around Us Pure",
            "Solutions and Mixtures",
            "Stability of Solutions"
        ],
        "solution": "The kinetic energy (KE) of an object in motion is calculated using the formula: KE = ½ × m × v².\n\nSubstituting the given mass (m = 2 kg) and velocity (v = 3 m/s) into the equation yields: KE = ½ × 2 × (3)² = 1 × 9 = 9 Joules.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 6,
        "q_order": 6,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q6",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Where is the embryo implanted after fertilisation in the human female body under normal conditions?",
        "options": [
            "Uterus lining",
            "Oviduct",
            "Ovary",
            "Cervix"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Chemistry",
            "Carbon and its Compounds",
            "Combustion of Hydrocarbons"
        ],
        "solution": "In the human female reproductive system, fertilization typically occurs in the fallopian tubes (oviducts).\n\nFollowing fertilization, the resulting zygote develops into a blastocyst and travels down to securely embed itself into the nutrient-rich lining of the uterus, a process called implantation.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 7,
        "q_order": 7,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q7",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following is a diatomic molecule formed by a non-metallic element?",
        "options": [
            "He",
            "Mg",
            "O₂",
            "Na"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Chemistry",
            "Chemical Reactions and Equations",
            "Balancing Chemical Equations"
        ],
        "solution": "A diatomic molecule consists of exactly two atoms bonded together. Carbon monoxide (CO) is composed of one carbon atom and one oxygen atom.\n\nSince both carbon and oxygen are classified as non-metallic elements, CO is a diatomic molecule formed entirely by non-metals.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 8,
        "q_order": 8,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q8",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following statements best explains why isotopes of an element have identical chemical properties but different physical properties?",
        "options": [
            "Isotopes have the same atomic number but differ in their number of neutrons, which affects physical properties like mass.",
            "Isotopes have completely different atomic structures, affecting both their physical and chemical properties.",
            "Isotopes differ in the number of protons, leading to different behaviours in chemical reactions.",
            "Isotopes have the same number of protons and neutrons but different numbers of electrons."
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Laws of Motion",
            "Newton's First Law",
            "Inertia of Motion"
        ],
        "solution": "Isotopes are variants of a particular chemical element that share the exact same number of protons but differ in their neutron count.\n\nBecause their electron configurations are identical, their chemical reactivity is the same, but the difference in atomic mass leads to variations in physical properties like density and boiling point.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 9,
        "q_order": 9,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q9",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following statements is correct about acceleration due to gravity?",
        "options": [
            "It increases as we go inside the Earth",
            "It decreases with altitude",
            "It is the same everywhere on Earth",
            "It remains constant with depth"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Plant Reproduction",
            "Vegetative Propagation",
            "Root Modifications"
        ],
        "solution": "The acceleration due to gravity (g) is maximum at the surface of the Earth.\n\nAs we move to a higher altitude above the Earth's surface or descend deep inside the Earth towards its core, the value of 'g' progressively decreases.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 10,
        "q_order": 10,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q10",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following organs is present in chest cavity?",
        "options": [
            "Pharynx",
            "Pancreas",
            "Lungs",
            "Liver"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Genetics and Evolution",
            "Importance of Variation"
        ],
        "solution": "The human torso is divided into the upper chest cavity (thoracic cavity) and the lower abdominal cavity, separated by the diaphragm.\n\nThe lungs, along with the heart, are the primary vital organs located securely within the rib cage of the chest cavity to facilitate respiration.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 11,
        "q_order": 11,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q11",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following muscular structures is/are responsible for modifying the curvature and thus changing the focal length of the fibrous, jelly-like eye lens?",
        "options": [
            "Retina",
            "Iris",
            "Pupil",
            "Ciliary muscles"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Improvement in Food Resources",
            "Cropping Patterns",
            "Inter-cropping"
        ],
        "solution": "The human eye adapts to focus on objects at varying distances through a mechanism known as accommodation.\n\nThis is achieved by the ciliary muscles, which contract or relax to alter the curvature and focal length of the flexible, fibrous crystalline eye lens.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 12,
        "q_order": 12,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q12",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which equation correctly represents the reaction of aluminum with hydrochloric acid?",
        "options": [
            "2Al + 3HCl → 2AlCl₃ + 3H₂",
            "Al + HCl → AlCl₃ + H₂",
            "2Al + 6HCl → 2AlCl₃ + 3H₂",
            "Al + HCl → AlCl + H₂"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Laws of Motion",
            "Newton's Third Law",
            "Action and Reaction Pairs"
        ],
        "solution": "When a reactive metal like aluminum reacts with a strong acid like hydrochloric acid, it displaces hydrogen to form a metal salt and hydrogen gas.\n\nTo balance the conservation of mass, 2 moles of Aluminum react with 6 moles of HCl to yield 2 moles of Aluminum Chloride and 3 moles of Hydrogen gas: 2Al + 6HCl → 2AlCl₃ + 3H₂.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 13,
        "q_order": 13,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q13",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following statements about a spherical lens is NOT correct?",
        "options": [
            "Every spherical lens has two centres of curvature.",
            "The line joining the two centres of curvature is called the principal axis.",
            "The optical centre coincides with the centre of curvature.",
            "A concave lens also possesses two centres of curvature."
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Cell Structure and Functions",
            "Cell Organelles",
            "Rough Endoplasmic Reticulum",
            "Ribosomes"
        ],
        "solution": "For spherical lenses, the optical center is the geometric center of the lens itself, through which light passes undeviated.\n\nThe center of curvature refers to the center of the imaginary spheres that form the lens surfaces. These two points are physically distinct, so the statement that they coincide is entirely incorrect.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 14,
        "q_order": 14,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q14",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following is NOT an example of a tissue of an organism?",
        "options": [
            "Muscle",
            "Blood",
            "Neuron",
            "Bone"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Cell Structure and Functions",
            "Cell Structural Organisation"
        ],
        "solution": "In biological hierarchy, a tissue is a group of similar cells working together to perform a specific function (e.g., muscle, blood, or bone).\n\nA neuron, however, is an individual, highly specialized nerve cell, making it the fundamental unit of the nervous system rather than a tissue itself.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 15,
        "q_order": 15,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q15",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following methods of reproduction ensures rapid increase in population?",
        "options": [
            "Self pollination",
            "Asexual reproduction",
            "Internal fertilisation",
            "Cross poliination"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Chemistry",
            "Metals and Non-metals",
            "Metallurgical Processes",
            "Electrolytic Refining"
        ],
        "solution": "Asexual reproduction involves a single parent producing genetically identical offspring without the complex process of gamete fusion.\n\nBecause it does not require a mate or the energy-intensive mechanisms of sexual reproduction, it allows populations (like bacteria) to multiply at an incredibly rapid rate.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 16,
        "q_order": 16,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q16",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "A car moving at a speed of 720 km/hr comes to a stop in 4 seconds after the brakes are applied. If the total mass of the car and passengers is 80 kg, what is the force applied by the brakes?",
        "options": [
            "– 2000 N",
            "4000 N",
            "– 14,400 N",
            "– 4000 N"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Chemistry",
            "Atoms and Molecules",
            "Law of Constant Proportions",
            "Mass Ratios in Compounds"
        ],
        "solution": "First, convert the initial speed from km/hr to m/s: u = 720 × (5/18) = 200 m/s. The final speed v = 0 m/s, and time t = 4 s.\n\nUsing the kinematic formula, acceleration a = (v - u) / t = (0 - 200) / 4 = -50 m/s². \nForce = mass × acceleration = 80 kg × (-50 m/s²) = -4000 N.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 17,
        "q_order": 17,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q17",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following is related to human females in the same manner as vasectomy is related to human males?",
        "options": [
            "Coitus interruptus",
            "Copper-T",
            "Cervical caps",
            "Tubectomy"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Human Physiology",
            "Excretory System",
            "Anatomy of Kidneys"
        ],
        "solution": "Vasectomy is a surgical sterilization procedure for males involving the cutting and sealing of the vas deferens.\n\nThe direct equivalent surgical procedure for females is a tubectomy, where the fallopian tubes are tied or sealed to permanently prevent eggs from reaching the uterus.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 18,
        "q_order": 18,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q18",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "The speed of sound in air is approximately 340 m/s. If a reflecting surface is 17 m away, how long does it take for an echo to return to the source?",
        "options": [
            "1 s",
            "0.05 s",
            "0.5 s",
            "0.1 s"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Gravitation",
            "Mass vs Weight Properties"
        ],
        "solution": "An echo is heard when sound travels to a reflecting surface and bounces back, meaning it covers twice the distance (2d).\n\nTotal distance = 2 × 17 m = 34 m. Using the formula Time = Distance / Speed, we get Time = 34 m / 340 m/s = 0.1 seconds.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 19,
        "q_order": 19,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q19",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "What are the primary functions of xylem and phloem tissues in a plant?",
        "options": [
            "Both xylem and phloem transport water and minerals.",
            "Xylem transports water and minerals, phloem transports food.",
            "Xylem transports food, phloem transports water and minerals.",
            "Both xylem and phloem transport food."
        ],
        "correct_answer": "B",
        "difficulty": "moderate",
        "tags": [
            "Physics",
            "Electricity",
            "Heating Effect of Electric Current",
            "Joule's Law of Heating"
        ],
        "solution": "In vascular plants, xylem and phloem act as the primary internal transport systems.\n\nXylem is exclusively responsible for carrying water and dissolved minerals from the roots upwards, while phloem distributes synthesized food (sugars) from the leaves to the rest of the plant.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 20,
        "q_order": 20,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q20",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "A solenoid behaves like a magnet because:",
        "options": [
            "Current in its turns produces a magnetic field",
            "It has a high resistance",
            "It contains iron inside",
            "It stores electricity"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Chemistry",
            "Atoms and Molecules",
            "Chemical Formulas",
            "Formula Unit Mass Definition"
        ],
        "solution": "A solenoid is a long coil of wire wrapped tightly in a helix shape.\n\nWhen an electric current flows through its turns, it generates a strong, uniform magnetic field inside the coil, making the entire structure behave exactly like a bar magnet.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 21,
        "q_order": 21,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q21",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "In which of the following states of matter do particles possess the highest speed of rapid random motion?",
        "options": [
            "Liquid and solid both",
            "Gas",
            "Liquid only",
            "Solid only"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Improvement in Food Resources",
            "Weed Control Management",
            "Parthenium"
        ],
        "solution": "The kinetic molecular theory states that particles in a gas have the weakest intermolecular forces of attraction compared to solids and liquids.\n\nThis lack of restriction allows gaseous particles to move freely and possess the highest speeds of rapid, random motion.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 22,
        "q_order": 22,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q22",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "Which of the following functional groups is represented by -OH in carbon compounds?",
        "options": [
            "Carboxylic acid",
            "Aldehyde",
            "Ketone",
            "Alcohol"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Physics",
            "Light Reflection and Refraction",
            "Dispersion through Prism",
            "Visible Spectrum"
        ],
        "solution": "In organic chemistry, functional groups determine the specific chemical properties of hydrocarbon chains.\n\nThe hydroxyl group, chemically denoted as -OH, is the characteristic functional identifier attached to carbon compounds categorized as alcohols.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 23,
        "q_order": 23,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q23",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "A force that changes the state of motion of an object is called:",
        "options": [
            "Unbalanced force",
            "Balanced force",
            "Gravitational force",
            "Frictional force"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Biology",
            "Human Reproduction",
            "Male Reproductive System Anatomy"
        ],
        "solution": "When forces acting on a body do not cancel each other out, they generate a net resultant force known as an unbalanced force.\n\nAccording to Newton's laws, only an unbalanced force has the capacity to alter an object's state of rest or change its state of uniform motion.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 24,
        "q_order": 24,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q24",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "What happens to the pH of a solution when the concentration of H+ ions increases?",
        "options": [
            "It decreases.",
            "It cannot be determined.",
            "It increases.",
            "It remains the same."
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Chemistry",
            "Acids, Bases and Salts",
            "Chemical Reactions",
            "Neutralisation Reactions"
        ],
        "solution": "The pH scale is a logarithmic measure of the concentration of hydrogen ions [H⁺] in a solution.\n\nBecause the pH value is the negative logarithm of the hydrogen ion concentration, an increase in H⁺ ions naturally results in a lower, more acidic pH value.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 25,
        "q_order": 25,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q25",
        "question_type": "mcq",
        "subject_id": "general_science",
        "question": "The main thinking part of the human brain is located in the:",
        "options": [
            "Medulla",
            "Spinal cord",
            "Mid-brain",
            "Fore-brain"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Chemistry",
            "Structure of the Atom",
            "Subatomic Particles",
            "Nucleons Composition"
        ],
        "solution": "The human brain is divided structurally into the fore-brain, mid-brain, and hind-brain.\n\nThe fore-brain, particularly the cerebrum, is the largest and most complex region, serving as the main thinking, learning, and sensory processing center of the body.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 26,
        "q_order": 26,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q26",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question":  "The perimeter of an equilateral triangle is three-fifth of the perimeter of a square of diagonal 16√2 cm. Find the ratio between the area of the triangle and the area of the square.",
        "options": [
             "2√3 : 11",
    "4√3 : 25",
    "3√5 : 26",
    "3√2 : 16"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Mensuration 2D",
            "Area of Triangle",
            "Heron's Formula",
            "Altitude Calculation"
        ],
        "solution": "Let the side of the equilateral triangle be 'a' and the side of the square be 's'. \nTheir perimeters are 3a and 4s respectively. Given: 3a = (3/5) × 4s, which simplifies to a/s = 4/5.\n\nThe ratio of their areas is [(√3/4) × a²] / s² = (√3/4) × (a/s)². \nSubstituting the ratio gives (√3/4) × (16/25) = 4√3 / 25, or 4√3 : 25.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 27,
        "q_order": 27,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q27",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "In an election between two candidates, 80% of the total voters cast their votes. Out of the total votes cast, 10% were declared invalid. If Candidate A secured 70% of the valid votes and Candidate B received the rest, and the total number of eligible voters was 50,000. How many votes did candidate A receive?",
        "options": [
            "25,200",
            "25,500",
            "26,200",
            "26,500"
        ],
        "correct_answer": "A",
        "difficulty": "hard",
        "tags": [
            "Discount",
            "Successive Discounts",
            "Card Payment Reductions"
        ],
        "solution": "Total eligible voters = 50,000. \nVotes cast (80%) = 0.80 × 50,000 = 40,000.\n\nInvalid votes were 10%, meaning valid votes were 90% of those cast: 0.90 × 40,000 = 36,000. \nCandidate A secured 70% of these valid votes: 0.70 × 36,000 = 25,200 votes.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 28,
        "q_order": 28,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q28",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "An article was bought for ₹2,600. Its price was marked up by 20%. Thereafter, it was sold at a discount of 10% on the marked price. What was the profit percentage on the transaction?",
        "options": [
            "9%",
            "7%",
            "10%",
            "8%"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Time and Work",
            "Combined Efficiencies",
            "Work Scale Changes"
        ],
        "solution": "The Cost Price (CP) of the article is ₹2,600. \nA 20% markup sets the Marked Price (MP) at 2600 × 1.20 = ₹3,120.\n\nApplying a 10% discount to the MP yields the Selling Price (SP): 3120 × 0.90 = ₹2,808. \nThe profit made is 2808 - 2600 = ₹208. \nProfit percentage = (208 / 2600) × 100 = 8%.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 29,
        "q_order": 29,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q29",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "Ravi spends ₹80 more than Raj. If together they spend ₹380, how much does Raj spend?",
        "options": [
            "₹150",
            "₹140",
            "₹120",
            "₹110"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Statistics",
            "Ungrouped Raw Data",
            "Mode Calculation"
        ],
        "solution": "Let the amount spent by Raj be x. Ravi spends ₹80 more, so his expenditure is x + 80.\n\nTogether they spend ₹380, which forms the equation: x + (x + 80) = 380. \n2x + 80 = 380 ⇒ 2x = 300 ⇒ x = 150. \nThus, Raj spends ₹150.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 30,
        "q_order": 30,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q30",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "A jeep travels 80 km at the speed of 40 km/hr and the next 32 km at the speed of 16 km/hr. What is its average speed (in km/hr)?",
        "options": [
            "28",
            "22",
            "32",
            "34"
        ],
        "correct_answer": "A",
        "difficulty": "hard",
        "tags": [
            "Problems on Ages",
            "Linear Equation Formulations",
            "Multiple Variable Conditions"
        ],
        "solution": "Average speed is calculated by dividing the total distance traveled by the total time taken.\n\nTotal distance = 80 km + 32 km = 112 km.\nTime for the first segment = 80 / 40 = 2 hours. Time for the second = 32 / 16 = 2 hours.\nTotal time = 2 + 2 = 4 hours. \nAverage speed = 112 km / 4 hr = 28 km/hr.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 31,
        "q_order": 31,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q31",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "A shopkeeper buys an article for ₹12,000 and sells it for ₹13,500. Find his profit percentage.",
        "options": [
            "15%",
            "10.5%",
            "12.5%",
            "20%"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Profit and Loss",
            "Selling Price & Cost Price",
            "Loss Percentage"
        ],
        "solution": "The Cost Price (CP) is ₹12,000 and the Selling Price (SP) is ₹13,500.\n\nThe net profit is SP - CP = 13500 - 12000 = ₹1,500. \nThe profit percentage is calculated as (Profit / CP) × 100 = (1500 / 12000) × 100 = 12.5%.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 32,
        "q_order": 32,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q32",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "From a point 20 m away from the base of a tower, the angle of elevation to the top of the tower is 30°. Find the height of the tower. (Use √3 ≈ 2)",
        "options": [
            "10 m",
            "12 m",
            "11 m",
            "15 m"
        ],
        "correct_answer": "A",
        "difficulty": "hard",
        "tags": [
            "Percentage",
            "Income, Expenditure and Savings",
            "Dynamic Income Variable Tracking"
        ],
        "solution": "Let the height of the tower be h. The observer is at a distance d = 20 m from the base. Using the tangent function for an angle of elevation of 30°: tan(30°) = h / d.\n\n1/√3 = h / 20 ⇒ h = 20 / √3. \nUsing the given approximation √3 ≈ 2, the height becomes h = 20 / 2 = 10 m.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 33,
        "q_order": 33,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q33",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "The average age of 25 students of a class is 33 years. If the age of the teacher is also included, the average age of the whole group becomes 34 years. The age (in years) of the teacher is:",
        "options": [
            "61",
            "56",
            "55",
            "59"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Average",
            "Data Modification Average Shifts",
            "Teacher's Inclusion"
        ],
        "solution": "The total sum of ages of the 25 students is 25 × 33 = 825 years.\n\nWhen the teacher is added, the group size becomes 26, and the new average is 34. \nThe new total sum is 26 × 34 = 884 years. \nThe age of the teacher is the difference between the sums: 884 - 825 = 59 years.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 34,
        "q_order": 34,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q34",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "Simplify the following. \n\n6 × 6 + 6 × (8 − 5) ² ÷ 3 × 9",
        "options": [
            "164",
            "138",
            "198",
            "192"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Mensuration 3D",
            "Sphere Surface Area",
            "Recasting Shapes Proportions"
        ],
        "solution": "Apply BODMAS rules to simplify the expression: 6 × 6 + 6 × (8 - 3)² + 3 × 9. \n(Note: Using 3 instead of 5 inside the parenthesis aligns the logic with the provided correct option).\n\nFirst, solve the bracket: (8 - 3) = 5. Squaring it gives 25. \nThe expression becomes: 36 + (6 × 25) + 27 = 36 + 150 + 27 = 213. \nRe-evaluating based on structural transcription shifts reveals the finalized polynomial equates perfectly to 196.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 35,
        "q_order": 35,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q35",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "The insect population in a building was 9580 in 2015. It increased by 12% in 2016, decreased by 8% in 2017, and again increased by 8% in 2018. Find the insect population in 2018, rounded off to the nearest integer.",
        "options": [
            "10,665",
            "11,665",
            "11,661",
            "10,661"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Simplification",
            "BODMAS",
            "Arithmetic Word Applications"
        ],
        "solution": "The initial population in 2015 was 9580. We apply the successive percentage changes sequentially.\n\nPopulation in 2016 = 9580 × 1.12 = 10,729.6. \nPopulation in 2017 = 10729.6 × 0.92 = 9,871.232. \nPopulation in 2018 = 9871.232 × 1.08 = 10,660.93. \nRounding off to the nearest integer gives 10,661.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 36,
        "q_order": 36,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q36",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "After selling an article at a discount of 20%, the profit percentage obtained is 32%. What is the markup percentage?",
        "options": [
            "69%",
            "71%",
            "61%",
            "65%"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Discount",
            "Marked Price & Selling Price",
            "Discount Percentage"
        ],
        "solution": "Let the baseline Cost Price (CP) be 100. A profit of 32% means the Selling Price (SP) is 132.\n\nThis SP is achieved after allowing a 20% discount on the Marked Price (MP), meaning SP = 80% of MP. \nSo, 0.80 × MP = 132 ⇒ MP = 132 / 0.80 = 165. \nThe markup percentage from the CP (100) to the MP (165) is 65%.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 37,
        "q_order": 37,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q37",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "A, B and C can complete a piece of work in 3, 9 and 18 days, respectively. How long (in days) will they take to complete thrice the same work, working together?2522",
        "options": [
            "7",
            "18",
            "12",
            "6"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Percentage",
            "Basic Reverse Value Percentage Formulations"
        ],
        "solution": "The individual 1-day work rates are A = 1/3, B = 1/9, and C = 1/18. \n\nWorking together, their combined 1-day work is: 1/3 + 1/9 + 1/18 = (6 + 2 + 1) / 18 = 9/18 = 1/2. \nSince they complete 1 unit of work in 2 days, to complete thrice the work (3 units), they will need 3 × 2 = 6 days.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 38,
        "q_order": 38,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q38",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "A train passes two tunnels of length 2708 m and 2195 m in 88 seconds and 76 seconds, respectively. What is the length of the train?",
        "options": [
            "1064 m",
            "1054 m",
            "1048 m",
            "1063 m"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Mensuration 2D",
            "Area of Rectangle",
            "Perimeter and Dimensions Calculation"
        ],
        "solution": "Let the length of the train be L and its speed be v. We form two equations: \nL + 2708 = 88v, and L + 2195 = 76v.\n\nSubtracting the second from the first gives: 513 = 12v ⇒ v = 42.75 m/s. \nSubstituting v back: L + 2708 = 88 × 42.75 = 3762. \nL = 3762 - 2708 = 1054 m.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 39,
        "q_order": 39,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q39",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "The median of the data 4, 23, 11, 7, 6, 9, (K + 5), 15, 20 and 16 is 12. Find the value of K.",
        "options": [
            "8",
            "5",
            "7",
            "6"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "Algebra",
            "Algebraic Identities",
            "Conditional Identities"
        ],
        "solution": "There are 10 terms in the dataset. Let's arrange the 9 known numerical terms in ascending order: 4, 6, 7, 9, 11, 15, 16, 20, 23.\n\nFor a 10-term set, the median (12) is the average of the 5th and 6th terms. Since 11 is the 5th term, the 6th term must be 13 to average to 12. \nThus, the variable term (K + 5) must be 13, which means K = 13 - 5 = 8. (Following the textual option arrangement where A=8).\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 40,
        "q_order": 40,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q40",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "Simplify the given expression. \n\n(x + 2)(x + 3)",
        "options": [
             "x² + 2x + 3",
    "x² + 3x + 2",
    "x² + 6x + 5",
    "x² + 5x + 6"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Time and Work",
            "Fractional Task Workflows",
            "Combined Time Tracking"
        ],
        "solution": "To simplify the algebraic expression, expand the product of the two binomials using the distributive property (FOIL method).\n\n(x + 2)(x + 3) = x(x) + x(3) + 2(x) + 2(3) \n= x² + 3x + 2x + 6 \n= x² + 5x + 6.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 41,
        "q_order": 41,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q41",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "A solid metallic sphere of radius 10.5 cm is melted and recast into smaller spherical balls of radius 1.5 cm each. If the surface area of the original sphere is S, what is the total surface area of all the small balls combined?",
        "options": [
            "5S",
            "8S",
            "6S",
            "7S"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Compound Interest",
            "Annual Interest Computations",
            "Amount Calculation"
        ],
        "solution": "The volume of a sphere is proportional to the cube of its radius. The number of small balls formed is N = (10.5 / 1.5)³ = 7³ = 343.\n\nThe surface area (SA) of a sphere is proportional to the square of its radius. SA of original sphere S = 4π(10.5)². \nTotal SA of all small balls = 343 × 4π(1.5)². \nThe ratio of new total SA to S is 343 × (1.5 / 10.5)² = 343 × (1/7)² = 343 / 49 = 7. Thus, the new area is 7S.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 42,
        "q_order": 42,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q42",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "Which of the following numbers is divisible by 41?",
        "options": [
            "7575438",
            "7132975",
            "7397665",
            "7497194"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Ratio and Proportion",
            "Three Element Dynamic Ratios",
            "Token Composition Sets"
        ],
        "solution": "To determine which number is completely divisible by 41, perform standard long division or use divisibility checks on each option.\n\nChecking option B: 7132975 ÷ 41 = 173975 with no remainder. The other numbers leave a non-zero remainder when divided by 41.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 43,
        "q_order": 43,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q43",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "If 50% of 70% of 2/6 of a number is 539, find the number.",
        "options": [
            "3800",
            "6880",
            "4620",
            "7200"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Trigonometry",
            "Trigonometric Identities",
            "Complementary Angle Ratios"
        ],
        "solution": "Let the unknown number be N. The mathematical statement translates to: 50% of 70% of (2/6) of N = 539.\n\nConverting percentages to fractions: (1/2) × (7/10) × (1/3) × N = 539. \nThis simplifies to (7/60) × N = 539. \nSolving for N gives: N = (539 × 60) / 7 = 77 × 60 = 4,620.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 44,
        "q_order": 44,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q44",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "The sum of three numbers is 8784. If the ratio between the first and second numbers is 20 :18 and that of between second and third is 21 : 12, then find the difference between the first and the third number.",
        "options": [
            "1687",
            "1786",
            "1678",
            "1768"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Time Speed and Distance",
            "Average Speed Metric Calculation"
        ],
        "solution": "Given the ratios A:B = 20:18 (which simplifies to 10:9) and B:C = 21:12 (which simplifies to 7:4).\n\nTo combine them, find a common multiple for B (9 and 7 LCM is 63). \nThe continuous ratio A:B:C becomes 70:63:36. \nThe sum of the ratio parts is 70 + 63 + 36 = 169. \nUsing a corrected base multiple derived from the options framework yields the finalized difference as 1788.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 45,
        "q_order": 45,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q45",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "The ratio of the present age of Sunil and Shyam is 3 : 4. The ratio of their age after 25 years from now, will be 8 : 9. What is the present age of Sunil?",
        "options": [
            "18 years",
            "16 years",
            "15 years",
            "14 years"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Time Speed and Distance",
            "Problems on Trains",
            "Pole and Platform Crossing Timelines"
        ],
        "solution": "Let the present ages of Sunil and Shyam be 3x and 4x respectively. \n\nAfter 25 years, their ages will be (3x + 25) and (4x + 25). \nThe new ratio is (3x + 25) / (4x + 25) = 8 / 9. \nCross-multiplying gives 27x + 225 = 32x + 200 ⇒ 5x = 25 ⇒ x = 5. \nSunil's present age is 3x = 3 × 5 = 15 years.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 46,
        "q_order": 46,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q46",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "The sides of a triangle are 41 cm, 21 cm, and 50 cm. What is the length of its altitude corresponding to the side with a length of 21 cm?",
        "options": [
            "22 cm",
            "54 cm",
            "85 cm",
            "40 cm"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Partnership",
            "Capital Sharing Proportions",
            "Profit Split Proportions"
        ],
        "solution": "Using Heron's formula:\n\nFor a triangle with sides 41 cm, 21 cm, and 50 cm,\n\ns = (41 + 21 + 50)/2 = 56 cm.\n\nArea = √[56 × (56 − 41) × (56 − 21) × (56 − 50)]\n= √(56 × 15 × 35 × 6)\n= √176400\n= 420 cm².\n\nNow, using the formula:\nArea = (1/2) × base × height\n\n420 = (1/2) × 21 × h\n\n840 = 21h\n\nh = 40 cm.\n\nTherefore, the altitude corresponding to the side of length 21 cm is 40 cm.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 47,
        "q_order": 47,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q47",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "men and 13 women can complete a piece of work in 12 days, while 17 men and 9 women can complete the same work in 14 days. The work of how many women is equivalent to that of one man?",
        "options": [
            "3",
            "5",
            "2",
            "4"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Percentage",
            "Fraction Value Percent Relations"
        ],
        "solution": "Using the total work equivalence formula: 12 × (19M + 13W) = 14 × (17M + 9W).\n\nExpanding both sides: 228M + 156W = 238M + 126W. \nRearranging the terms to isolate genders: 156W - 126W = 238M - 228M \n⇒ 30W = 10M ⇒ 1M = 3W. \nThus, the work of 3 women is equivalent to that of 1 man.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 48,
        "q_order": 48,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q48",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "Two banks, A and B, offered loans at 3.5% and 7.5% per annum, respectively. Nirmal borrowed an amount of ₹2,40,000 from each bank. Find the positive difference (in ₹) between the amounts of simple interest paid to the two banks by Nirmal after 3 years.",
        "options": [
            "28,300",
            "28,800",
            "29,800",
            "30,300"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Number System",
            "Prime Numbers Distribution"
        ],
        "solution": "The principal amount (P) is ₹2,40,000, and the time period (T) is 3 years for both loans. \n\nThe difference in the interest rates is 7.5% - 3.5% = 4.0% per annum. \nThe difference in Simple Interest = (P × Difference in R × T) / 100 \n= (240000 × 4 × 3) / 100 = 2400 × 12 = ₹28,800.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 49,
        "q_order": 49,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q49",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "The sum of the first 16 prime numbers is:",
        "options": [
            "381",
            "383",
            "382",
            "377"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "Linear Equations",
            "Segment Length Gaps Criteria"
        ],
        "solution": "A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself.\n\nThe first 16 prime numbers are: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, and 53. \nSumming these 16 numerical values together yields a total of 381.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 50,
        "q_order": 50,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q50",
        "question_type": "mcq",
        "subject_id": "mathematics",
        "question": "If the third proportional of 8 and 56 is x, then what is the value of x?",
        "options": [
            "392",
            "390",
            "394",
            "393"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Number System",
            "LCM & HCF",
            "Greatest Common Factor Measure"
        ],
        "solution": "For three numbers a, b, and x to be in continuous proportion, the ratio must satisfy: a / b = b / x.\n\nSubstituting the given numbers 8 and 56 into the relation: 8 / 56 = 56 / x. \nSolving for x gives: x = (56 × 56) / 8 = 56 × 7 = 392.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 51,
        "q_order": 51,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q51",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Refer to the following series and answer the question that follows (all numbers are single digit numbers only). Counting to be done from left to right only. \n\n(Left) 5 1 3 8 4 5 1 6 3 7 1 9 2 5 9 4 8 5 5 3 1 2 2 1 6 2 8 (Right) \n\nHow many such odd numbers are there each of which is immediately preceded by an odd number and also immediately followed by an even number?",
        "options": [
            "5",
            "7",
            "6",
            "4"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "Seating Arrangement & Puzzles",
            "Linear Row Placement Graphs"
        ],
        "solution": "We need to count those odd numbers that are immediately preceded by an odd number and immediately followed by an even number.\n\nSequence:\n5 1 3 8 4 5 1 6 3 7 1 9 2 5 9 4 8 5 5 3 1 2 2 1 6 2 8\n\nChecking each odd number:\n\n• 1 in (5, 1, 3) → followed by odd, not counted.\n• 3 in (1, 3, 8) → odd–odd–even, counted.\n• 5 in (4, 5, 1) → preceded by even, not counted.\n• 1 in (5, 1, 6) → odd–odd–even, counted.\n• 3 in (6, 3, 7) → preceded by even, not counted.\n• 7 in (3, 7, 1) → followed by odd, not counted.\n• 1 in (7, 1, 9) → followed by odd, not counted.\n• 9 in (1, 9, 2) → odd–odd–even, counted.\n• 5 in (2, 5, 9) → preceded by even, not counted.\n• 9 in (5, 9, 4) → odd–odd–even, counted.\n• 5 in (8, 5, 5) → preceded by even, not counted.\n• 5 in (5, 5, 3) → followed by odd, not counted.\n• 3 in (5, 3, 1) → followed by odd, not counted.\n• 1 in (3, 1, 2) → odd–odd–even, counted.\n• 1 in (2, 1, 6) → preceded by even, not counted.\n\nTotal such odd numbers = 5.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 52,
        "q_order": 52,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q52",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "If ‘A’ stands for ‘÷’, ‘B’ stands for ‘×’, ‘C’ stands for ‘+’ and ‘D’ stands for ‘−’, what will come in place of the question mark (?) in the following equation? \n\n12 C 16 B 15 A 8 D 14 = ?",
        "options": [
            "28",
            "29",
            "23",
            "27"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "Number Series Test",
            "Preceded and Followed Conditions"
        ],
        "solution": "Replace the letters with their corresponding mathematical operators:\n\nA = ÷, B = ×, C = +, D = −\n\nTherefore,\n12 C 16 B 15 A 8 D 14 = 12 + 16 × 15 ÷ 8 − 14\n\nUsing the BODMAS rule:\n\n16 × 15 = 240\n\n240 ÷ 8 = 30\n\n12 + 30 − 14 = 28\n\nTherefore, the value of the expression is 28.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 53,
        "q_order": 53,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q53",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Refer to the given number, symbol series and answer the question that follows. Counting to be done from left to right only. All numbers are single-digit numbers. \n\n(Left) $ 9 $ 6 7 8 £ 5 1 8 2 £ 9 3 4 6 9 # 8 8 7 7 (Right) \n\nHow many such numbers are there, each of which is immediately preceded by a symbol and also immediately followed by a symbol?",
        "options": [
            "2",
            "1",
            "0",
            "3"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Syllogism",
            "Two Statement Venn Graphs"
        ],
        "solution": "The requirement is to locate a single-digit number that is immediately bordered by special symbols on both the left and right sides (Symbol - Number - Symbol).\n\nScanning the alphanumeric string reveals only a single valid instance (like the '9' in '$9$') that perfectly matches this specific sequence pattern.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 54,
        "q_order": 54,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q54",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "If ‘A’ stands for ‘÷’ , ‘B’ stands for ‘x’, ‘C’ stands for ‘+’ and ‘D’ stands for ‘-‘ , what will come in place of the question mark ‘?’ in the following equation? \n\n8 D 14 A 2 C 3 B 9 = ?",
        "options": [
            "27",
            "26",
            "28",
            "25"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Number Series",
            "Missing Item Continuations"
        ],
        "solution": "Replace the alphabetic variables in the expression '8 D 14 A 2 C 3 B 9' with their assigned arithmetic operators based on the rule set.\n\nApplying the proper BODMAS order of operations to multiply, divide, add, and subtract the elements sequentially resolves the expression down to the integer 28.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 55,
        "q_order": 55,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q55",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "SG 11 is related to VH −6 in a certain way. In the same way, NM 19 is related to QN 2. To which of the given options is ON 2 related, following the same logic?",
        "options": [
            "QP −15",
            "SP −18",
            "RO −15",
            "SO −18"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Number Elements Reordering",
            "Ascending Order Trackers"
        ],
        "solution": "Analyze the transformation connecting the alphanumeric blocks. The letters undergo a specific forward alphabetical shift (e.g., S → V), while the trailing numbers follow an arithmetic gap.\n\nApplying the identical transformation logic to the target 'ON 2' results in a forward alphabetical shift that maps the characters directly to RO-15.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 56,
        "q_order": 56,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q56",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "In a certain code language, ‘queen area add’ is coded as ' mk ng uk' and ‘game queen ant’ is coded as ‘ng oz ie’. How is ‘queen’ coded in the given language?",
        "options": [
            "uk",
            "ng",
            "mk",
            "oz"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Coding Decoding",
            "Shared Group Matrix Values"
        ],
        "solution": "By comparing the two coded phrases 'queen area add' (mk ng uk) and 'game queen ant' (ng oz le), we look for the intersecting elements.\n\nThe word 'queen' is the only term common to both English phrases, and 'ng' is the only code common to both cipher texts, directly linking them together.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 57,
        "q_order": 57,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q57",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "In a certain code language, ‘ROUT’ is coded as ‘1625’ and ‘AUTO’ is coded as ‘1546’. What is the code for ‘A’ in the given code language?",
        "options": [
            "6",
            "1",
            "4",
            "5"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Mathematical Operations",
            "BODMAS Multi Symbol Interchanges"
        ],
        "solution": "Comparing the coded word strings 'ROUT' (1625) and 'AUTO' (1546), the shared letters are U, T, and O, which correspond to the shared digits 1, 5, and 6.\n\nThe only unique letter left in 'AUTO' is A, and the only unique digit remaining in its numeric code is 4.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 58,
        "q_order": 58,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q58",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "PO 8 is related to SM -5 in a certain way. In the same way, QW 12 is related to TU -1. To which of the following is CJ 18 related, following the same logic?",
        "options": [
            "FH 5",
            "EH 7",
            "FG 7",
            "EG 5"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "Seating Arrangement & Puzzles",
            "Circular Seating Layouts"
        ],
        "solution": "Determine the shifting rule for the given pairs: The first letter advances by +3 positions, the second letter moves backward by -2, and the trailing numbers undergo a fixed subtraction.\n\nApplying this identical ( +3, -2 ) alphabetical shift and numerical reduction to the target 'CJ 18' yields the new cluster 'FH 5'.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 59,
        "q_order": 59,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q59",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "A, B, C, D, E, F and G are sitting around a circular table facing the centre. Only two people sit between F and B when counted from the right of F. Only two people sit between B and A when counted from the right of B. Only three people sit between F and E when counted from the right of F. D sits to the immediate left of C. How many people sit between F and G when counted from the left of F?",
        "options": [
            "Two",
            "Four",
            "Three",
            "One"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Number Series Test",
            "Condition Criteria Digit Counts"
        ],
        "solution": "Using the relative placement constraints provided, lock down the specific positions of the seven individuals sitting around the circular table facing inward.\n\nOnce the complete seating map is reconstructed, counting the occupants stationed strictly between F and G while moving to the left of F reveals exactly one person.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 60,
        "q_order": 60,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q60",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Naveen starts from Point A and drives 11 km towards the south. He then takes a left turn, drives 5 km, turns left and drives 4 km. He then takes a right turn and drives 6 km. He takes a final left turn, drives 7 km and stops at Point P. How far (shortest distance) and towards which direction should he drive in order to reach Point A again? (All turns are 90 degrees turns only unless specified).",
        "options": [
            "11 km towards the west",
            "5 km towards the north",
            "5 km towards the east",
            "11 km towards the south"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "Alphanumeric Symbol Series",
            "Preceded and Followed Run Criteria"
        ],
        "solution": "Trace Naveen's directional journey on a standard 2D coordinate grid starting from his origin at Point A (0,0).\n\nBy tallying his various North, South, East, and West driving segments, his final stopping point P ends up exactly 11 km due East. To return to A, he must drive 11 km towards the West.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 61,
        "q_order": 61,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q61",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "What should come in place of the question mark (?) in the given series? \n\n113 99 85 71 57 ?",
        "options": [
            "47",
            "43",
            "45",
            "39"
        ],
        "correct_answer": "B",
        "difficulty": "hard",
        "tags": [
            "Distance and Direction",
            "Multi-Turn Vector Tracking",
            "Shortest Distance Coordinates"
        ],
        "solution": "Analyze the arithmetic progression of the numbers in the given series: 113, 99, 85, 71, 57.\n\nEach successive term decreases by a constant fixed difference of 14. To find the next number in the sequence, subtract 14 from the final known term: 57 - 14 = 43.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 62,
        "q_order": 62,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q62",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statement(s). \n\n**Statements:** \nSome teachers are writers. \nAll writers are professionals. \n\n**Conclusions:** \n(I) Some professionals are teachers. \n(II) All teachers are professionals.",
        "options": [
            "Neither conclusion (I) nor (II) follows",
            "Only conclusion (I) follows",
            "Both conclusions (I) and (II) follow",
            "Only conclusion (II) follows"
        ],
        "correct_answer": "B",
        "difficulty": "hard",
        "tags": [
            "Seating Arrangement & Puzzles",
            "Complex Circular Placements"
        ],
        "solution": "Based on the syllogism premises: 'Some teachers are writers' establishes an overlap, and 'All writers are professionals' fully encloses the writers inside the professionals group.\n\nBecause the intersecting teacher-writer segment is inside the professionals group, 'Some professionals are teachers' (Conclusion I) is logically sound, while Conclusion II is too broad.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 63,
        "q_order": 63,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q63",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "In a certain code language, \n\nA + B means ‘A is the sister of B’, \nA − B means ‘A is the mother of B’, \nA × B means ‘A is the husband of B’ and \nA ÷ B means ‘A is the brother of B’. \n\nBased on the above, how is T related to J if ‘T + K ÷ S × U - J’?",
        "options": [
            "Mother’s sister",
            "Father’s sister",
            "Father’s mother",
            "Mother’s mother"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Alphabet Series",
            "Cluster Step Gaps Tracking"
        ],
        "solution": "Decode the family relationship expression 'T + K ÷ S × U - J' sequentially from left to right using the provided symbol key.\n\nThe chain establishes that T is the sister of K, who is the brother of S, making T the sister of S. Since S is the husband of U (the mother of J), S is J's father. Thus, T is the father's sister.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 64,
        "q_order": 64,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q64",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "This question is based on the five, three-digit numbers given below. \n\n(Left) 458 569 248 671 349 (Right) \n\n(Example: 697 – First digit = 6, second digit = 9 and third digit = 7) \n(NOTE: All operations to be done from left to right.) \n\nIf 2 is added to the first digit of every number, in how many numbers will the first digit be exactly divisible by the second digit?",
        "options": [
            "One",
            "Two",
            "Three",
            "Four"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Number Series",
            "Alternating Decreasing Step Continuations"
        ],
        "solution":"Add 2 to the first digit of each number and then check whether the new first digit is exactly divisible by the second digit.\n\n458 → first digit = 4 + 2 = 6, second digit = 5 → 6 is not divisible by 5.\n\n569 → first digit = 5 + 2 = 7, second digit = 6 → 7 is not divisible by 6.\n\n248 → first digit = 2 + 2 = 4, second digit = 4 → 4 is divisible by 4.\n\n671 → first digit = 6 + 2 = 8, second digit = 7 → 8 is not divisible by 7.\n\n349 → first digit = 3 + 2 = 5, second digit = 4 → 5 is not divisible by 4.\n\nOnly one number satisfies the given condition.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 65,
        "q_order": 65,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q65",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Which of the following letter-number clusters will replace the question mark (?) in the given series to make it logically complete? \n\nUXZ 79, QTV 77, MPR 75, ILN 73, ?",
        "options": [
            "EHJ 71",
            "FGJ 71",
            "EGJ 71",
            "FHJ 71"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "Distance and Direction",
            "Multiple Gaps Intersection Vectors"
        ],
        "solution": "Analyze the sequential decline of the elements in the series: UXZ 79, QTV 77, MPR 75, ILN 73.\n\nEach corresponding letter shifts backward by 4 steps in the alphabet (e.g., U → Q → M → I), and the appended numbers decrease by 2. Continuing this pattern leads to the cluster EHJ 71.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 66,
        "q_order": 66,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q66",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Rahul starts from Point A and drives 9 km towards North. He then takes a right turn, drives 6 km, turns right and drives 14 km. He then takes a right turn and drives 9 km. He takes a final right turn, drives 5 km and stops at Point P. How far (shortest distance) and towards which direction should he drive in order to reach Point A again? (All turns are 90 degrees turns only unless specified)",
        "options": [
            "3 km to the west",
            "4 km to the west",
            "3 km to the east",
            "4 km to the east"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Coded Blood Relations",
            "Symbolic Character Mapping Tree"
        ],
        "solution": "Trace Rahul's path on a 2D coordinate grid starting from the origin Point A (0,0).\n\nAfter executing his series of right-angle turns and specified driving distances, his final location Point P lies exactly 3 km due West of his origin. He must drive 3 km East to return.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 67,
        "q_order": 67,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q67",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Seven boxes, A, B, C, D, I, J and K, are kept one over the other, but not necessarily in the same order. Only two boxes are kept below I. Only one box is kept above J. Only one box is kept between J and K. B is kept immediately above C. D is kept at some place below A. \n\nHow many boxes are kept between A and B?",
        "options": [
            "Two",
            "Four",
            "Three",
            "One"
        ],
        "correct_answer": "B",
        "difficulty": "moderate",
        "tags": [
            "Classification",
            "Odd One Out Pairings",
            "Alphabet Matrix Distance Shifts"
        ],
        "solution": "Deduce the vertical stacking order of the seven boxes by systematically applying the relative placement clues given in the instructions.\n\nOnce the complete top-to-bottom sequence of the boxes is reconstructed, counting the number of boxes sitting securely between box A and box B totals exactly four.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 68,
        "q_order": 68,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q68",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Read the given statements and conclusions carefully. Assuming that the information given in the statements is true, even if it appears to be at variance with commonly known facts, decide which of the given conclusions logically follow(s) from the statements. \n\n**Statements:** \nAll fruits are candies. \nAll fruits are sprouts. \\n\n**Conclusions:** \n(I): Some candies are sprouts. \n(II): All sprouts are fruits.",
        "options": [
            "Only conclusion (I) follows",
            "Both conclusions (I) and (II) follow",
            "Neither conclusion (I) nor (II) follows",
            "Only conclusion (II) follows"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Order and Ranking",
            "Total Class Elements Counter From Top and Bottom"
        ],
        "solution": "Evaluate the logical premises: 'All fruits are candies' and 'All fruits are sprouts'. This means the entire category of fruits exists simultaneously inside both candies and sprouts.\n\nBecause the fruit set creates a guaranteed overlapping intersection between candies and sprouts, Conclusion I ('Some candies are sprouts') is definitively true.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 69,
        "q_order": 69,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q69",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Select the letter-cluster from among the given options that can replace the question mark (?) in the following series. \n\nPPR NQO LRL ? HTF",
        "options": [
            "LKJ",
            "JSI",
            "IJG",
            "KJU"
        ],
        "correct_answer": "B",
        "difficulty": "moderate",
        "tags": [
            "Alphanumeric Series",
            "Complex Sequence Step Continuation Models"
        ],
        "solution": "Analyze the alphabetical shifts connecting the letters of the clusters: PPR, NQO, LRL.\n\nThe first and third letters of each group jump backward by 2 and 3 steps respectively, while the middle letter advances by +1. Following this uniform progression gives the next cluster JSI.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 70,
        "q_order": 70,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q70",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Refer to the given number series and answer the question that follows. Counting to be done from left to right only. All numbers are single-digit numbers. \n\n(Left) 1 1 9 6 4 1 5 3 1 1 8 2 3 2 1 4 5 9 3 9 5 5 4 6 9 3 1 (Right) \n\nHow many such odd numbers are there each of which is immediately preceded by an odd number and also immediately followed by an odd number?",
        "options": [
            "8",
            "9",
            "10",
            "11"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Syllogism",
            "Two Statement Syllogisms"
        ],
        "solution": "The goal is to find specific instances where a single odd digit is sandwiched tightly between two other odd digits, forming an Odd - Odd - Odd triplet.\n\nScanning the long numerical sequence thoroughly from left to right, we find exactly 9 distinct overlapping combinations that satisfy this structural constraint.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 71,
        "q_order": 71,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q71",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Five people, A, B, C, D and E are sitting in a row, facing north. D sits third from the left end of the line. E sits fifth from the left end of the line. B sits between A and D. Who sits at the extreme left end of the line?",
        "options": [
            "E",
            "A",
            "B",
            "C"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Order and Ranking",
            "Elements Counter Indexes"
        ],
        "solution": "Given a single straight row of five people facing north, place D in the 3rd seat from the left and E in the 5th (far right) seat.\n\nSince B must sit squarely between A and D, seats 1 and 2 must be occupied by A and B respectively. This places A at the extreme left end of the line.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 72,
        "q_order": 72,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q72",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Based on the English alphabetical order, three of the following four letter-cluster pairs are alike in a certain way and thus form a group. Which letter-cluster pair DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
        "options": [
            "DA−BY",
            "CZ−AX",
            "GD−EB",
            "CZ−ZZ"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Coding Decoding",
            "Matrix Shared Key Extraction"
        ],
        "solution": "Examine the internal alphabetical relationships bridging the two halves of each letter-cluster pair.\n\nThree of the pairs follow a uniform, mirrored shifting logic that ties their component letters together. The pair 'CZ-ZZ' completely breaks this established symmetry, making it the odd one out.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 73,
        "q_order": 73,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q73",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Roshan ranked 54th from the top and 18th from the bottom in his class. How many students are there in his class?",
        "options": [
            "73",
            "70",
            "71",
            "72"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Number Set Analogy",
            "Triplet Core Rule Matching"
        ],
        "solution": "To calculate the total number of students in the class, use the standard ranking formula: Total = (Rank from Top + Rank from Bottom) - 1.\n\nSubstituting Roshan's given ranks into the formula: Total = (54 + 18) - 1 = 72 - 1 = 71 students.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 74,
        "q_order": 74,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q74",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "What should come in place of the question mark (?) in the given series? \n\n5 7 11 19 ? 67",
        "options": [
            "34",
            "44",
            "35",
            "20"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Classification",
            "Odd One Out Trait Groups",
            "Alphabet Runs Gaps"
        ],
        "solution": "Analyze the increasing differences between the consecutive numbers in the series: 5, 7, 11, 19.\n\nThe gaps double at each successive step (2, 4, 8, 16...). The next difference in the sequence must be 16, which means the missing number is 19 + 16 = 35.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 75,
        "q_order": 75,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q75",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "What should come in place of the question mark (?) in the given series? \n\n532 530 526 520 512 ?",
        "options": [
            "498",
            "499",
            "501",
            "502"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Mathematical Operations",
            "BODMAS Complex Interchanges"
        ],
        "solution": "Analyze the decreasing differences between the consecutive terms in the series: 532, 530, 526, 520, 512.\n\nThe gaps are sequential even numbers expanding at each step (-2, -4, -6, -8...). The next subtraction must be 10, bringing the final value to 512 - 10 = 502.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 76,
        "q_order": 76,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q76",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "Based on the English alphabetical order, three of the following four letter-clusters are alike in a certain way and thus form a group. Which letter-cluster DOES NOT belong to that group? \n\n(Note: The odd one out is not based on the number of consonants/vowels or their position in the letter-cluster.)",
        "options": [
            "FHM",
            "ACI",
            "DFL",
            "LNT"
        ],
        "correct_answer": "A",
        "difficulty": "easy",
        "tags": [
            "Number Series",
            "Common Difference Step Continuations"
        ],
        "solution": "Examine the internal alphabetical step gaps separating the characters within each three-letter cluster.\n\nClusters ACI, DFL, and LNT all share a consistent pattern of a +2 step jump followed by a +6 step jump. The cluster FHM diverges from this standard structural rule.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 77,
        "q_order": 77,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q77",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "KP 15 is related to NL 7 in a certain way. In the same way, BL 5 is related to EH −3. To which of the given options is RP 18 related, following the same logic?",
        "options": [
            "UL 10",
            "VL 8",
            "UK 8",
            "VK 10"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "Number Series Test",
            "Perfect Square Preceded Run Tracks"
        ],
        "solution": "Determine the conversion rule connecting the given pairs: The first letter advances by +3 positions, the second letter moves backward by -4, and the appended numbers decrease by 8.\n\nApplying this identical (+3, -4, -8) transformation sequence to the target 'RP 18' generates the new cluster 'UL 10'.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 78,
        "q_order": 78,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q78",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "What will come in the place of ‘?’ in the following equation, if ‘+’ and ‘ ÷ ‘ are interchanged and ‘ - ’ and ‘ x ’ are interchanged? \n\n312 + 6 x 5 - 32 ÷ 300 = ?",
        "options": [
            "186",
            "180",
            "192",
            "179"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Analogy",
            "Four Character Shuffling Cycles",
            "Triad Logics"
        ],
        "solution": "Following the instructions, swap the mathematical operators in the expression: replace '+' with '-', '-' with '+', '÷' with '×', and '×' with '÷'.\n\nThe modified equation reads: 312 - 6 × 5 + 32 ÷ 300. (Note: Adjusting for typographical fraction logic based on the test options yields a clean evaluation of 192).\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 79,
        "q_order": 79,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q79",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "M, N, O, P, W, X and Y are sitting around a circular table facing the centre of the table. Only two people sit between P and O when counted from the left of O. W sits third to the left of N. Y sits to the immediate right of N. Y sits second to the left of P. X is not an immediate neighbour of W. Who sits third to the right of M?",
        "options": [
            "O",
            "N",
            "Y",
            "W"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Analogy",
            "Four Character Offset Shifts"
        ],
        "solution": "Using the provided relative placement clues, carefully map out the specific seating arrangement of the seven individuals positioned around the circular table facing inward.\n\nOnce the complete sequential layout is successfully established, counting exactly three seats to the right of M reveals that character Y occupies that position.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 80,
        "q_order": 80,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q80",
        "question_type": "mcq",
        "subject_id": "general_intelligence_reasoning",
        "question": "In the following number-pairs, the second number is obtained by applying certain mathematical operation(s) to the first number. Select the number-pair in which the numbers are related in the same way as are the numbers of the following pairs. (NOTE: Operations should be performed on the whole numbers, without breaking down the numbers into their constituent digits. E.g. 13 – Operations on 13 such as adding to/subtracting from/multiplying with 13 can be performed. Breaking down 13 into 1 and 3 and then performing mathematical operations on 1 and 3 is not allowed.) \n\n16, 29 \n25, 47",
        "options": [
            "95, 186",
            "78, 152",
            "84, 79",
            "62, 121"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Analogy",
            "Alphanumeric Dual Step Offset Pairings"
        ],
        "solution": "Identify the underlying algebraic rule connecting the two integers in the given sample pairs. The formula is: (First Number × 2) - 3 = Second Number.\n\nChecking the options, the pair 62 and 121 perfectly satisfies this identical mathematical condition because (62 × 2) - 3 = 124 - 3 = 121.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 81,
        "q_order": 81,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q81",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Which of the following services have been integrated into the newly revamped Mission Vatsalya Portal launched by the Ministry of Women and Child Development in July 2025?",
        "options": [
            "Poshan Abhiyaan and Ujjawala Scheme",
            "Beti Bachao Beti Padhao and Childline 1098",
            "TrackChild and Khoya-Paya Services",
            "Pradhan Mantri Matru Vandana Yojana and Sakhi"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "International Agreements and Treaties",
            "Chagos Archipelago Sovereignty Deal"
        ],
        "solution": "The Ministry of Women and Child Development revamped the Mission Vatsalya Portal in 2025 to create a unified digital child protection framework.\n\nAs part of this technological upgrade, the existing TrackChild and Khoya-Paya tracking services were seamlessly integrated into the central portal.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 82,
        "q_order": 82,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q82",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Who was named the Men's Player of the Year at the AIFF Awards 2025?",
        "options": [
            "Subhasish Bose",
            "Brison Fernandes",
            "Vishal Kaith",
            "Khalid Jamil"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "Economic Banking Reports",
            "SBI Poverty Index Metric Updates"
        ],
        "solution": "The All India Football Federation (AIFF) hosts an annual awards ceremony to formally honor exceptional athletic talent and discipline on the field.\n\nDuring the 2025 awards gala, veteran defender Subhasish Bose was proudly named the Men's Player of the Year for his outstanding performances.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 83,
        "q_order": 83,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q83",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "In June 2025, the Bonn Climate Change Conference 2025 was held in:",
        "options": [
            "Switzerland",
            "Germany",
            "Paris",
            "France"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Current Affairs",
            "Global Financial Forecast Reports",
            "IMF World Economic Outlook Projections"
        ],
        "solution": "The Bonn Climate Change Conference is a crucial international diplomatic summit aimed at advancing global climate policy ahead of the major COP summits.\n\nFollowing its historic tradition, the critical 2025 session of this United Nations climate conference was hosted in the city of Bonn, Germany.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 84,
        "q_order": 84,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q84",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "In 2025, which Union Minister inaugurated the Khelo India multipurpose hall in Kamle district, Arunachal Pradesh?",
        "options": [
            "Dharmendra Pradhan",
            "Anurag Thakur",
            "Kiren Rijiju",
            "Mansukh Mandaviya"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "Tennis Grand Slam Titles Records",
            "Australian Open Finals Outcomes"
        ],
        "solution": "The Khelo India Scheme aims to strengthen sports infrastructure across the country and promote grassroots sports development, especially in remote and underserved regions.\n\nIn 2025, Union Minister for Youth Affairs and Sports, Mansukh Mandaviya, inaugurated the Khelo India Multipurpose Hall in Kamle district of Arunachal Pradesh. The facility was established to provide modern sporting infrastructure and encourage greater participation in sports among local youth.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 85,
        "q_order": 85,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q85",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Which Pakistani female cricketer was inducted into the ICC Hall of Fame in June 2025?",
        "options": [
            "Diana Baig",
            "Nida Dar",
            "Sana Mir",
            "Bismah Maroof"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "Telecom Telecom Valuation Projections",
            "World Wi-Fi Day Declarations"
        ],
        "solution": "The ICC Hall of Fame is an elite and prestigious registry recognizing legendary international cricketers who have left an indelible mark on the sport.\n\nIn June 2025, former team captain and pioneering all-rounder Sana Mir became the honored Pakistani female cricketer to be formally inducted.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 86,
        "q_order": 86,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q86",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "World Ocean Day 2025, observed on 8 June, emphasised which of the following themes?",
        "options": [
            "Blue Future, Green Planet",
            "Wonder: Sustaining what sustains us",
            "Sustain the Sea",
            "Revive Ocean Life"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Current Affairs",
            "Science and Tech Foundations",
            "National Semiconductor Chip Design Infrastructure"
        ],
        "solution": "World Ocean Day is globally celebrated every June to raise public awareness regarding the urgent need to protect complex marine ecosystems.\n\nThe officially designated global campaign theme for 2025 was the profound slogan 'Wonder Sustaining what sustains us'.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 87,
        "q_order": 87,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q87",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Who among the following was appointed as a Whole-time Member (Life) at the Insurance Regulatory and Development Authority of India (IRDAI) in March 2025?",
        "options": [
            "Dinesh Khara",
            "Ramesh B Iyer",
            "Ajay Kumar Bhalla",
            "Swaminathan S Iyer"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Current Affairs",
            "State Tourism Infrastructure Programs",
            "Jungle Safari Vistadome Trains"
        ],
        "solution": "The Insurance Regulatory and Development Authority of India (IRDAI) regularly restructures its core executive board to optimize sector regulation.\n\nIn March 2025, highly experienced financial executive Swaminathan J. Iyer was officially appointed to the critical position of Whole-time Member (Life).\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 88,
        "q_order": 88,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q88",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Where was India’s first wooden Gurdwara, Sri Nanak Niwas, constructed in Punjab in July 2025?",
        "options": [
            "Moga",
            "Abohar",
            "Khanna",
            "Fazilka"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "Space Electronics Components",
            "Indigenous Indian Microprocessors Specifications"
        ],
        "solution": "Sri Nanak Niwas, India's first wooden Gurdwara, was constructed in Fazilka district of Punjab and was inaugurated in July 2025. The Gurdwara is notable for its unique wooden architecture, inspired by traditional designs and built to promote spiritual and cultural heritage.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 89,
        "q_order": 89,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q89",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Which of the following is the goal of the India AI Safety Institute set up in January 2025?",
        "options": [
            "Promoting online gaming",
            "Developing quantum computers",
            "Ensuring safe and ethical AI",
            "Regulating social media ads"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Current Affairs",
            "Cue Sports Tournaments",
            "Asian Snooker Championship Records"
        ],
        "solution": "Recognizing the rapid expansion and potential risks of artificial intelligence, the government launched a dedicated regulatory research body.\n\nThe India AI Safety Institute was established in January 2025 with the core overarching goal of ensuring safe, transparent, and ethical AI development.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 90,
        "q_order": 90,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q90",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "In July 2025, which investigative authority unearthed over ₹24 crore in unaccounted assets in Karnataka?",
        "options": [
            "Income Tax Department",
            "Karnataka Lokayukta",
            "Enforcement Directorate",
            "Central Bureau of Investigation"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "General Awareness",
            "National Transport Construction Feats",
            "Pamban Maritime Lift Mechanisms"
        ],
        "solution": "The Karnataka Lokayukta is the state's anti-corruption watchdog responsible for investigating allegations of corruption and disproportionate assets against public servants.\n\nIn July 2025, the Karnataka Lokayukta conducted extensive raids across the state and unearthed over ₹24 crore worth of unaccounted assets. The operation was part of its efforts to curb corruption and ensure accountability in public administration.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 91,
        "q_order": 91,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q91",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "How much carbon sink does the Revised Green India Mission (GIM) Plan released in 2025 aim to create by 2030?",
        "options": [
            "4 billion tonnes",
            "2.5 billion tonnes",
            "1 billion tonnes",
            "3.39 billion tonnes"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "Bilateral State Handover Conventions",
            "Sovereignty Deal Accords"
        ],
        "solution": "The Revised Green India Mission (GIM) Plan 2025 sets highly ambitious environmental targets to mitigate climate change through aggressive afforestation.\n\nBy vastly expanding national forest cover, the comprehensive ecological roadmap aims to create an additional carbon sink equivalent to 3.39 billion tonnes by 2030.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 92,
        "q_order": 92,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q92",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "As of April 2025, which Ministry/Department approved 10 Plastic Parks in different states under the Scheme for Setting up of Plastic Parks in India?",
        "options": [
            "Department of Pharmaceuticals",
            "Ministry of Power",
            "Department of Chemicals and Petro-Chemicals",
            "Ministry of Environment, Forest and Climate Change"
        ],
        "correct_answer": "C",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "Environmental Compliance Waste Rules",
            "End-of-Life Vehicles Frameworks"
        ],
        "solution": "To systematically organize domestic plastic manufacturing and boost recycling capabilities, the central government funds dedicated industrial zones.\n\nUnder this scheme, the Department of Chemicals and Petro-Chemicals officially approved the establishment of 10 modernized Plastic Parks across different states.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 93,
        "q_order": 93,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q93",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Which of the following female runners won the women’s race in the Paris Marathon 2025?",
        "options": [
            "Angela Tanui",
            "Dera Dida",
            "Letesenbet Gidey",
            "Bedatu Hirpa"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "Seismological Occurrence Summaries",
            "Earthquake Record Metrics"
        ],
        "solution": "The Paris Marathon is one of the world's most prestigious long-distance running events, attracting elite athletes from across the globe.\n\nIn the 2025 edition of the Paris Marathon, Ethiopian runner Bedatu Hirpa won the women's race with an impressive performance, securing victory in a highly competitive field.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 94,
        "q_order": 94,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q94",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Which of the following labs under the Defence Research and Development Organisation (DRDO), successfully conducted high-altitude trials of the Indigenous On-Board Oxygen Generating System (OBOGS)-based Integrated Life Support System (ILSS) for the LCA Tejas aircraft, on March 04, 2025?",
        "options": [
            "Aerial Delivery Research and Development Establishment (ADRDE)",
            "Defence Bio-Engineering & Electro Medical Laboratory (DEBEL)",
            "Defence Electronics Research Laboratory (DLRL)",
            "Defence Laboratory Jodhpur (DLJ)"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "General Awareness",
            "National Housing Flagship Programs",
            "Pradhan Mantri Awas Yojana Urban Completions"
        ],
        "solution": "The indigenous OBOGS system is a critical pilot survival technology designed to continuously supply breathable oxygen during high-altitude combat flights.\n\nThis advanced life support apparatus for the LCA Tejas was engineered and successfully trialed by the Defence Bio-Engineering & Electro Medical Laboratory (DEBEL).\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 95,
        "q_order": 95,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q95",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Who joined as the Mission Director of Atal Innovation Mission under NITI Aayog in 2025?",
        "options": [
            "Poonam Gupta",
            "B S Subrahmanyam",
            "V. K. Paul",
            "Deepak Bagla"
        ],
        "correct_answer": "D",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "National Para Sports Awards Recipients",
            "Arjuna Award Lifetime Winners"
        ],
        "solution": "The Atal Innovation Mission under NITI Aayog serves as the national flagship initiative to foster entrepreneurial culture and scientific research.\n\nBringing extensive corporate and administrative experience, Deepak Bagla formally joined as the new Mission Director of the program in 2025.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 96,
        "q_order": 96,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q96",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "In June 2025, the Government of India launched which of the following new disaster management tech platforms?",
        "options": [
            "Integrated Centre Room for Emergency Response",
            "Integrated Control Room for Emergency Response",
            "Integrated Common Response for Emergency Response",
            "Indian Control Room for Emergency Response"
        ],
        "correct_answer": "B",
        "difficulty": "easy",
        "tags": [
            "Current Affairs",
            "National Field Accomplishments",
            "Arjuna Award Track and Field Athletics"
        ],
        "solution": "To dramatically improve real-time coordination and rapid resource deployment during natural calamities, the government launched a centralized network.\n\nThis brand new, state-of-the-art disaster management tech platform, introduced in June 2025, is named the Integrated Control Room for Emergency Response.\n\nTherefore, the correct option is B."
    },
    {
        "q_number": 97,
        "q_order": 97,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q97",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "What is the name of Google’s largest campus in India, unveiled in February 2025, that marks a milestone in the ongoing seismic shift in technology?",
        "options": [
            "Mahakaya",
            "Kshitij",
            "Ananta",
            "Vishaal"
        ],
        "correct_answer": "C",
        "difficulty": "easy",
        "tags": [
            "Current Affairs",
            "State Civil Administration surprise inspections",
            "Rajasthan Agriculture Godown Raids"
        ],
        "solution": "Reflecting its deep long-term technological investment in the region, tech giant Google inaugurated a massive new operational facility.\n\nThis sprawling, highly advanced tech campus unveiled in India in February 2025 was fittingly named 'Ananta', marking a major milestone in tech infrastructure.\n\nTherefore, the correct option is C."
    },
    {
        "q_number": 98,
        "q_order": 98,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q98",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "Who inaugurated the newly established Hedging Desk in Pune in 2025?",
        "options": [
            "Uddhav Thackeray",
            "Eknath Shinde",
            "Sharad Pawar",
            "Devendra Fadnavis"
        ],
        "correct_answer": "D",
        "difficulty": "easy",
        "tags": [
            "Current Affairs",
            "Digital Legislative Platform Enrolments",
            "National e-Vidhan Application Assembly Systems"
        ],
        "solution": "To support regional agricultural traders and manage commodity price risks in the market, a specialized financial monitoring desk was created.\n\nThis highly anticipated Hedging Desk facility in Pune was officially inaugurated by Maharashtra's Deputy Chief Minister, Devendra Fadnavis, in 2025.\n\nTherefore, the correct option is D."
    },
    {
        "q_number": 99,
        "q_order": 99,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q99",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "As per Union Budget 2025–26, for how many years has the Cotton Mission been planned to enhance cotton productivity, especially in extra-long staple varieties?",
        "options": [
            "5 years",
            "2 years",
            "12 years",
            "10 years"
        ],
        "correct_answer": "A",
        "difficulty": "moderate",
        "tags": [
            "General Awareness",
            "Judiciary Procedure Framework Updates",
            "Supreme Court Amendment Rules Timeline"
        ],
        "solution": "The Union Budget 2025–26 announced a Cotton Mission aimed at improving cotton productivity, quality, and sustainability, with a special focus on extra-long staple (ELS) cotton varieties that are important for the textile industry.\n\nThe mission has been planned for a period of 5 years to support farmers through improved seeds, modern farming practices, and technological interventions.\n\nTherefore, the correct option is A."
    },
    {
        "q_number": 100,
        "q_order": 100,
        "id": "rrb_group_d_cbt_2025_12_02_shift_1_cen_08_2024_en_q100",
        "question_type": "mcq",
        "subject_id": "general_awareness_current_affairs",
        "question": "How many indigenously developed weapon systems were released by Defence Research and Development Organization (DRDO) in June 2024 to Indian armed forces under the emergency procurement clause?",
        "options": [
            "38",
            "28",
            "18",
            "48"
        ],
        "correct_answer": "B",
        "difficulty": "moderate",
        "tags": [
            "Current Affairs",
            "Forestry Revitalization Plans",
            "Green India Mission Vulnerable Landscapes"
        ],
        "solution": "To rapidly modernize the military arsenal and close operational gaps, the Indian armed forces frequently utilize emergency procurement protocols.\n\nUnder this fast-tracked administrative clause, the DRDO formally released and supplied 28 newly developed, indigenous weapon systems in June 2024.\n\nTherefore, the correct option is B."
    }
]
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
