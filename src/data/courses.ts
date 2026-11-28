import type { Course, CourseTerm } from "./types";

/** The term the homepage features. Switch to "2A" content when it exists. */
export const CURRENT_COURSE_TERM: CourseTerm = "1B";

export const COURSE_TERM_INFO: Record<CourseTerm, { name: string; season: string }> = {
  "1A": { name: "1A", season: "Fall 2026" },
  "1B": { name: "1B", season: "Winter 2027" },
};

export const COURSES: Course[] = [
  {
    code: "MATH 135",
    slug: "math-135",
    title: "Algebra for Honours Mathematics",
    term: "1A",
    basis: "Fall 2025 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/nyh5zp" },
    summary:
      "A proof-focused introduction to mathematical language through number systems, modular arithmetic, complex numbers, and polynomials.",
    overview:
      "MATH 135 is less about routine algebra and more about learning how mathematicians read, build, and communicate proofs. The course uses familiar algebraic systems to develop precise reasoning, strong problem-solving habits, and the ability to connect ideas across topics.",
    highlights: [
      { label: "Focus", value: "Proof writing" },
      { label: "Final exam", value: "40%" },
      { label: "Materials", value: "No added cost" },
      { label: "Archived AI policy", value: "Not permitted" },
    ],
    topics: [
      "Mathematical language, definitions, and proof techniques",
      "Integers and modular arithmetic",
      "Rational and real number systems",
      "Complex numbers and polynomials",
      "Choosing and combining proof strategies",
    ],
    outcomes: [
      "Read proofs and explain how each step follows.",
      "Turn definitions, theorems, and known facts into a plan for a problem.",
      "Write clear, logically ordered proofs using precise notation and language.",
      "Combine techniques from different parts of the course to solve unfamiliar problems.",
    ],
    gradingSchemes: [
      {
        assessments: [
          {
            name: "Weekly assessments",
            weight: "35%",
            detail: "Three Crowdmark assignments followed by eight in-person quizzes.",
          },
          { name: "Midterm", weight: "25%", detail: "In-person, 110 minutes in the archived offering." },
          { name: "Final exam", weight: "40%", detail: "Scheduled during the final examination period." },
        ],
      },
    ],
    gradingNotes: [
      "The first three assignments could be completed in groups of one to three, but every member was expected to understand the submitted work.",
      "In-person quizzes and exams were closed-book, calculators were not allowed, and a theorem reference sheet was provided.",
      "The archived outline also offered academic-integrity bonus quizzes worth up to 3% in total.",
    ],
    materials: [
      "Required: Language and Proofs in Algebra: an Introduction, version 1.4.2 (free).",
      "The detailed weekly schedule, learning objectives, notes, and announcements were provided through LEARN.",
    ],
    workload: [
      "A graded assignment or quiz was scheduled most Mondays.",
      "The outline expected students to attempt problems independently before discussing strategies with classmates.",
      "Students were encouraged to use instructor open hours and to keep up with the 49 weekly learning-objective skills posted on LEARN.",
    ],
    policies: [
      "Late assignments lost 1% of the entire assignment mark per minute in the archived offering.",
      "Approved exemptions could move missed assessment weight to the final exam.",
      "Generative AI was not permitted for course materials or assessments because independent proof-writing practice was a core objective.",
    ],
  },
  {
    code: "MATH 117",
    slug: "math-117",
    title: "Calculus 1 for Engineering",
    term: "1A",
    basis: "Fall 2025 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/nvm2q5" },
    summary:
      "Engineering calculus covering functions, limits, differentiation, optimization, integration, and polar coordinates.",
    overview:
      "MATH 117 develops the calculus tools used throughout engineering. It begins with functions and algebraic preparation, builds through limits and derivatives, and finishes with integration techniques and geometric applications.",
    highlights: [
      { label: "Focus", value: "Engineering calculus" },
      { label: "Final exam", value: "50%" },
      { label: "Tutorials", value: "Weekly" },
      { label: "Materials", value: "No added cost" },
    ],
    topics: [
      "Functions, inverses, symmetry, conic sections, and partial fractions",
      "Sequences, limits, continuity, and the major value theorems",
      "Differentiation rules, related rates, approximation, and optimization",
      "Definite and indefinite integrals, substitution, and integration by parts",
      "Areas, volumes, arc length, improper integrals, and polar coordinates",
    ],
    outcomes: [
      "Manipulate functions and perform core algebraic calculations used in calculus.",
      "Evaluate and apply limits, derivatives, and integrals.",
      "Use derivatives to sketch curves and solve optimization problems.",
      "Use integration to calculate area, average value, arc length, and volume.",
    ],
    gradingSchemes: [
      {
        assessments: [
          { name: "Tutorial assignments", weight: "20%", detail: "Ten in-person assignments; the best eight counted." },
          { name: "Midterm exam", weight: "30%", detail: "In-person during first-year midterm week." },
          { name: "Final exam", weight: "50%", detail: "In-person during the final examination period." },
        ],
      },
    ],
    gradingNotes: [
      "Tutorial problems could be discussed in groups, but each student had to submit their own solution in their own words.",
      "Personal notes, MATH 117 LEARN resources, and a scientific non-graphing calculator were permitted for tutorial assignments in the archived offering.",
    ],
    materials: [
      "Required: Math 117 Calculus I for Engineering lecture notes by D. Harmsworth (free on LEARN).",
      "Required: Calculus — Early Transcendentals by D. Guichard (free on LEARN).",
    ],
    workload: [
      "A graded problem set was completed and submitted during each weekly tutorial.",
      "Preparation meant reviewing the previous week and attempting posted practice problems before tutorial.",
      "The course moved from pre-calculus review to integration and polar coordinates over a dense 13-week schedule.",
    ],
    policies: [
      "Tutorial submissions were due by the end of the tutorial, with no late extension in the archived offering.",
      "There was no make-up midterm; with approved documentation, its weight moved to the final exam.",
      "Generative AI was not permitted for course materials or assessments.",
    ],
  },
  {
    code: "MATH 115",
    slug: "math-115",
    title: "Linear Algebra for Engineering",
    term: "1A",
    basis: "Fall 2025 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/nwc5g7" },
    summary:
      "Vectors, systems of equations, matrices, subspaces, transformations, determinants, complex numbers, and eigenvalues.",
    overview:
      "MATH 115 introduces the algebraic and geometric language behind many engineering models. The course connects computational techniques such as row reduction with deeper ideas including vector spaces, transformations, and eigenvectors.",
    highlights: [
      { label: "Focus", value: "Linear algebra" },
      { label: "Final exam", value: "55–60%" },
      { label: "Grade calculation", value: "Best of 2 schemes" },
      { label: "Materials", value: "No added cost" },
    ],
    topics: [
      "Vector geometry, lines, planes, dot products, cross products, and projections",
      "Systems of linear equations, row reduction, rank, and matrix algebra",
      "Span, linear independence, subspaces, bases, and dimension",
      "Linear transformations, kernels, ranges, and inverses",
      "Determinants, complex numbers, eigenvalues, eigenvectors, and diagonalization",
    ],
    outcomes: [
      "Solve geometric and systems-of-equations problems using vectors and matrices.",
      "Explain span, independence, bases, and subspaces algebraically and geometrically.",
      "Connect matrices with common linear transformations such as rotations and projections.",
      "Compute determinants, complex roots, eigenvalues, eigenvectors, and diagonalizations.",
    ],
    gradingSchemes: [
      {
        name: "Scheme 1",
        assessments: [
          { name: "Weekly tutorial assignments", weight: "10%" },
          { name: "Python assignments", weight: "5%" },
          { name: "Midterm", weight: "30%" },
          { name: "Final exam", weight: "55%" },
        ],
      },
      {
        name: "Scheme 2",
        assessments: [
          { name: "Weekly tutorial assignments", weight: "10%" },
          { name: "Python assignments", weight: "5%" },
          { name: "Midterm", weight: "25%" },
          { name: "Final exam", weight: "60%" },
        ],
        note: "Both schemes were calculated, and the higher result became the final grade.",
      },
    ],
    gradingNotes: [
      "The lowest tutorial score and the lowest of five Python-assignment scores were dropped.",
      "Completing every tutorial with a genuine attempt earned a 1% bonus, subject to the archived outline's absence rules.",
    ],
    materials: [
      "Required: Linear Algebra for Engineering Fall 2025 Course Notes (free on LEARN).",
      "Optional: Linear Algebra with Applications by Keith Nicholson (free on LEARN).",
      "The Python assignments used prewritten code and did not assume prior Python experience.",
    ],
    workload: [
      "Approximately ten in-person tutorial assignments combined computation, connections to earlier material, and proof/disproof questions.",
      "Five week-long Python assignments explored larger-scale applications of linear algebra; the best four counted.",
      "Tutorial collaboration was allowed in groups of up to three, but every student submitted an individual solution.",
    ],
    policies: [
      "Tutorials allowed only lecture notes, MATH 115 LEARN resources, and a scientific non-graphing calculator.",
      "Students seeking an absence exemption had to use the approved process and notify their instructor immediately.",
      "Generative AI was not permitted for computations, problem solving, proof writing, course materials, or assessments.",
    ],
  },
  {
    code: "CS 137",
    slug: "cs-137",
    title: "Programming Principles",
    term: "1A",
    basis: "Fall 2025 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/nr4xfc" },
    summary:
      "An intensive introduction to C programming, memory, pointers, modular design, data structures, and algorithm analysis.",
    overview:
      "CS 137 moves from core programming constructs into the C memory model and low-level data structures. The emphasis is on writing, testing, and reasoning about medium-sized programs—not just producing code that passes a few examples.",
    highlights: [
      { label: "Language", value: "C" },
      { label: "Final exam", value: "50%" },
      { label: "Assignments", value: "30%" },
      { label: "Pass condition", value: "Assignments + exams" },
    ],
    topics: [
      "C fundamentals, decisions, loops, functions, modules, and compilation",
      "Recursion, arrays, pointers, floating-point computation, and structures",
      "Dynamic memory allocation, characters, strings, and Valgrind",
      "Big-O analysis, searching, and sorting algorithms",
      "Linked lists, modularization, abstraction, and testing",
    ],
    outcomes: [
      "Produce well-designed, documented, tested programs of moderate size.",
      "Use imperative programming patterns and the C memory model effectively.",
      "Allocate and free memory correctly and build abstractions using pointers.",
      "Implement common data structures and analyze algorithm efficiency.",
    ],
    gradingSchemes: [
      {
        assessments: [
          { name: "Assignments", weight: "30%", detail: "A0 was ungraded; the remaining assignments were equally weighted." },
          { name: "Midterm", weight: "20%", detail: "Covered the first six modules in the archived offering." },
          { name: "Final exam", weight: "50%", detail: "Scheduled during the final examination period." },
        ],
      },
    ],
    gradingNotes: [
      "Students had to pass both the assignment portion and the weighted exam portion to pass the course.",
      "Assignments were submitted through LEARN/Marmoset and were normally due Friday at 11:59 p.m.",
    ],
    materials: [
      "No additional course costs were listed.",
      "Optional: C Programming for Scientists and Engineers with Applications by Reddy and Ziegler.",
      "Course tools included Marmoset, the student Linux environment, compiler/debugging tools, and Valgrind.",
    ],
    workload: [
      "The archived schedule assigned A0 through A9 across the term, alongside weekly Friday tutorials.",
      "Programming topics accumulated quickly: later assignments depended on earlier modules and debugging skills.",
      "Students were expected to test, document, and reason about programs—not only implement the requested output.",
    ],
    policies: [
      "MOSS was used to compare assignments for potential similarity and academic-integrity concerns.",
      "Course materials and assessment content could not be shared publicly without permission.",
      "Generative AI was not permitted for course materials or assessments in the archived outline.",
    ],
  },
  {
    code: "CHE 102",
    slug: "che-102",
    title: "Chemistry for Engineers",
    term: "1A",
    basis: "Fall 2025 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/nrnzsq" },
    summary:
      "Engineering chemistry through stoichiometry, gases, kinetics, phase and chemical equilibrium, and electrochemistry.",
    overview:
      "CHE 102 applies foundational chemistry to engineering-style problems. The course connects molecular explanations with quantitative analysis and asks students to consider the safety and sustainability implications of chemical processes.",
    highlights: [
      { label: "Focus", value: "Engineering chemistry" },
      { label: "Final exam", value: "50%" },
      { label: "Tutorials", value: "2 hours weekly" },
      { label: "Archived AI policy", value: "Conditional use" },
    ],
    topics: [
      "Stoichiometry, chemical reactions, compounds, mixtures, and unit conversion",
      "Gas pressure, kinetic molecular theory, ideal and real gases, and states of matter",
      "Reaction rates, concentration effects, temperature effects, and collision theory",
      "Phase equilibrium, phase diagrams, solutions, and colligative properties",
      "Chemical equilibrium, redox reactions, galvanic cells, and the Nernst equation",
    ],
    outcomes: [
      "Explain ideal-system behavior using the molecular nature of matter.",
      "Balance reactions and perform stoichiometric and ideal-gas calculations.",
      "Select and apply appropriate laws for equilibrium and reaction-rate problems.",
      "Identify safety and sustainability concerns in chemical processes.",
    ],
    gradingSchemes: [
      {
        assessments: [
          { name: "Tutorial participation", weight: "10%", detail: "The best nine of ten tutorial grades counted." },
          { name: "Mobius assignments", weight: "10%", detail: "Six approximately biweekly online assignments." },
          { name: "Midterm exam", weight: "30%", detail: "In-person in the archived offering." },
          { name: "Final exam", weight: "50%", detail: "In-person during the final examination period." },
        ],
      },
    ],
    gradingNotes: [
      "If the weighted midterm-and-final average was below 50%, that exam average became the course grade.",
      "Archived exams allowed one double-sided letter-sized reference sheet and any calculator.",
    ],
    materials: [
      "No required paid material was listed.",
      "Optional: General Chemistry: Principles and Modern Applications by Petrucci et al.; previous editions were acceptable.",
      "A copy of the optional text was held on reserve at the Davis Centre Library.",
    ],
    workload: [
      "Weekly two-hour tutorials emphasized problem solving in groups of two or three.",
      "Mobius assignments were available for roughly two weeks and due approximately every other week.",
      "The course progressed through six large units, with reading week and first-year midterm week interrupting the sequence.",
    ],
    policies: [
      "No late tutorials or Mobius assignments were accepted in the archived offering.",
      "Generative AI could be used only where the instructor or assignment instructions explicitly permitted it, with documentation, citation, and acknowledgement.",
      "Students remained responsible for the accuracy and originality of any work supported by permitted AI tools.",
    ],
  },
  {
    code: "SE 101",
    slug: "se-101",
    title: "Introduction to Methods of Software Engineering",
    term: "1A",
    basis: "Fall 2025 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/ngqdux" },
    summary:
      "A project-driven introduction to software processes, teamwork, technical communication, professional practice, and development tools.",
    overview:
      "SE 101 introduces software engineering as both a technical process and a profession. Lectures cover lifecycle, management, communication, ethics, and risk, while labs build practical experience with tools ranging from Git and Python to databases and Android development.",
    highlights: [
      { label: "Largest component", value: "50% team project" },
      { label: "Final exam", value: "None listed" },
      { label: "Late-work buffer", value: "5 grace days" },
      { label: "Archived AI policy", value: "Required" },
    ],
    topics: [
      "Software requirements, architecture, design, implementation, testing, and maintenance",
      "Project planning, Agile methods, Scrum, and Kanban",
      "Professionalism, ethics, law, intellectual property, safety, and risk",
      "Technical communication and preparation for co-op",
      "Git/GitFlow, Python, PyTest, regular expressions, debugging, databases, and Android development",
    ],
    outcomes: [
      "Understand the major phases and supporting activities of the software lifecycle.",
      "Use foundational project-management and Agile concepts in team work.",
      "Recognize professional, ethical, legal, safety, and intellectual-property responsibilities.",
      "Build practical familiarity with common software-development tools and workflows.",
    ],
    gradingSchemes: [
      {
        assessments: [
          { name: "Team project", weight: "50%" },
          { name: "Labs", weight: "25%" },
          { name: "Quizzes", weight: "25%" },
          {
            name: "Co-op Fundamentals for Engineering",
            weight: "Listed as 5%*",
            detail: "The archived table lists this separately; confirm how it applies in the current offering.",
          },
        ],
      },
    ],
    gradingNotes: [
      "The Fall 2025 assessment table appears to total more than 100% when the separately listed co-op component is included, so students should verify the current grading scheme.",
      "Deliverables were normally due at 5:00 p.m., and the course provided five grace days across the term.",
    ],
    materials: [
      "Readings were provided free through Piazza and/or LEARN.",
      "Required tools included LEARN, Piazza, Waterloo GitLab, Python, and MySQL.",
      "A laptop was expected, and each project team needed access to an Android device or an approved alternative.",
    ],
    workload: [
      "Half of the listed grade came from a team project, making coordination and steady progress important.",
      "Labs covered the practical tools and methodologies listed in the course outcomes.",
      "The archived outline required students to activate their Waterloo GitLab account early in the term to avoid a course-grade penalty.",
    ],
    policies: [
      "Work submitted after 5:00 p.m. but before midnight lost 10%; later work lost 25% per day in the archived offering.",
      "Assignments could be automatically graded and checked for similarity using tools such as MOSS.",
      "The archived outline explicitly required generative AI for this course; current instructors and assignment instructions determine acceptable use.",
    ],
  },
  // ---------------------------------------------------------------------------
  // 1B (Winter 2027). Summarized from Winter 2026 outlines (the Winter 2027
  // outlines aren't published yet), with forward-looking dates taken from the
  // published Winter 2027 class schedule. Paraphrased; no staff contact details.
  // ---------------------------------------------------------------------------
  {
    code: "CS 138",
    slug: "cs-138",
    title: "Introduction to Data Abstraction and Implementation",
    term: "1B",
    basis: "Winter 2026 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/nv6sk4" },
    extraSources: [
      { label: "CS 138 course website", url: "https://student.cs.uwaterloo.ca/~cs138/index.shtml" },
      { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/SJcuF4mKn" },
      { label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/cs138" },
    ],
    summary:
      "CS 137's sequel in C++: classes, linked structures, trees, the memory model, templates and the basics of object-oriented design.",
    overview:
      "CS 138 picks up where CS 137 left off, switching from C to C++. The focus shifts from writing correct functions to designing abstractions: building stacks, queues, lists and trees yourself, deciding what belongs in an interface versus an implementation, and managing memory deliberately. The term ends with inheritance, templates and the Standard Template Library.",
    highlights: [
      { label: "Language", value: "C++" },
      { label: "Final exam", value: "50%" },
      { label: "Assignments", value: "25%" },
      { label: "Pass condition", value: "≥ 37.5/75 on exams" },
    ],
    topics: [
      "Unix and programming-language concepts; C++ basics, types, I/O, string and vector",
      "Stack, queue and priority-queue ADTs; linked and sorted linked lists",
      "Trees, binary trees and binary search trees",
      "The C/C++ memory model: pointers vs references, stack vs free store",
      "Recursion vs iteration, time and space complexity, testing and debugging",
      "Classes: interface vs implementation, construction and destruction, the adapter pattern",
      "Inheritance, templates, the template method pattern and the STL",
    ],
    outcomes: [
      "Use elementary abstract data types and explain how they work.",
      "Apply core object-oriented programming concepts.",
      "Write object-oriented code that builds and manipulates linked data structures.",
      "Write C++ without memory errors, even though the language won't stop you.",
    ],
    gradingSchemes: [
      {
        assessments: [
          { name: "Assignments", weight: "25%", detail: "A0 is mandatory but worth 0%; A1–A6 are weighted equally." },
          { name: "Midterm", weight: "25%", detail: "Held the week after Reading Week." },
          { name: "Final exam", weight: "50%", detail: "Scheduled during the final examination period." },
        ],
        note: "You must score at least 37.5 out of 75 on the midterm and final combined to pass the course.",
      },
    ],
    gradingNotes: [
      "A documented missed midterm moves its weight to the final. A self-declared 48-hour absence on an assignment gets you a 48-hour extension instead.",
      "You could not miss more than two assignments for any reason and still get credit for the course.",
      "Remark requests went to the course account within two weeks of marks being released, and only small code fixes were considered.",
    ],
    materials: [
      "No additional course costs were listed.",
      "Optional: Absolute C++ (6th ed.) by Savitch. Any good introductory C++ text will do.",
      "Assignments are submitted to Marmoset; secret test results appear after the deadline. Questions go to Piazza.",
    ],
    workload: [
      "Most assignments came in two parts: part 1 due on a Monday and part 2 that Friday, about every two weeks. Deadlines were 7:59 p.m.",
      "A0 was due at the end of the first week. It is worth nothing, but it is mandatory.",
      "Two 80-minute lectures (Tue/Thu) and a 50-minute Friday tutorial each week, plus a few extra lecture slots.",
      "Winter 2027 schedule: the midterm is Thursday, Feb 25, 10:30 a.m.–12:20 p.m.",
    ],
    policies: [
      "Generative AI was not permitted, including for assignments.",
      "All work is individual, with no group work on any assessment. Assignments are checked with MOSS for similarity.",
      "Don't post solutions publicly. If you keep them on GitHub, make the repository private before uploading.",
    ],
  },
  {
    code: "ECE 124",
    slug: "ece-124",
    title: "Digital Circuits and Systems",
    term: "1B",
    basis: "Winter 2026 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/np4tym" },
    extraSources: [
      { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/B1CutEmK2" },
      { label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/ece124" },
    ],
    summary:
      "How computers are built from logic: Boolean algebra, combinational and sequential circuits, state machines and Verilog.",
    overview:
      "ECE 124 is SE's first look below the software. You start from binary and Boolean algebra, learn to simplify and build combinational circuits, then move to flip-flops, counters and state machines that hold state. Circuits are described in Verilog and built and demonstrated in a paired lab.",
    highlights: [
      { label: "HDL", value: "Verilog" },
      { label: "Final exam", value: "50%" },
      { label: "Labs", value: "30%, in pairs" },
      { label: "Archived AI policy", value: "Allowed, with citation" },
    ],
    topics: [
      "Binary numbers, logic gates, Boolean algebra, minterms and maxterms",
      "Sum-of-products and product-of-sums forms, NAND/NOR synthesis, intro to Verilog",
      "Karnaugh maps, don't-cares, multilevel synthesis and Quine–McCluskey",
      "Multiplexers, decoders, encoders and Shannon's expansion",
      "Latches, flip-flops, registers and counters",
      "Finite state machines (Moore and Mealy), state minimization",
      "Asynchronous sequential circuits, race-free assignment and hazards",
      "Signed numbers, two's complement arithmetic and multiplication",
    ],
    outcomes: [
      "Use Boolean algebra and core digital design techniques.",
      "Design and optimize combinational logic from gates.",
      "Model gate and propagation delays and draw timing diagrams.",
      "Use design tools and a hardware description language to build, simulate and test circuits.",
      "Design and analyze synchronous and asynchronous sequential circuits using state machines.",
    ],
    gradingSchemes: [
      {
        assessments: [
          { name: "Labs 1 and 2", weight: "5% each", detail: "Each lab is half an individual quiz and half a group demonstration." },
          { name: "Labs 3 and 4", weight: "10% each", detail: "Same quiz-plus-demo format." },
          { name: "Midterm", weight: "20%", detail: "Held the week after Reading Week." },
          { name: "Final exam", weight: "50%", detail: "Scheduled during the final examination period." },
        ],
        note: "Labs count for their full 30% only if your exam average is at least 55%. Below that, the lab weight shrinks (down to 15% at an exam average of 40% or lower) and shifts to the exams.",
      },
    ],
    gradingNotes: [
      "A documented missed lab quiz or demo moves its weight to the other lab activities; a documented missed midterm moves to the final.",
    ],
    materials: [
      "Required: Fundamentals of Digital Logic with Verilog Design (2025 release). Roughly $55 for a 180-day eBook up to about $170 in print.",
      "Recommended: a faculty-approved scientific calculator, though the problems can be solved without one.",
      "Piazza is the main place for questions.",
    ],
    workload: [
      "Five scheduled lab sessions and four graded labs, done in pairs from the same lab section. Sign up for a group on LEARN early in week 2.",
      "Each lab session opens with a short quiz on the previous lab, then you demo it and start the next one. Attendance at your scheduled session is required.",
      "Ten ungraded practice problem sets from the textbook, with solutions discussed in weekly tutorials.",
      "Weekly reading assignments track the lectures closely.",
      "Winter 2027 schedule: both lecture sections have a 2-hour block on Friday, Feb 26, which is most likely the midterm.",
    ],
    policies: [
      "Unlike most 1B courses, the archived outline allowed generative AI for assignments, as long as you document and cite it. You are still accountable for everything you submit.",
    ],
  },
  {
    code: "ECE 140",
    slug: "ece-140",
    title: "Linear Circuits",
    term: "1B",
    basis: "Winter 2026 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/npxtp6" },
    extraSources: [
      { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/H1CuKNQF2" },
      { label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/ece140" },
    ],
    summary:
      "Analysing circuits with resistors, capacitors, inductors, sources and op-amps, up to AC steady state, with five hands-on labs.",
    overview:
      "ECE 140 teaches you to analyse linear circuits systematically, from Kirchhoff's laws through nodal and mesh analysis, Thévenin and Norton equivalents and op-amps, to transient response and AC analysis with phasors. Five labs give you practice building and debugging what you analyse on paper.",
    highlights: [
      { label: "Final exam", value: "45%" },
      { label: "Labs", value: "25%" },
      { label: "Midterm", value: "25%" },
      { label: "Archived AI policy", value: "Not permitted" },
    ],
    topics: [
      "Sources, energy and power, KVL and KCL",
      "Series and parallel circuits, voltage and current division",
      "Nodal analysis, mesh analysis and equivalent resistance",
      "Superposition, Thévenin and Norton equivalents, maximum power transfer",
      "Operational amplifier circuits",
      "Capacitors, inductors and transient response of RL and RC circuits",
      "Sinusoids, phasors, impedance, AC analysis and AC power",
    ],
    outcomes: [
      "Build and debug linear circuits with standard lab tools.",
      "Use voltage, current, power and the passive sign convention correctly.",
      "Analyze circuits with node-voltage, mesh and source-transformation methods.",
      "Simplify circuits with Thévenin and Norton equivalents.",
      "Analyze ideal op-amp circuits.",
      "Find the step and natural responses of RL and RC circuits.",
      "Apply impedance to analyze AC circuits in steady state.",
    ],
    gradingSchemes: [
      {
        assessments: [
          { name: "Labs", weight: "25%", detail: "Five labs; grading and attendance rules are in a separate lab syllabus." },
          { name: "Quizzes (CDTs)", weight: "5%", detail: "Five computer-based quizzes, one in each lab week." },
          { name: "Midterm", weight: "25%", detail: "Held the week after Reading Week." },
          { name: "Final exam", weight: "45%", detail: "Scheduled during the final examination period." },
        ],
      },
    ],
    gradingNotes: [
      "Lab late and missed-work penalties come from the lab coordinator's handouts, so read the lab syllabus as well as the course outline.",
    ],
    materials: [
      "Required: Engineering Circuit Analysis (10th international ed.), listed at about $62 for three months of access. Older editions are fine, but problem numbers may not match.",
      "Required: a faculty-approved non-programmable calculator (TI-30X II, Casio FX-300MS or Sharp EL-531X), under $30 at the W Store.",
      "Recommended: the free EveryCircuit simulator.",
    ],
    workload: [
      "Labs run every other week (weeks 3, 5, 9, 11 and 13): voltage and current, resistance, circuit analysis methods, op-amps and AC signals.",
      "The 2-hour tutorial slots in your schedule are for the computer-based quizzes and only meet in lab weeks.",
      "Weekly one-hour problem/analysis sessions are run by a tutor, and the Engineering Tutoring Office in E2 offers extra help.",
      "Textbook practice problems are the main way to study.",
      "Winter 2027 schedule: both lecture sections have a 2-hour block on Tuesday, Feb 23, which is most likely the midterm.",
    ],
    policies: [
      "Generative AI was not permitted, including for lab reports.",
      "Announcements go to both Piazza and LEARN. Missing one isn't accepted as an excuse, so check both.",
      "The calendar allows ECE 140 to be taken out of sequence if you need a reduced load. Talk to the SE office first.",
    ],
  },
  {
    code: "ECE 192",
    slug: "ece-192",
    title: "Engineering Economics and Impact on Society",
    term: "1B",
    basis: "Winter 2026 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/nr8c44" },
    extraSources: [
      { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/r1G4-q4Qtn" },
      { label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/ece192" },
    ],
    summary:
      "A quarter-credit course on the money side of engineering decisions: cash flows, present worth, rates of return and cost-benefit analysis.",
    overview:
      "ECE 192 teaches the tools engineers use to compare options financially: cash flow diagrams, the time value of money, present, annual and future worth, rates of return and cost-benefit analysis, finishing with uncertainty and decision trees. The calendar also lists the societal and environmental impact of engineering, but the Winter 2026 plan focused almost entirely on economics.",
    highlights: [
      { label: "Units", value: "0.25" },
      { label: "Final exam", value: "50%" },
      { label: "LEARN quizzes", value: "30%" },
      { label: "Assignments", value: "20%" },
    ],
    topics: [
      "Economic decision making, cost estimation and cash flow diagrams",
      "Time value of money, compounding and interest factors",
      "Depreciation and non-uniform cash flows",
      "Present, annual and future worth analysis",
      "Payback period, internal rate of return and incremental IRR",
      "Modified and external rates of return",
      "Benefit-cost ratios and sensitivity analysis",
      "Break-even, expected value and decision trees",
    ],
    outcomes: [
      "Recognize when an economic analysis is needed and what it adds to a decision.",
      "Draw cash flow diagrams and analyze cash flows.",
      "Calculate net present worth across a range of scenarios.",
      "Run a rate-of-return analysis on an engineering problem.",
      "Compare engineering project alternatives economically.",
    ],
    gradingSchemes: [
      {
        assessments: [
          { name: "Assignments", weight: "20%", detail: "Submitted to a LEARN dropbox." },
          { name: "Quizzes (2)", weight: "30%", detail: "On LEARN: an early-February quiz worth 10% and an early-April quiz worth 20%." },
          { name: "Final exam", weight: "50%", detail: "In person, during the exam period." },
        ],
      },
    ],
    gradingNotes: [
      "Late assignments without a justification lost 10%. Missed work was handled directly with the instructor.",
    ],
    materials: [
      "Listed eTextbook: Engineering Economics: Financial Decision Making for Engineers (Canadian edition); used copies allowed. The price was TBD.",
      "Lecture slides and weekly problem sets with solutions are posted on LEARN.",
    ],
    workload: [
      "As a 0.25-unit course, it runs about nine teaching weeks with two lectures in each.",
      "Tutorials are held every week or two rather than every week, and work through the weekly problem sets.",
    ],
    policies: [
      "The archived outline did not state a generative AI policy. Ask the instructor before using it.",
      "The calendar allows ECE 192 to be taken out of sequence if you need a reduced load. Talk to the SE office first.",
    ],
  },
  {
    code: "MATH 119",
    slug: "math-119",
    title: "Calculus 2 for Engineering",
    term: "1B",
    basis: "Winter 2026 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/nm4r74" },
    extraSources: [
      { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/r1mF1K47Fh" },
      { label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/math119" },
    ],
    summary:
      "Multivariable calculus, then approximation and infinite series: the sequel to MATH 117.",
    overview:
      "MATH 119 builds on MATH 117 in two halves. Before the midterm it covers calculus in several variables: partial derivatives, the chain rule, gradients, optimization, Lagrange multipliers, and double and triple integrals. After it, the course turns to approximation with Newton's method and Taylor polynomials, then infinite series and power series.",
    highlights: [
      { label: "Final exam", value: "50%" },
      { label: "Midterm", value: "30%" },
      { label: "Tutorial sets", value: "20%, best 8 of 10" },
      { label: "Materials", value: "No added cost" },
    ],
    topics: [
      "Multivariable functions, level curves and partial derivatives",
      "Linear approximation, parametric equations and the multivariate chain rule",
      "Gradient, directional derivatives and optimization",
      "Lagrange multipliers",
      "Double integrals (Cartesian and polar), change of variables and triple integrals",
      "Newton's method, interpolation and Taylor polynomials",
      "Taylor's remainder theorem and inequality",
      "Infinite series, convergence tests, power series and Taylor series",
    ],
    outcomes: [
      "Differentiate multivariable functions, including with the general chain rule.",
      "Find maxima and minima of multivariable functions, with or without constraints.",
      "Integrate multivariable functions over a variety of regions.",
      "Estimate roots with Newton's method and integrals with Taylor polynomials.",
      "Find Taylor series efficiently and use them to evaluate limits.",
      "Test infinite series for convergence.",
    ],
    gradingSchemes: [
      {
        assessments: [
          { name: "Tutorial assignments", weight: "20%", detail: "Ten graded problem sets done during tutorial; the best 8 count." },
          { name: "Midterm", weight: "30%", detail: "Held the week after Reading Week and covers the multivariable half." },
          { name: "Final exam", weight: "50%", detail: "Scheduled during the final examination period." },
        ],
      },
    ],
    gradingNotes: [
      "Tutorial sets must be handed in by the end of the tutorial, with no extensions. You may discuss them in groups, but each person writes their own solution.",
      "During tutorials you could use your notes, LEARN resources and a non-graphing calculator.",
      "There is no make-up midterm. A documented absence moves its weight to the final; an undocumented one scores zero.",
      "Missing more than two tutorial sets moves that weight to the final, but you must tell your instructor.",
    ],
    materials: [
      "No additional course costs were listed.",
      "Required and free on LEARN: the MATH 119 course notes and Guichard's open Calculus textbook.",
    ],
    workload: [
      "Three lectures a week plus a 2-hour tutorial with a graded problem set, from week 2 onward.",
      "A few extra make-up lecture slots are scheduled across the term.",
      "Prepare for each tutorial by reviewing the week's notes and trying the practice problems first.",
      "Winter 2027 schedule: the common midterm for all sections is Monday, Feb 22, 2:30–4:20 p.m.",
    ],
    policies: [
      "Generative AI was not permitted.",
    ],
  },
  {
    code: "SE 102",
    slug: "se-102",
    title: "Seminar",
    term: "1B",
    basis: "Winter 2026 outline",
    primarySource: { label: "Waterloo outline", url: "https://outline.uwaterloo.ca/viewer/view/nz86w4" },
    extraSources: [
      { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/Hyxt8FV7Kh" },
      { label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/se102" },
    ],
    summary:
      "A weekly, ungraded seminar for the whole cohort, with speakers about the SE program and the profession.",
    overview:
      "SE 102 is a zero-unit weekly seminar run by the class professor and SE program staff. Speakers and topics are chosen partly from student interests, and the schedule changes through the term. It isn't graded, but it is a required part of 1B.",
    highlights: [
      { label: "Units", value: "0.00" },
      { label: "Grading", value: "Not graded" },
      { label: "Meets", value: "Mondays" },
      { label: "Attendance", value: "Optional (2026)" },
    ],
    topics: [],
    outcomes: [
      "Understand the Software Engineering program better.",
      "Understand software engineering as a profession better.",
    ],
    gradingSchemes: [],
    gradingNotes: [],
    materials: [],
    workload: [
      "One 50-minute session each week. In Winter 2027 it is scheduled for Mondays at 2:30 p.m.",
      "If you find yourself skipping, the outline encouraged suggesting topics you would actually attend.",
      "Schedule changes and cancellations are posted on Piazza.",
    ],
    policies: [],
  },
];

export const getCourseBySlug = (slug: string) =>
  COURSES.find((course) => course.slug === slug);

export const getCoursesForTerm = (term: CourseTerm) =>
  COURSES.filter((course) => course.term === term);
