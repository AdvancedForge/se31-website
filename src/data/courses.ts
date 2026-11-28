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
  // 1B (Winter 2027). outline.uwaterloo.ca now requires a Waterloo login, so
  // these guides are built from public sources only: the 2026-27 calendar,
  // public course websites, and the published Winter 2027 class schedule.
  // Anything we could not verify is left out and called out in gapsNote.
  // ---------------------------------------------------------------------------
  {
    code: "CS 138",
    slug: "cs-138",
    title: "Introduction to Data Abstraction and Implementation",
    term: "1B",
    basis: "Winter 2026 course website and 2026–27 calendar",
    primarySource: { label: "CS 138 course website", url: "https://student.cs.uwaterloo.ca/~cs138/index.shtml" },
    extraSources: [
      { label: "CS 138 lecture outline (course website)", url: "https://student.cs.uwaterloo.ca/~cs138/outline.shtml" },
      { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/SJcuF4mKn" },
      { label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/cs138" },
    ],
    gapsNote:
      "The official outline is behind a Waterloo login. If you can see the Winter 2027 outline, help us add learning outcomes and the late/AI policies.",
    summary:
      "CS 137's sequel in C++: classes, linked structures, trees, the memory model, templates and the basics of object-oriented design.",
    overview:
      "CS 138 picks up where CS 137 left off, switching from C to C++. The focus shifts from writing correct functions to designing abstractions: building stacks, queues, lists and trees yourself, deciding what belongs in an interface versus an implementation, and managing memory deliberately. The term ends with an introduction to inheritance, templates and the Standard Template Library.",
    highlights: [
      { label: "Language", value: "C++" },
      { label: "Final exam", value: "50%" },
      { label: "Midterm", value: "Thu Feb 25" },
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
    outcomes: [],
    gradingSchemes: [
      {
        name: "Winter 2026 offering",
        assessments: [
          { name: "Assignments", weight: "25%", detail: "A0 is worth 0%; A1–A6 are weighted equally." },
          { name: "Midterm", weight: "25%" },
          { name: "Final exam", weight: "50%" },
        ],
        note: "You must score at least 37.5 out of 75 on the midterm and final combined to pass the course.",
      },
    ],
    gradingNotes: [
      "Assignments were submitted to Marmoset, which compiles, runs and tests your code automatically.",
    ],
    materials: [
      "Optional: Absolute C++ (6th ed.) by Savitch. The course site says any good introductory C++ text will do.",
      "Slides are posted on LEARN; questions go to the course Piazza.",
    ],
    workload: [
      "The Winter 2027 schedule has two 80-minute lectures (Tue/Thu) plus a 50-minute Friday tutorial each week.",
      "A handful of extra Monday lecture slots are scheduled (Jan 18, Feb 1, Mar 15).",
      "The midterm is scheduled for Thursday, Feb 25, 10:30 a.m.–12:20 p.m.",
      "Seven assignments (A0–A6) ran through the Winter 2026 term.",
    ],
    policies: [],
  },
  {
    code: "ECE 124",
    slug: "ece-124",
    title: "Digital Circuits and Systems",
    term: "1B",
    basis: "2026–27 calendar and Winter 2027 class schedule",
    primarySource: { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/B1CutEmK2" },
    extraSources: [{ label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/ece124" }],
    gapsNote:
      "The grading scheme, textbook and policies are only in the login-protected outline. If you have it, help fill them in.",
    summary:
      "How computers are built from logic: Boolean algebra, combinational and sequential circuits, hardware description languages and timing.",
    overview:
      "ECE 124 is SE's first look below the software. You start from number systems and Boolean algebra, learn to simplify and build combinational circuits, then move to sequential circuits that hold state. Designs are described in a hardware description language and tested in a biweekly lab.",
    highlights: [
      { label: "Units", value: "0.50" },
      { label: "Labs", value: "5 × 3 hours" },
      { label: "Midterm slot", value: "Fri Feb 26" },
      { label: "Grading", value: "Not public yet" },
    ],
    topics: [
      "Number systems and Boolean arithmetic",
      "Boolean algebra and simplifying Boolean functions",
      "Combinational circuits",
      "Sequential circuits: design and implementation",
      "Hardware description languages",
      "Timing analysis and implementation technologies",
    ],
    outcomes: [],
    gradingSchemes: [],
    gradingNotes: [],
    materials: [],
    workload: [
      "Three 50-minute lectures a week plus a weekly tutorial in the Winter 2027 schedule.",
      "Five 3-hour labs, roughly every other week, starting in the first or second week of term.",
      "Every lecture section has a 2-hour block on Friday, Feb 26, the week after Reading Week. That is most likely the midterm.",
    ],
    policies: [],
  },
  {
    code: "ECE 140",
    slug: "ece-140",
    title: "Linear Circuits",
    term: "1B",
    basis: "2026–27 calendar and Winter 2027 class schedule",
    primarySource: { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/H1CuKNQF2" },
    extraSources: [{ label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/ece140" }],
    gapsNote:
      "The grading scheme, textbook and lab policies are only in the login-protected outline. If you have it, help fill them in.",
    summary:
      "Analysing circuits with resistors, capacitors, inductors, sources and op-amps, plus your first formal lab reports.",
    overview:
      "ECE 140 teaches you to analyse linear circuits systematically, from Ohm's and Kirchhoff's laws through nodal and mesh analysis to op-amps, time response and sinusoidal steady state. It is also where you learn to prepare for, run and report on lab experiments.",
    highlights: [
      { label: "Units", value: "0.50" },
      { label: "Labs", value: "5 × 3 hours" },
      { label: "Midterm slot", value: "Tue Feb 23" },
      { label: "Grading", value: "Not public yet" },
    ],
    topics: [
      "Voltage, current, resistance, capacitance and inductance",
      "Independent and dependent sources; Ohm's and Kirchhoff's laws",
      "Nodal analysis, mesh analysis and circuit transformations",
      "Operational amplifier circuits",
      "Time response and sinusoidal steady-state response",
      "Preparing for, conducting and reporting laboratory experiments",
    ],
    outcomes: [],
    gradingSchemes: [],
    gradingNotes: [],
    materials: [],
    workload: [
      "Lectures several times a week plus a weekly tutorial block in the Winter 2027 schedule.",
      "Five 3-hour labs, roughly every other week, starting in the second or third week of term.",
      "Every lecture section has a 2-hour block on Tuesday, Feb 23, the week after Reading Week. That is most likely the midterm.",
    ],
    policies: [
      "The calendar allows ECE 140 to be taken out of sequence if you need a reduced load. Talk to the SE office first.",
    ],
  },
  {
    code: "ECE 192",
    slug: "ece-192",
    title: "Engineering Economics and Impact on Society",
    term: "1B",
    basis: "2026–27 calendar and Winter 2027 class schedule",
    primarySource: { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/r1G4-q4Qtn" },
    extraSources: [{ label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/ece192" }],
    gapsNote:
      "The grading scheme and policies are only in the login-protected outline. If you have it, help fill them in.",
    summary:
      "A quarter-credit course on the money side of engineering decisions and the wider impact of engineering projects.",
    overview:
      "ECE 192 covers the economics behind engineering choices, such as cash flow diagrams, present worth and rate of return, alongside real cases about the societal and environmental impact of engineering, including global energy supply and use.",
    highlights: [
      { label: "Units", value: "0.25" },
      { label: "Focus", value: "Economics + impact" },
      { label: "Tutorials", value: "About 5 dates" },
      { label: "Grading", value: "Not public yet" },
    ],
    topics: [
      "Cash flow diagrams and present worth",
      "Quantifying impact costs",
      "Rate of return analysis",
      "Real-life engineering case studies",
      "Energy supply scenarios, global energy use and the environment",
      "Environmental impacts of engineering projects",
    ],
    outcomes: [],
    gradingSchemes: [],
    gradingNotes: [],
    materials: [],
    workload: [
      "As a 0.25-unit course it meets less often: two lectures in most weeks, not every week.",
      "Tutorials are scheduled on about five dates across the term rather than weekly.",
    ],
    policies: [
      "The calendar allows ECE 192 to be taken out of sequence if you need a reduced load. Talk to the SE office first.",
    ],
  },
  {
    code: "MATH 119",
    slug: "math-119",
    title: "Calculus 2 for Engineering",
    term: "1B",
    basis: "2026–27 calendar and Winter 2027 class schedule",
    primarySource: { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/r1mF1K47Fh" },
    extraSources: [{ label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/math119" }],
    gapsNote:
      "The grading scheme and textbook are only in the login-protected outline. If you have it, help fill them in.",
    summary:
      "Approximation, infinite series and multivariable calculus: the sequel to MATH 117.",
    overview:
      "MATH 119 builds on MATH 117 in three directions: approximating functions (Taylor polynomials, Newton's method), infinite and power series, and calculus in several variables, from partial derivatives and gradients to Lagrange multipliers and line integrals.",
    highlights: [
      { label: "Units", value: "0.50" },
      { label: "Builds on", value: "MATH 117" },
      { label: "Common midterm", value: "Mon Feb 22" },
      { label: "Tutorial", value: "2 hours weekly" },
    ],
    topics: [
      "Interpolation, Taylor polynomials and the remainder",
      "Newton's method and the Landau order symbol",
      "Taylor series, geometric series and convergence tests",
      "Power series and applications",
      "Partial derivatives, linear approximation and the differential",
      "Gradient, directional derivative, optimization and Lagrange multipliers",
      "Parametric curves, tangent and normal vectors, and line integrals",
    ],
    outcomes: [],
    gradingSchemes: [],
    gradingNotes: [],
    materials: [],
    workload: [
      "Three 50-minute lectures a week plus a 2-hour weekly tutorial in the Winter 2027 schedule.",
      "A few extra lecture slots are scheduled in some sections; check your own section in Quest.",
      "The common midterm, shared by every section, is Monday, Feb 22, 2:30–4:20 p.m.",
    ],
    policies: [],
  },
  {
    code: "SE 102",
    slug: "se-102",
    title: "Seminar",
    term: "1B",
    basis: "2026–27 calendar and Winter 2027 class schedule",
    primarySource: { label: "2026–27 calendar entry", url: "https://uwaterloo.ca/academic-calendar/undergraduate-studies/catalog#/courses/Hyxt8FV7Kh" },
    extraSources: [{ label: "Winter 2027 schedule (UW Flow)", url: "https://uwflow.com/course/se102" }],
    summary:
      "The whole cohort's weekly seminar slot. It carries no units, but it is a required part of the 1B term.",
    overview:
      "SE 102 is a zero-unit seminar with a single section for the whole class. The calendar describes it only as a \"General seminar\"; what each week covers is announced during the term.",
    highlights: [
      { label: "Units", value: "0.00" },
      { label: "Meets", value: "Mondays" },
      { label: "Time", value: "2:30–3:20 p.m." },
      { label: "Sections", value: "One, whole cohort" },
    ],
    topics: [],
    outcomes: [],
    gradingSchemes: [],
    gradingNotes: [],
    materials: [],
    workload: [
      "One 50-minute meeting every Monday in the Winter 2027 schedule.",
    ],
    policies: [],
  },
];

export const getCourseBySlug = (slug: string) =>
  COURSES.find((course) => course.slug === slug);

export const getCoursesForTerm = (term: CourseTerm) =>
  COURSES.filter((course) => course.term === term);
