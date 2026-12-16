// Caspian Diagnostic Centre, SEO landing pages (Phase 3, task 3.1/3.2)
// One serverless renderer serves every /packages/* and /tests/* page plus
// /home-sample-collection-hyderabad, via rewrites in vercel.json.
// Why a function and not 35 static files: one place to edit content/template,
// CDN-cached (s-maxage) so it behaves like static for visitors and crawlers.
//
// NOTE: keep the slug lists in api/sitemap.js in sync when adding/removing pages.
// Prices are the real Crelio selling prices mirrored from the homepage TESTS array.

import { PREOP_SURGERIES } from "./preop.js";
const BASE = "https://www.caspianlabs.in";

/* Share-card size tags (WhatsApp shows the full-width card when it knows the size). Sizes measured 13 Dec 2026. */
function ogSizeTags(u) {
  const s = String(u || "");
  const d = s.includes("/storage/v1/object/public/caspianlabs/site/") ? [1600, 1067]
    : s.includes("/illus/") ? [1400, 781]
    : s.endsWith("/ogimage.png") ? [1200, 630] : null;
  return d ? `<meta property="og:image:width" content="${d[0]}">\n<meta property="og:image:height" content="${d[1]}">` : "";
}
const PHONE_DISPLAY = "+91 90593 41154";
const PHONE_TEL = "+919059341154";
const WA = "https://wa.me/919059341154";

/* Exact names from the homepage TESTS array: /?test=NAME opens that item in the booking flow (pay online). */
const BOOK_NAMES = {
  "full-body-checkup-hyderabad": "Full Body Check Up",
  "essential-health-checkup-hyderabad": "Caspian Essential Checkup",
  "comprehensive-diabetes-screening-hyderabad": "Comprehensive Diabetes Screening",
  "thyroid-profile-test-hyderabad": "Thyroid Profile (T3 T4 TSH)",
  "metabolic-wellness": "Metabolic Wellness + Body Composition",
  "womens-health-checkup-hyderabad": "Women's Health Profile",
  "senior-citizen-health-checkup-hyderabad": "Senior Citizen Health (Male)",
  "heart-health-checkup-hyderabad": "Heart Health Check (Cardiologist)",
  "premium-health-checkup-men-hyderabad": "Premium Health Check for Men 45+",
  "haj-umrah-fitness-package-hyderabad": "Haj / Umrah Fitness",
  "hba1c-test-hyderabad": "HbA1c (Glycated Haemoglobin)",
  "blood-sugar-test-hyderabad": "Blood Sugar, Fasting (FBS)",
  "cbc-test-hyderabad": "Complete Blood Count (CBC)",
  "tsh-test-hyderabad": "TSH (single)",
  "lipid-profile-test-hyderabad": "Lipid Profile (Cholesterol)",
  "liver-function-test-hyderabad": "Liver Function Test (LFT)",
  "kidney-function-test-hyderabad": "Kidney Function Mini Profile (KFT)",
  "vitamin-d-test-hyderabad": "Vitamin D (25-OH)",
  "vitamin-b12-test-hyderabad": "Vitamin B12",
  "urine-routine-test-hyderabad": "Urine Routine (CUE)",
  "crp-test-hyderabad": "CRP (C-Reactive Protein)",
  "esr-test-hyderabad": "ESR",
  "serum-creatinine-test-hyderabad": "Serum Creatinine",
  "uric-acid-test-hyderabad": "Uric Acid",
  "blood-urea-test-hyderabad": "Blood Urea",
  "ferritin-test-hyderabad": "Serum Ferritin",
  "blood-group-test-hyderabad": "Blood Group (ABO & Rh)",
  "beta-hcg-test-hyderabad": "Beta HCG (Pregnancy)",
  "psa-test-hyderabad": "PSA (Prostate)",
  "dengue-test-hyderabad": "Dengue Profile",
  "malaria-test-hyderabad": "Malaria Profile",
  "typhoid-widal-test-hyderabad": "Widal (Typhoid)",
  "electrolytes-test-hyderabad": "Electrolyte Profile (Na/K/Cl)",
  "calcium-test-hyderabad": "Serum Calcium",
  "chest-x-ray-hyderabad": "Chest X-ray (PA / AP)",
  // Added 10 Oct 2026: exact names from the full Crelio menu (/api/tests); the homepage search finds them.
  "insulin-fasting-test-hyderabad": "Insulin Fasting",
  "homa-ir-test-hyderabad": "HOMA Index (Insulin/C-Peptide Resistance)",
  "c-peptide-test-hyderabad": "C-Peptide fasting",
  "urine-acr-test-hyderabad": "Albumin/Creatinine Ratio, Urine Spot (UACR)",
  "anti-tpo-test-hyderabad": "Anti Thryroperoxidase Antibody (TPO)",
  "prolactin-test-hyderabad": "Prolactin (PRL)",
  "testosterone-test-hyderabad": "Testosterone Total",
  "fsh-test-hyderabad": "FSH (Follicle Stimulating Hormone)",
  "lh-test-hyderabad": "Luteinising Hormone (LH)",
  "amh-test-hyderabad": "Anti Mullerian Hormone",
  "hbsag-test-hyderabad": "Hepatitis B Surface Antigen (HBsAg)",
  "hiv-test-hyderabad": "HIV-1&2 Antibody",
  "ra-factor-test-hyderabad": "Rheumatoid Factor-RA Test",
  "anti-ccp-test-hyderabad": "Anti CCP Cyclic Citrullinated Peptide Antibody , CLIA",
  "ana-test-hyderabad": "Anti Nuclear Antibody, CLIA",
  "stool-routine-test-hyderabad": "Stool Examination Routine",
  "pt-inr-test-hyderabad": "Prothrombin Time (PT)",
  "d-dimer-test-hyderabad": "D-Dimer",
  "troponin-test-hyderabad": "Troponin - I",
  "g6pd-test-hyderabad": "G6PD Quantitative",
  "thalassemia-hba2-test-hyderabad": "HbA2 Hemoglobinopathy"
};
function bookHref(slug) { const n = BOOK_NAMES[slug]; return n ? "/?test=" + encodeURIComponent(n) + "#all-tests" : "/#all-tests"; }

/* ------------------------------------------------------------------ */
/* Package data                                                        */
/* ------------------------------------------------------------------ */

const PACKAGES = [
  {
    slug: "full-body-checkup-hyderabad",
    name: "Full Body Check Up",
    price: 1795,
    tagline: "60+ parameters",
    desc: "Full body checkup in Hyderabad at ₹1,795: 60+ parameters covering CBC, HbA1c, lipid, liver, kidney, thyroid, vitamins D & B12 and urine analysis. Free home sample collection above ₹500.",
    about: [
      "The Full Body Check Up is a preventive package, a single visit (or a single home-collection appointment) that screens every major organ system: blood counts, three-month sugar control, cholesterol, liver, kidneys, thyroid, iron stores, key vitamins and a complete urine analysis.",
      "It is designed as an annual health audit for adults of any age, especially useful if you have a family history of diabetes, heart disease or thyroid problems, or simply haven't been tested in over a year."
    ],
    includes: ["Complete Blood Count (CBC)", "ESR", "HbA1c (3-month sugar)", "Lipid Profile", "Liver Function Test (LFT)", "Kidney Function Test (KFT)", "Iron Studies (TIBC)", "Thyroid Profile I", "Vitamin D (25-OH)", "Vitamin B12", "Serum Calcium", "Complete Urine Analysis (CUE)"],
    fasting: "yes",
    idealFor: ["Adults due for an annual health check", "Family history of diabetes, heart or thyroid disease", "Anyone with fatigue, weight change or low energy"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Full Body Check Up (₹1,795).",
    related: ["t:hba1c-test-hyderabad", "t:lipid-profile-test-hyderabad", "p:metabolic-wellness", "p:essential-health-checkup-hyderabad", "t:liver-function-test-hyderabad", "t:blood-sugar-test-hyderabad", "t:calcium-test-hyderabad"]
  },
  {
    slug: "essential-health-checkup-hyderabad",
    name: "Caspian Essential Checkup",
    price: 899,
    tagline: "Quick essential screening",
    desc: "Essential health checkup in Hyderabad at ₹899: CBC, blood sugar, lipid profile, liver function, TSH and complete urine analysis. Free home collection above ₹500 at Caspian Diagnostic Centre.",
    about: [
      "The Caspian Essential Checkup covers the six investigations doctors ask for most often, blood counts, sugar, cholesterol, liver enzymes, thyroid (TSH) and urine, at a budget-friendly price.",
      "It is a sensible first checkup if you have never been tested before, or a quick interim screen between fuller annual checkups."
    ],
    includes: ["Complete Blood Count (CBC)", "Blood Sugar (Random)", "Lipid Profile", "Liver Function Test (LFT)", "TSH", "Complete Urine Analysis (CUE)"],
    fasting: "confirm",
    idealFor: ["First-time health screening", "Young adults on a budget", "Quick pre-consultation workup"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Caspian Essential Checkup (₹899).",
    related: ["p:full-body-checkup-hyderabad", "t:cbc-test-hyderabad", "t:tsh-test-hyderabad", "t:liver-function-test-hyderabad", "t:blood-sugar-test-hyderabad", "t:esr-test-hyderabad"]
  },
  {
    slug: "comprehensive-diabetes-screening-hyderabad",
    name: "Comprehensive Diabetes Screening",
    price: 899,
    tagline: "Know your sugar control",
    desc: "Diabetes screening package in Hyderabad at ₹899: HbA1c, lipid profile, serum creatinine and urine albumin/creatinine ratio (UACR). Designed by a diabetologist. Free home collection above ₹500.",
    about: [
      "This screening panel checks the four numbers that matter most in diabetes care: HbA1c (your three-month average sugar), cholesterol, kidney function (creatinine) and early kidney damage (urine albumin/creatinine ratio, UACR).",
      "Caspian is led by a diabetologist, and this panel mirrors what we monitor in clinic: not just sugar control, but the heart and kidney complications diabetes can silently cause."
    ],
    includes: ["HbA1c (Glycated Haemoglobin)", "Lipid Profile", "Serum Creatinine", "Urine Albumin/Creatinine Ratio (UACR)"],
    fasting: "no",
    idealFor: ["People living with diabetes, recommended every 3–6 months", "Prediabetes or family history of diabetes", "Annual complication screening"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Comprehensive Diabetes Screening (₹899).",
    related: ["t:hba1c-test-hyderabad", "t:blood-sugar-test-hyderabad", "t:serum-creatinine-test-hyderabad", "t:lipid-profile-test-hyderabad", "t:urine-acr-test-hyderabad", "t:homa-ir-test-hyderabad"]
  },
  {
    slug: "thyroid-profile-test-hyderabad",
    name: "Thyroid Profile (T3, T4, TSH)",
    price: 470,
    tagline: "Complete thyroid check",
    desc: "Thyroid profile test in Hyderabad at ₹470: T3, T4 and TSH from a single blood sample. Same-day reports on WhatsApp. Free home sample collection above ₹500.",
    about: [
      "The thyroid profile measures the three key thyroid numbers, T3, T4 and TSH, from a single blood sample, giving a complete picture of whether your thyroid is underactive (hypothyroid), overactive (hyperthyroid) or normal.",
      "Thyroid problems are extremely common, especially in women, and cause tiredness, weight change, hair fall, irregular periods and mood changes that are easy to miss."
    ],
    includes: ["T3, Total Tri-iodothyronine", "T4, Total Thyroxine", "TSH, Thyroid Stimulating Hormone"],
    fasting: "no",
    idealFor: ["Tiredness, weight gain or hair fall", "Irregular periods or fertility concerns", "Monitoring thyroid medication (as advised)"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Thyroid Profile (₹470).",
    related: ["t:tsh-test-hyderabad", "p:full-body-checkup-hyderabad", "t:cbc-test-hyderabad", "t:anti-tpo-test-hyderabad"]
  },
  {
    slug: "metabolic-wellness",
    name: "Metabolic Wellness + Body Composition",
    price: 1795,
    tagline: "Full body checkup + body composition",
    desc: "Metabolic wellness package in Hyderabad at ₹1,795: every Full Body Check Up test plus body composition analysis (BCA) mapping fat, muscle and metabolism. At Caspian Diagnostic Centre, Vijay Nagar.",
    about: [
      "This package combines our complete Full Body Check Up (60+ blood and urine parameters) with an body composition analysis (BCA), a quick, non-invasive scan that maps your body fat, muscle mass, and metabolic profile.",
      "Blood tests tell you what is happening inside; the body composition scan tells you what your weight is actually made of. Together they are ideal for weight-loss programmes, fitness goals and metabolic health tracking, an approach designed by our bariatric physician."
    ],
    includes: ["Everything in the Full Body Check Up", "body composition analysis (BCA)", "Fat, muscle & metabolic mapping"],
    fasting: "yes",
    idealFor: ["Weight-loss or fitness programmes", "Tracking metabolic health over time", "Anyone curious what their weight is made of"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Metabolic Wellness Checkup (₹1,795).",
    related: ["p:full-body-checkup-hyderabad", "t:hba1c-test-hyderabad", "p:comprehensive-diabetes-screening-hyderabad", "t:liver-function-test-hyderabad", "t:blood-sugar-test-hyderabad", "t:homa-ir-test-hyderabad", "t:insulin-fasting-test-hyderabad"]
  },
  {
    slug: "womens-health-checkup-hyderabad",
    name: "Women's Health Profile",
    price: 3000,
    tagline: "Tailored for women",
    desc: "Women's health checkup in Hyderabad at ₹3,000: iron studies, vitamins D & B12, folic acid, calcium, CA-125, kidney & lipid profile, sugar and urine analysis. Free home collection above ₹500.",
    about: [
      "The Women's Health Profile screens the conditions that most commonly affect women, iron-deficiency anaemia, vitamin D and B12 deficiency, bone health markers, cholesterol and kidney function, plus CA-125, a marker used in ovarian health assessment.",
      "Anaemia and vitamin deficiencies are widespread among Indian women and often go unnoticed for years behind everyday tiredness. A yearly panel like this catches them early, when they are easiest to correct."
    ],
    includes: ["Lipid Profile", "Kidney Function Test (KFT)", "Iron Studies (Iron, TIBC, Transferrin)", "Folic Acid", "Vitamin D (25-OH)", "Vitamin B12", "Serum Calcium", "Fasting Blood Sugar", "CA-125", "Complete Urine Analysis (CUE)"],
    fasting: "yes",
    idealFor: ["Tiredness, hair fall or heavy periods", "Annual screening for women 30+", "Bone and vitamin health after pregnancy or menopause"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Women's Health package (₹3,000).",
    related: ["t:ferritin-test-hyderabad", "t:vitamin-d-test-hyderabad", "t:vitamin-b12-test-hyderabad", "p:thyroid-profile-test-hyderabad", "t:beta-hcg-test-hyderabad", "t:calcium-test-hyderabad", "t:amh-test-hyderabad", "t:prolactin-test-hyderabad", "t:fsh-test-hyderabad"]
  },
  {
    slug: "senior-citizen-health-checkup-hyderabad",
    name: "Senior Citizen Health Check",
    price: 3500,
    tagline: "Complete elder-care check (Male / Female)",
    desc: "Senior citizen health checkup in Hyderabad at ₹3,500: sugar & HbA1c, lipid & kidney profile, iron studies, vitamins D & B12, calcium, PSA (men) and urine tests. Home collection available.",
    about: [
      "A comprehensive annual panel designed for adults 60 and above, covering the areas that matter most with age: sugar control (HbA1c and fasting sugar), heart risk (lipids), kidney function, anaemia (iron studies and folic acid), bone health (vitamin D, calcium) and, for men, prostate screening (PSA).",
      "Separate male and female versions are available at the same price. Home sample collection makes it easy for elders who prefer not to travel, our phlebotomist visits at a time that suits the family."
    ],
    includes: ["HbA1c & Fasting Sugar", "Lipid Profile", "Kidney Function Test (KFT)", "Iron Studies & Folic Acid", "Vitamin D & Vitamin B12", "Serum Calcium", "PSA (men) / relevant markers", "Urine ACR & Complete Urine Analysis"],
    fasting: "yes",
    idealFor: ["Adults 60+ due for an annual check", "Elders on long-term medication", "Families arranging home-collection checkups for parents"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Senior Citizen Health Check (₹3,500). Please note male/female version needed.",
    related: ["p:full-body-checkup-hyderabad", "t:psa-test-hyderabad", "t:vitamin-d-test-hyderabad", "p:heart-health-checkup-hyderabad", "t:ecg-test-hyderabad", "t:electrolytes-test-hyderabad", "t:calcium-test-hyderabad"]
  },
  {
    slug: "heart-health-checkup-hyderabad",
    name: "Heart Health Check",
    price: 999,
    tagline: "Cardiologist-led · ECG + 2D Echo + consult",
    desc: "Heart health checkup in Hyderabad at ₹999: ECG, blood sugar (GRBS), 2D Echo and a consultation with cardiologist Dr Sayyed Muzammil at Caspian, Vijay Nagar Colony.",
    about: [
      "The Heart Health Check bundles the two core cardiac investigations, an ECG and a 2D Echocardiogram, with a blood-sugar check and a face-to-face consultation with our cardiologist, Dr Sayyed Muzammil, who reviews your results the same visit.",
      "At ₹999 including the specialist consult, it is one of the most accessible cardiac screening packages in Hyderabad, recommended if you have high BP, diabetes, chest discomfort, breathlessness, or a family history of heart disease."
    ],
    includes: ["ECG (Electrocardiogram)", "GRBS (blood sugar)", "2D Echocardiogram", "Consultation with Dr Sayyed Muzammil AK, Physician & Clinical Cardiologist (Non-Invasive)"],
    fasting: "no",
    idealFor: ["High blood pressure or diabetes", "Chest discomfort, palpitations or breathlessness", "Family history of heart disease", "Fitness clearance before starting exercise"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Heart Health Check (₹999).",
    ekaLink: "https://www.eka.care/doctor/dr-sayyed-muzammil-physician-cardiologist",
    photo: "echo",
    homeCollection: false,
    related: ["t:lipid-profile-test-hyderabad", "t:hba1c-test-hyderabad", "p:senior-citizen-health-checkup-hyderabad", "t:ecg-test-hyderabad", "t:2d-echo-test-hyderabad", "t:troponin-test-hyderabad"]
  },
  {
    slug: "premium-health-checkup-men-hyderabad",
    name: "Premium Health Check for Men 45+",
    price: 4399,
    tagline: "Our most thorough package",
    desc: "Premium men's health checkup in Hyderabad at ₹4,399: advanced lipids (ApoA1/ApoB, Lp(a)), HsCRP cardiac risk, PSA, HbA1c, liver, kidney, vitamins, cortisol and more. For men 45 and above.",
    about: [
      "Our most thorough screening package, built for men 45 and above. Beyond the standard full-body panel, it adds advanced cardiac-risk markers, Apolipoprotein A1 and B, Lipoprotein(a) and high-sensitivity CRP, plus prostate screening (PSA), cortisol, amylase and rheumatoid factor.",
      "These advanced lipid markers can reveal inherited heart risk that a routine cholesterol test misses, particularly relevant for South Asian men, who face higher cardiac risk at younger ages."
    ],
    includes: ["CBC, ESR & HbA1c", "Full Lipid Profile + ApoA1/ApoB + Lp(a)", "HsCRP (cardiac risk)", "Liver & Kidney Function", "PSA (prostate)", "Vitamin D & B12", "Cortisol & Amylase", "Rheumatoid Factor", "Complete Urine Analysis"],
    fasting: "yes",
    idealFor: ["Men 45+ due for a thorough annual check", "Strong family history of early heart disease", "Executives wanting a single comprehensive screen"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Premium Health Check for Men 45+ (₹4,399).",
    related: ["p:heart-health-checkup-hyderabad", "t:psa-test-hyderabad", "p:full-body-checkup-hyderabad", "t:ecg-test-hyderabad", "t:liver-function-test-hyderabad", "t:testosterone-test-hyderabad"]
  },
  {
    slug: "haj-umrah-fitness-package-hyderabad",
    name: "Haj / Umrah Fitness Package",
    price: 500,
    tagline: "Pilgrim medical fitness package",
    desc: "Haj and Umrah medical fitness package in Hyderabad at ₹500: CBC, blood sugar, kidney function, ECG, chest X-ray and blood grouping for pilgrims at Caspian Diagnostic Centre.",
    about: [
      "A compact fitness panel for pilgrims preparing for Haj or Umrah, covering the essential checks: blood counts, sugar, kidney function, an ECG, a chest X-ray and blood grouping (ABO & Rh).",
      "The full package is completed in a single visit to our centre in Vijay Nagar Colony, with reports delivered on WhatsApp, handy for travel documentation and peace of mind before the journey."
    ],
    includes: ["Complete Blood Count (CBC)", "Blood Sugar (Random)", "Kidney Function Test", "ECG", "Chest X-ray", "Blood Group (ABO & Rh)"],
    fasting: "no",
    idealFor: ["Pilgrims preparing for Haj or Umrah", "Group bookings for travelling families", "Pre-travel fitness certification workup"],
    waText: "Hi Caspian Diagnostic Centre, I'd like to book the Haj/Umrah Fitness package (₹500).",
    homeCollection: false,
    related: ["t:chest-x-ray-hyderabad", "t:blood-group-test-hyderabad", "t:cbc-test-hyderabad"]
  }
];

/* ------------------------------------------------------------------ */
/* Test data                                                           */
/* ------------------------------------------------------------------ */

const TESTS = [
  {
    slug: "hba1c-test-hyderabad", name: "HbA1c Test (Glycated Haemoglobin)", short: "HbA1c", price: 600, sample: "Blood", fasting: "no",
    desc: "HbA1c test in Hyderabad at ₹600: measures your average blood sugar over the past 3 months. No fasting needed. Same-day report on WhatsApp from Caspian Diagnostic Centre.",
    about: [
      "HbA1c (glycated haemoglobin) shows your average blood sugar over the past two to three months, a far more reliable picture of sugar control than a single day's reading.",
      "It is the test doctors use both to diagnose diabetes and prediabetes and to track how well treatment is working. As a diabetologist-led lab, HbA1c is one of our most-run tests."
    ],
    whoShould: ["People with diabetes, usually every 3 months", "Anyone with prediabetes or a family history of diabetes", "Symptoms like excessive thirst, frequent urination or unexplained weight loss"],
    related: ["p:comprehensive-diabetes-screening-hyderabad", "t:blood-sugar-test-hyderabad", "t:lipid-profile-test-hyderabad", "t:insulin-fasting-test-hyderabad", "t:c-peptide-test-hyderabad", "t:urine-acr-test-hyderabad"]
  },
  {
    slug: "blood-sugar-test-hyderabad", name: "Blood Sugar Test (Fasting / PP / Random)", short: "Blood Sugar", price: 80, sample: "Blood", fasting: "depends",
    desc: "Blood sugar test in Hyderabad at ₹80: fasting (FBS), post-prandial (PPBS) or random (RBS) glucose. Quick same-day reports at Caspian Diagnostic Centre or with home collection.",
    about: [
      "Blood glucose can be measured three ways: fasting (FBS, after 8–12 hours without food), post-prandial (PPBS, 2 hours after a meal) and random (RBS, any time). Each costs ₹80.",
      "Fasting and post-prandial sugars together show how your body handles food, and are commonly ordered as a pair. For a three-month average, see the HbA1c test."
    ],
    whoShould: ["Routine diabetes screening and monitoring", "Symptoms of high or low sugar", "As part of pre-operative or annual checkups"],
    faqExtra: [["What is the difference between FBS, PPBS and RBS?", "FBS is taken after an overnight fast, PPBS exactly 2 hours after a meal, and RBS at any time of day. Your doctor may ask for one or a combination, our team can guide you when you book."]],
    related: ["t:hba1c-test-hyderabad", "p:comprehensive-diabetes-screening-hyderabad", "t:urine-routine-test-hyderabad", "p:full-body-checkup-hyderabad"]
  },
  {
    slug: "cbc-test-hyderabad", seoName: "CBC Test", name: "Complete Blood Count (CBC)", short: "CBC", price: 350, sample: "Blood", fasting: "no",
    desc: "CBC test in Hyderabad at ₹350: complete blood count covering haemoglobin, RBC, WBC and platelets. Same-day report on WhatsApp. Free home collection above ₹500.",
    about: [
      "The Complete Blood Count is the most commonly ordered blood test in medicine. It counts your red cells, white cells and platelets, and measures haemoglobin, screening for anaemia, infection, and many other conditions in one go.",
      "It is the starting point for investigating fever, fatigue, weakness, unusual bruising, or as part of any routine checkup."
    ],
    whoShould: ["Fever or suspected infection", "Tiredness, weakness or pale skin (anaemia)", "Routine annual screening"],
    related: ["t:esr-test-hyderabad", "t:crp-test-hyderabad", "p:full-body-checkup-hyderabad", "t:thalassemia-hba2-test-hyderabad", "t:g6pd-test-hyderabad", "t:stool-routine-test-hyderabad"]
  },
  {
    slug: "tsh-test-hyderabad", name: "TSH Test (Thyroid Stimulating Hormone)", short: "TSH", price: 350, sample: "Blood", fasting: "no",
    desc: "TSH test in Hyderabad at ₹350: the standard first screening test for thyroid function. Same-day report on WhatsApp from Caspian Diagnostic Centre, Vijay Nagar.",
    about: [
      "TSH is the single most sensitive screening test for thyroid problems. A high TSH usually points to an underactive thyroid (hypothyroidism); a low TSH to an overactive one (hyperthyroidism).",
      "If your TSH is abnormal, your doctor may follow up with the full thyroid profile (T3, T4 and TSH), available here at ₹470."
    ],
    whoShould: ["Tiredness, weight change or hair fall", "Monitoring thyroid medication doses", "Fertility or menstrual irregularity workup"],
    related: ["p:thyroid-profile-test-hyderabad", "t:cbc-test-hyderabad", "t:anti-tpo-test-hyderabad", "t:prolactin-test-hyderabad"]
  },
  {
    slug: "lipid-profile-test-hyderabad", name: "Lipid Profile (Cholesterol Test)", short: "Lipid Profile", price: 650, sample: "Blood", fasting: "yes",
    desc: "Lipid profile test in Hyderabad at ₹650: total cholesterol, HDL, LDL and triglycerides. Fasting sample, same-day report. Free home collection above ₹500.",
    about: [
      "The lipid profile measures the fats in your blood: total cholesterol, HDL (protective cholesterol), LDL (the artery-clogging kind) and triglycerides, together the standard assessment of heart-disease risk.",
      "High cholesterol has no symptoms; the only way to know is to test. Indian guidelines suggest adults check their lipids regularly from their 20s onwards, more often with diabetes, high BP or family history."
    ],
    whoShould: ["Adults screening heart-disease risk", "People with diabetes or high blood pressure", "Monitoring statin (cholesterol medicine) treatment"],
    related: ["p:heart-health-checkup-hyderabad", "t:hba1c-test-hyderabad", "p:full-body-checkup-hyderabad", "t:ecg-test-hyderabad", "t:liver-function-test-hyderabad"]
  },
  {
    slug: "liver-function-test-hyderabad", name: "Liver Function Test (LFT)", short: "LFT", price: 650, sample: "Blood", fasting: "confirm",
    desc: "Liver function test (LFT) in Hyderabad at ₹650: bilirubin, SGPT, SGOT, ALP, protein and albumin. Same-day report on WhatsApp. Free home collection above ₹500.",
    about: [
      "The LFT panel measures bilirubin, liver enzymes (SGPT/ALT, SGOT/AST, ALP), total protein and albumin, together showing how well your liver is working and whether it is inflamed or damaged.",
      "It is ordered for jaundice, suspected fatty liver, alcohol-related concerns, medication monitoring, and as part of routine checkups, fatty liver is increasingly common alongside diabetes and obesity."
    ],
    whoShould: ["Yellowing of eyes/skin, dark urine or abdominal pain", "Fatty liver follow-up or alcohol-related screening", "People on long-term medication that affects the liver"],
    related: ["t:kidney-function-test-hyderabad", "p:full-body-checkup-hyderabad", "t:cbc-test-hyderabad", "t:lipid-profile-test-hyderabad", "p:metabolic-wellness", "t:hbsag-test-hyderabad", "t:pt-inr-test-hyderabad"]
  },
  {
    slug: "kidney-function-test-hyderabad", seoName: "KFT Test", name: "Kidney Function Test (KFT)", short: "KFT", price: 400, sample: "Blood", fasting: "confirm",
    desc: "Kidney function test (KFT) in Hyderabad at ₹400: urea, creatinine and electrolytes (sodium, potassium, chloride). Same-day report. Free home collection above ₹500.",
    about: [
      "The KFT panel measures urea, creatinine and key electrolytes (sodium, potassium, chloride), the standard screen of how well your kidneys are filtering waste and balancing salts.",
      "Diabetes and high blood pressure are the two biggest causes of kidney damage in India, and early damage is silent, which is why regular KFT screening matters for anyone with either condition."
    ],
    whoShould: ["People with diabetes or high blood pressure", "Swelling of feet, reduced urine output or frothy urine", "Before starting certain medications, as advised"],
    related: ["t:serum-creatinine-test-hyderabad", "t:electrolytes-test-hyderabad", "t:urine-routine-test-hyderabad", "t:calcium-test-hyderabad", "t:blood-sugar-test-hyderabad", "t:urine-acr-test-hyderabad"]
  },
  {
    slug: "vitamin-d-test-hyderabad", name: "Vitamin D Test (25-OH)", short: "Vitamin D", price: 1350, sample: "Blood", fasting: "no",
    desc: "Vitamin D (25-hydroxy) test in Hyderabad at ₹1,350: checks vitamin D deficiency, a leading cause of bone pain and fatigue. No fasting needed. Report on WhatsApp.",
    about: [
      "The 25-hydroxy vitamin D test is the standard way to measure your body's vitamin D stores. Deficiency is remarkably common in India despite abundant sunshine, indoor lifestyles and limited sun exposure are the usual culprits.",
      "Low vitamin D contributes to bone and back pain, muscle aches, fatigue and weakened bones (osteoporosis). Testing before supplementing helps your doctor pick the right dose."
    ],
    whoShould: ["Bone pain, back pain or muscle aches", "Fatigue or low mood", "Post-menopausal women and elders (bone health)"],
    related: ["t:calcium-test-hyderabad", "t:vitamin-b12-test-hyderabad", "p:womens-health-checkup-hyderabad"]
  },
  {
    slug: "vitamin-b12-test-hyderabad", name: "Vitamin B12 Test", short: "Vitamin B12", price: 800, sample: "Blood", fasting: "no",
    desc: "Vitamin B12 test in Hyderabad at ₹800: checks B12 deficiency, a common cause of fatigue, tingling and anaemia, especially in vegetarians. Report on WhatsApp same day.",
    about: [
      "Vitamin B12 is essential for nerves and blood formation. Deficiency is especially common in vegetarians (B12 comes mainly from animal foods) and in people on long-term acidity or diabetes medication.",
      "Symptoms build slowly: tiredness, tingling or numbness in hands and feet, memory issues and anaemia. A simple blood test confirms it, and treatment is straightforward."
    ],
    whoShould: ["Vegetarians and vegans", "Tingling/numbness in hands or feet", "Long-term users of acidity (PPI) or metformin medicines"],
    related: ["t:vitamin-d-test-hyderabad", "t:cbc-test-hyderabad", "t:ferritin-test-hyderabad"]
  },
  {
    slug: "urine-routine-test-hyderabad", seoName: "CUE Urine Test", name: "Complete Urine Analysis (CUE)", short: "Urine Routine", price: 200, sample: "Urine", fasting: "no",
    desc: "Complete urine examination (CUE) in Hyderabad at ₹200: screens for urine infection, kidney problems and diabetes-related changes. Same-day report.",
    about: [
      "The complete urine examination checks your urine physically, chemically and under the microscope, screening for urinary infection, kidney disease, sugar in urine and more.",
      "It is quick, non-invasive and informative: burning urination, frequent urination, foul-smelling or cloudy urine, and routine diabetes checks are all common reasons to test."
    ],
    whoShould: ["Burning or frequent urination (suspected UTI)", "Routine diabetes and kidney screening", "Pregnancy-related routine checks"],
    related: ["t:kidney-function-test-hyderabad", "t:blood-sugar-test-hyderabad", "t:urine-acr-test-hyderabad", "t:stool-routine-test-hyderabad"]
  },
  {
    slug: "crp-test-hyderabad", name: "CRP Test (C-Reactive Protein)", short: "CRP", price: 550, sample: "Blood", fasting: "no",
    desc: "CRP test in Hyderabad at ₹550: measures inflammation in the body, used in fever workups and infection monitoring. Same-day report on WhatsApp.",
    about: [
      "C-reactive protein rises quickly when there is inflammation or infection anywhere in the body, making it a useful marker for diagnosing infections and tracking whether treatment is working.",
      "It is commonly ordered alongside CBC and ESR in fever panels, joint pain workups, and post-infection monitoring."
    ],
    whoShould: ["Fever or suspected infection", "Monitoring response to antibiotics", "Joint pain and inflammation workups"],
    related: ["t:esr-test-hyderabad", "t:cbc-test-hyderabad", "t:typhoid-widal-test-hyderabad", "t:uric-acid-test-hyderabad", "t:ra-factor-test-hyderabad", "t:ana-test-hyderabad"]
  },
  {
    slug: "esr-test-hyderabad", name: "ESR Test", short: "ESR", price: 170, sample: "Blood", fasting: "no",
    desc: "ESR test in Hyderabad at ₹170: erythrocyte sedimentation rate, a simple marker of inflammation used in fever, arthritis and TB workups. Same-day report.",
    about: [
      "The erythrocyte sedimentation rate is a time-tested marker of inflammation. A raised ESR signals that something inflammatory is going on, infection, arthritis, TB or other chronic conditions, and prompts further targeted testing.",
      "It is almost always interpreted together with CBC and CRP rather than alone."
    ],
    whoShould: ["Prolonged or unexplained fever", "Joint pains and suspected arthritis", "TB and chronic infection workups"],
    related: ["t:crp-test-hyderabad", "t:cbc-test-hyderabad", "t:uric-acid-test-hyderabad", "t:typhoid-widal-test-hyderabad", "t:ra-factor-test-hyderabad", "t:ana-test-hyderabad"]
  },
  {
    slug: "serum-creatinine-test-hyderabad", name: "Serum Creatinine Test", short: "Creatinine", price: 250, sample: "Blood", fasting: "no",
    desc: "Serum creatinine test in Hyderabad at ₹250: the key blood marker of kidney function. Same-day report on WhatsApp. Free home collection above ₹500.",
    about: [
      "Creatinine is a waste product your kidneys filter out; when kidney function drops, blood creatinine rises. It is the single most-used marker of kidney health and the basis for calculating eGFR (your kidney filtration rate).",
      "People with diabetes or high BP should check creatinine at least yearly, kidney damage caught early can often be slowed significantly."
    ],
    whoShould: ["Diabetes or high blood pressure (yearly screening)", "Before scans with contrast dye, as advised", "Monitoring known kidney disease"],
    related: ["t:kidney-function-test-hyderabad", "t:blood-urea-test-hyderabad", "t:urine-routine-test-hyderabad", "t:electrolytes-test-hyderabad", "t:urine-acr-test-hyderabad"]
  },
  {
    slug: "uric-acid-test-hyderabad", name: "Uric Acid Test", short: "Uric Acid", price: 160, sample: "Blood", fasting: "confirm",
    desc: "Uric acid test in Hyderabad at ₹160: checks for gout and high uric acid. Same-day report at Caspian Diagnostic Centre, Vijay Nagar, or with home collection.",
    about: [
      "Uric acid builds up when the body makes too much or excretes too little, and high levels can crystallise in joints, causing gout: sudden, severe pain classically in the big toe.",
      "High uric acid is also linked with kidney stones and often travels with diabetes and obesity, so it is worth checking as part of metabolic screening."
    ],
    whoShould: ["Sudden severe joint pain (classically the big toe)", "History of kidney stones", "Monitoring gout treatment"],
    related: ["t:kidney-function-test-hyderabad", "t:serum-creatinine-test-hyderabad", "t:crp-test-hyderabad", "t:esr-test-hyderabad", "t:ra-factor-test-hyderabad"]
  },
  {
    slug: "blood-urea-test-hyderabad", name: "Blood Urea Test", short: "Blood Urea", price: 110, sample: "Blood", fasting: "no",
    desc: "Blood urea test in Hyderabad at ₹110: a kidney function marker usually tested along with creatinine. Same-day report on WhatsApp.",
    about: [
      "Urea is a protein-breakdown waste product cleared by the kidneys. Raised urea, read together with creatinine, helps assess kidney function and hydration status.",
      "It is part of every kidney panel and most pre-operative and hospital admission workups."
    ],
    whoShould: ["Kidney function screening with creatinine", "Swelling, reduced urine output or dehydration", "Pre-operative workups"],
    related: ["t:serum-creatinine-test-hyderabad", "t:kidney-function-test-hyderabad", "t:electrolytes-test-hyderabad", "t:liver-function-test-hyderabad"]
  },
  {
    slug: "ferritin-test-hyderabad", name: "Serum Ferritin Test", short: "Ferritin", price: 400, sample: "Blood", fasting: "no",
    desc: "Ferritin test in Hyderabad at ₹400: measures your body's iron stores, the key test for diagnosing iron-deficiency anaemia. Same-day report on WhatsApp.",
    about: [
      "Ferritin reflects your body's iron stores, low ferritin is the earliest and most specific sign of iron deficiency, often falling well before haemoglobin does.",
      "Iron deficiency is the most common nutritional deficiency in India, particularly in women, and shows up as tiredness, hair fall, breathlessness on climbing stairs and pale skin."
    ],
    whoShould: ["Women with heavy periods or hair fall", "Low haemoglobin on a CBC", "Unexplained fatigue"],
    related: ["t:cbc-test-hyderabad", "p:womens-health-checkup-hyderabad", "t:vitamin-b12-test-hyderabad", "t:thalassemia-hba2-test-hyderabad"]
  },
  {
    slug: "blood-group-test-hyderabad", seoName: "Blood Group Test", name: "Blood Group Test (ABO & Rh)", short: "Blood Group", price: 160, sample: "Blood", fasting: "no",
    desc: "Blood group test in Hyderabad at ₹160: ABO and Rh typing with same-day certificate-ready report. Walk in any time, we're open 24/7.",
    about: [
      "ABO and Rh typing determines your blood group, needed for pregnancy records, surgery, blood donation, visa/travel documentation, and simply for everyone to know.",
      "It is a quick test with a same-day report you can keep on record."
    ],
    whoShould: ["Pregnancy registration and antenatal records", "Pre-operative and admission requirements", "Travel, visa or ID documentation"],
    related: ["t:cbc-test-hyderabad", "p:haj-umrah-fitness-package-hyderabad", "t:beta-hcg-test-hyderabad", "t:thalassemia-hba2-test-hyderabad"]
  },
  {
    slug: "beta-hcg-test-hyderabad", name: "Beta HCG Test (Pregnancy)", short: "Beta HCG", price: 950, sample: "Blood", fasting: "no",
    desc: "Beta HCG blood test in Hyderabad at ₹950: the most sensitive pregnancy test, quantifying the pregnancy hormone. Confidential same-day report on WhatsApp.",
    about: [
      "The beta HCG blood test measures the exact level of the pregnancy hormone, far more sensitive than urine kits, detecting pregnancy earlier and tracking how levels rise in early pregnancy.",
      "Doctors also use serial beta HCG values to monitor early-pregnancy health. Reports are handled confidentially and delivered directly to you."
    ],
    whoShould: ["Early pregnancy confirmation", "Serial monitoring advised by your gynaecologist", "Before certain medical procedures"],
    related: ["p:womens-health-checkup-hyderabad", "t:cbc-test-hyderabad", "t:blood-group-test-hyderabad", "t:blood-sugar-test-hyderabad", "t:hbsag-test-hyderabad", "t:thalassemia-hba2-test-hyderabad"]
  },
  {
    slug: "psa-test-hyderabad", name: "PSA Test (Prostate)", short: "PSA", price: 1200, sample: "Blood", fasting: "no",
    desc: "PSA test in Hyderabad at ₹1,200: prostate-specific antigen screening for men, usually from age 50 (earlier with family history). Same-day report on WhatsApp.",
    about: [
      "Prostate-specific antigen is a blood marker used to screen for prostate enlargement and prostate cancer in men, typically from age 50, or earlier with a family history.",
      "A raised PSA does not by itself mean cancer, infections and benign enlargement also raise it, but it tells your doctor whether further evaluation is needed."
    ],
    whoShould: ["Men 50+ for routine screening", "Urinary difficulty, weak stream, frequent night urination", "Family history of prostate cancer (screen earlier)"],
    related: ["p:premium-health-checkup-men-hyderabad", "p:senior-citizen-health-checkup-hyderabad", "t:urine-routine-test-hyderabad", "t:testosterone-test-hyderabad"]
  },
  {
    slug: "dengue-test-hyderabad", seoName: "Dengue Test", name: "Dengue Test (NS1, IgG & IgM)", short: "Dengue Profile", price: 2000, sample: "Blood", fasting: "no",
    desc: "Dengue test in Hyderabad at ₹2,000: NS1 antigen with IgG & IgM antibodies to detect dengue at any stage of fever. Urgent same-day reports; open 24/7.",
    about: [
      "Our dengue profile combines the NS1 antigen (positive in the first days of fever) with IgM and IgG antibodies (which rise later), so dengue can be detected whatever day of illness you test on.",
      "During monsoon season, early confirmation matters: it tells your doctor to monitor platelets and hydration closely. We are open 24/7 for urgent fever testing."
    ],
    whoShould: ["High fever with body ache, headache or rash", "Fever during monsoon/dengue season", "Platelet monitoring alongside CBC"],
    faqExtra: [["Which dengue test is right for my fever day?", "NS1 antigen is most useful in the first 1–5 days of fever; IgM/IgG antibodies from day 4–5 onwards. Our profile includes all three, so timing doesn't matter, one sample covers every stage."]],
    related: ["t:cbc-test-hyderabad", "t:malaria-test-hyderabad", "t:typhoid-widal-test-hyderabad", "t:liver-function-test-hyderabad", "t:crp-test-hyderabad"]
  },
  {
    slug: "malaria-test-hyderabad", name: "Malaria Test (Profile)", short: "Malaria", price: 500, sample: "Blood", fasting: "no",
    desc: "Malaria test in Hyderabad at ₹500: smear and antigen testing for falciparum and vivax malaria. Urgent same-day fever testing, open 24/7.",
    about: [
      "Our malaria profile identifies malaria parasites (both falciparum and vivax) by smear examination and antigen detection, confirming not just whether you have malaria, but which type, since treatment differs.",
      "Malaria fever classically comes in cycles with chills and sweating. Because falciparum malaria can turn serious quickly, we run fever tests around the clock."
    ],
    whoShould: ["Fever with chills and sweating episodes", "Fever after travel to malaria-prone areas", "Fever panels together with dengue and typhoid"],
    related: ["t:dengue-test-hyderabad", "t:typhoid-widal-test-hyderabad", "t:cbc-test-hyderabad", "t:liver-function-test-hyderabad"]
  },
  {
    slug: "typhoid-widal-test-hyderabad", name: "Typhoid Test (Widal)", short: "Widal", price: 180, sample: "Blood", fasting: "no",
    desc: "Widal typhoid test in Hyderabad at ₹180: quick screening for typhoid fever. Same-day report; comprehensive typhoid profile also available. Open 24/7.",
    about: [
      "The Widal test screens for antibodies against the typhoid bacteria, a quick, low-cost first-line test when fever has lasted several days, especially with abdominal discomfort or loss of appetite.",
      "For more definitive answers, a comprehensive typhoid profile (₹2,000) including newer antibody tests is also available; our team can advise which suits your fever duration."
    ],
    whoShould: ["Fever lasting more than 3–4 days", "Fever with abdominal pain or poor appetite", "Suspected water/food-borne infection"],
    faqExtra: [
      ["Typhoid test kitne ka hai? (How much is the typhoid test?)", "The Widal typhoid test costs ₹180 at Caspian Diagnostic Centre, Vijay Nagar Colony. No fasting is needed, the lab is open 24/7 and the report comes the same day on WhatsApp."],
      ["What does a Widal result of 1:80 mean?", "1:80 is a low titre. In India many healthy people show 1:80 because of past infection or vaccination, so on its own it usually does not confirm typhoid. Doctors give more weight to higher titres (often 1:160 or above) or to a titre that rises on a repeat test after a week. Always show the report to your doctor, who will read it with your symptoms."]
    ],
    related: ["t:dengue-test-hyderabad", "t:malaria-test-hyderabad", "t:crp-test-hyderabad", "t:esr-test-hyderabad", "t:stool-routine-test-hyderabad"]
  },
  {
    slug: "electrolytes-test-hyderabad", name: "Electrolyte Profile (Na / K / Cl)", short: "Electrolytes", price: 200, sample: "Blood", fasting: "no",
    desc: "Serum electrolytes test in Hyderabad at ₹200: sodium, potassium and chloride levels. Important for elders, BP patients and dehydration. Same-day report.",
    about: [
      "The electrolyte panel measures sodium, potassium and chloride, salts that keep your heart rhythm, nerves and fluid balance working. Imbalances are common with vomiting, diarrhoea, kidney problems and certain BP medicines (diuretics).",
      "Low sodium in particular is a frequent, under-recognised cause of weakness and confusion in elders."
    ],
    whoShould: ["Elders with weakness, confusion or low intake", "People on diuretics or BP medication", "Vomiting, diarrhoea or dehydration"],
    related: ["t:kidney-function-test-hyderabad", "t:serum-creatinine-test-hyderabad", "t:ecg-test-hyderabad", "t:calcium-test-hyderabad"]
  },
  {
    slug: "calcium-test-hyderabad", name: "Serum Calcium Test", short: "Calcium", price: 160, sample: "Blood", fasting: "no",
    desc: "Serum calcium test in Hyderabad at ₹160: checks calcium levels for bone health, often tested with vitamin D. Same-day report on WhatsApp.",
    about: [
      "Serum calcium reflects the calcium available in your blood, essential for bones, muscles and nerves. It is usually interpreted together with vitamin D, which controls calcium absorption.",
      "Both low and high calcium cause problems: cramps, tingling and weak bones on one side; kidney stones and other issues on the other."
    ],
    whoShould: ["Bone pain or muscle cramps", "With vitamin D testing for bone health", "Kidney stone workups"],
    related: ["t:vitamin-d-test-hyderabad", "p:womens-health-checkup-hyderabad", "t:electrolytes-test-hyderabad", "t:kidney-function-test-hyderabad"]
  },
  {
    slug: "ecg-test-hyderabad", seoName: "ECG Test", name: "ECG (Electrocardiogram)", short: "ECG", price: 250,
    sample: "Recording taken at our centre, about five minutes", fasting: "no", photo: "nurse",
    heroSub: "\u20B9250 \u00B7 Walk in any time, we are open 24/7 \u00B7 Tracing the same visit",
    desc: "ECG test in Hyderabad at \u20B9250: a 12-lead ECG taken in about five minutes at Caspian Diagnostic Centre, Vijay Nagar Colony. Open 24/7, no appointment needed.",
    about: [
      "An ECG records the electrical activity of your heart through ten stickers placed on the chest, arms and legs. It takes about five minutes, nothing is injected, and you feel nothing at all.",
      "It is the first test done for chest pain, palpitations and breathlessness, and the standard heart check before surgery, before starting at a gym, and for many employment and visa fitness certificates. It shows rhythm problems, evidence of a previous heart attack, and strain on the heart muscle.",
      "An ECG is a snapshot of the minutes in which it was recorded. A normal ECG does not by itself rule out heart disease, which is why it is read alongside your symptoms, your blood pressure and, where indicated, an echo."
    ],
    whoShould: ["Chest pain, palpitations or breathlessness", "Before surgery, or fitness clearance before starting exercise", "High blood pressure, diabetes or a family history of heart disease", "Employment, visa and insurance medicals"],
    faqExtra: [
      ["Do I need an appointment for an ECG?", "No. We are open 24 hours, every day, and an ECG is a walk-in test that takes about five minutes."],
      ["Is an ECG enough on its own?", "Often not. An ECG shows the heart's electrical activity in the minutes it was recorded; a 2D echo shows the structure of the heart and how well it is pumping. They answer different questions. If you are likely to need both, ask about the Heart Health Check: a package priced at \u20B9999 covering the ECG, the echo, a blood sugar and a consultation with our cardiologist. At this price it costs less than the echo booked by itself."],
      ["Does it hurt?", "No. Ten stickers are placed on the skin and peeled off afterwards. Nothing is injected and no current is passed into you."]
    ],
    homeCollection: false,
    related: ["p:heart-health-checkup-hyderabad", "t:2d-echo-test-hyderabad", "t:lipid-profile-test-hyderabad", "t:troponin-test-hyderabad"]
  },
  {
    slug: "2d-echo-test-hyderabad", seoName: "2D Echo Test", name: "2D Echocardiogram (2D Echo)", short: "2D Echo", price: 1200,
    sample: "Ultrasound scan of the heart, done at our centre", fasting: "no", photo: "echo",
    heroSub: "\u20B91,200 \u00B7 Done by our cardiologist \u00B7 Explained to you the same visit",
    desc: "2D Echo test cost in Hyderabad: \u20B91,200, done by cardiologist Dr Sayyed Muzammil. The \u20B9999 Heart Health Check covers this echo, an ECG and his consultation.",
    about: [
      "A 2D echocardiogram is an ultrasound scan of the heart. A probe is moved across your chest with gel, and the heart is watched beating on screen: the four chambers, the four valves, the thickness of the muscle and the sac around it.",
      "Its single most useful number is the ejection fraction, the percentage of blood the main pumping chamber pushes out with each beat. That is the measurement that separates breathlessness caused by the heart from breathlessness caused by the lungs, weight or anaemia, and it is what heart-failure treatment is adjusted against.",
      "There is no radiation, no injection and no preparation. It takes about twenty minutes and you can eat and drive as normal before and after."
    ],
    whoShould: ["Breathlessness on exertion, or swelling of the ankles", "A murmur heard by a doctor, or known valve disease", "After a heart attack, or with known heart failure", "Long-standing high blood pressure or diabetes, to check the heart muscle"],
    faqExtra: [
      ["Is the Heart Health Check better value than the echo alone?", "At the current package price, yes, and we would rather say so than let you work it out afterwards. \u20B91,200 is the standing price for the echo on its own. The Heart Health Check is a package priced at \u20B9999 covering this echo, an ECG, a blood sugar and a consultation with the cardiologist, so at present it costs less than the echo booked by itself. No closing date has been set, and when it ends the echo stays at its own price. If you want the scan with a cardiologist reading it in the same visit, ask for the package."],
      ["Do I need to fast or prepare?", "No. Eat and drink normally, take your usual medicines, and wear something that opens at the front if you can. The scan takes about twenty minutes."],
      ["Is it the same as an ECG?", "No, and the names being similar causes real confusion. An ECG is a five-minute recording of the heart's electrical activity and costs \u20B9250. An echo is an ultrasound scan showing the structure and pumping of the heart. Many people need both, which is what the Heart Health Check bundles."],
      ["When can it be done?", "The echo is performed by our cardiologist, so it runs to his clinic hours rather than round the clock like our lab. Message us on WhatsApp and we will give you the next available slot."]
    ],
    homeCollection: false,
    extLink: "https://www.eka.care/doctor/dr-sayyed-muzammil-physician-cardiologist", extLabel: "Book a cardiologist slot",
    related: ["p:heart-health-checkup-hyderabad", "t:ecg-test-hyderabad", "t:lipid-profile-test-hyderabad", "p:senior-citizen-health-checkup-hyderabad"]
  },
  {
    slug: "chest-x-ray-hyderabad", name: "Chest X-ray (PA / AP view)", short: "Chest X-ray", price: 350, sample: "Imaging, done at our centre", fasting: "no", photo: "xray",
    desc: "Digital chest X-ray in Hyderabad at ₹350: for cough, fever, TB screening and pre-op checks. Same-day film and radiologist report. Home chest X-ray through our partner at ₹2,000.",
    about: [
      "Our digital chest X-ray (PA or AP view) is the most-requested imaging test, used for persistent cough, fever, breathlessness, TB screening and pre-operative fitness. Film and report are delivered the same day.",
      "Can't travel? A portable chest X-ray at home (₹2,000) can be arranged through our partner radiology team, ideal for elderly or bedridden patients."
    ],
    whoShould: ["Persistent cough or breathlessness", "TB screening and fever workups", "Pre-operative and employment fitness checks"],
    faqExtra: [["Can I get a chest X-ray at home?", "Yes, a portable chest X-ray at home can be arranged for ₹2,000 across Hyderabad through our partner radiology team, ideal for elderly, bedridden or post-surgery patients. Message us on WhatsApp to schedule."]],
    homeCollection: false,
    related: ["p:haj-umrah-fitness-package-hyderabad", "t:cbc-test-hyderabad", "t:esr-test-hyderabad", "t:ecg-test-hyderabad", "t:crp-test-hyderabad"]
  },
  {
    slug: "body-composition", seoName: "BCA Test (Body Composition)", name: "Body Composition Analysis (BCA, BIA scan)", short: "Body Composition", price: 999, sample: "Bio-impedance scan, done at our centre (about 5 minutes)", fasting: "confirm",
    desc: "Body composition analysis (BCA) in Hyderabad at ₹999: body fat %, muscle mass, visceral fat, BMR and metabolic age, with the report explained by a Certified Obesity Educator. Book a 20-minute slot at Caspian, Vijay Nagar Colony.",
    about: [
      "A body composition scan goes beyond the weighing scale. Using bio-electrical impedance (BIA), it measures how much of your weight is fat, muscle and water, estimates visceral (organ) fat, and calculates your basal metabolic rate (BMR) and metabolic age.",
      "At Caspian the scan is not a print-and-go test. Every ₹999 slot includes a sit-down with one of our Certified Diabetes and Obesity Educators (MSc Nutrition), who explains your report and what to do about it. Add the Metabolic Wellness + Body Composition package (₹1,795) if you also want the blood work that goes with it."
    ],
    whoShould: ["You are trying to lose weight and want to track fat loss, not just kilos", "Diabetes, prediabetes, PCOS or fatty liver, where visceral fat matters", "Gym-goers and athletes tracking muscle gain", "Anyone whose BMI says 'normal' but who carries weight around the middle"],
    faqExtra: [
      ["Is this an InBody machine?", "No. We use a bio-impedance (BIA) body composition analyser, not the InBody brand. The report covers the same core numbers people look for in an InBody scan: fat %, muscle mass, visceral fat, body water and BMR, and a Certified Obesity Educator explains it to you."],
      ["Do I need to prepare?", "For a consistent reading come 2 to 3 hours after a meal, avoid heavy exercise or alcohol the night before, and empty your bladder just before the scan. Not suitable in pregnancy or if you have a pacemaker."],
      ["Can I combine it with blood tests?", "Yes. The Metabolic Wellness + Body Composition package (₹1,795) adds HbA1c, lipid profile, liver, kidney, thyroid, vitamin D and B12, so the educator can read your body composition alongside your blood work."]
    ],
    homeCollection: false,
    extLink: "https://www.caspianhealthcare.in/body-composition", extLabel: "Book a 20-minute slot (₹999)",
    related: ["p:metabolic-wellness", "t:hba1c-test-hyderabad", "t:lipid-profile-test-hyderabad", "p:full-body-checkup-hyderabad", "t:liver-function-test-hyderabad", "t:blood-sugar-test-hyderabad", "t:homa-ir-test-hyderabad"]
  },
  // ---- Added 10 Oct 2026: 21 more test pages. Prices are the live Crelio MRP (/api/tests) on that date. ----
  {
    slug: "insulin-fasting-test-hyderabad", name: "Fasting Insulin Test", short: "Fasting Insulin", price: 950, sample: "Blood", fasting: "yes",
    desc: "Fasting insulin test in Hyderabad at ₹950: shows how hard your pancreas is working to keep sugar normal, an early sign of insulin resistance. Report on WhatsApp.",
    about: [
      "Insulin is the hormone that moves sugar from the blood into the cells. In insulin resistance the body needs more and more insulin to keep sugar normal, so fasting insulin can be high for years before blood sugar rises.",
      "Doctors use it in people with weight gain around the waist, fatty liver, PCOS, prediabetes or a strong family history of diabetes. It is read together with fasting sugar, often as the HOMA-IR score."
    ],
    whoShould: ["Weight gain around the waist", "PCOS or irregular periods", "Prediabetes or fatty liver", "Dark velvety skin on the neck (acanthosis)"],
    faqExtra: [["Is fasting insulin the same as HOMA-IR?", "No. Fasting insulin is one number. HOMA-IR combines fasting insulin with fasting sugar to give an insulin resistance score. Many doctors order both together."]],
    related: ["t:homa-ir-test-hyderabad", "t:c-peptide-test-hyderabad", "t:hba1c-test-hyderabad", "t:blood-sugar-test-hyderabad"]
  },
  {
    slug: "homa-ir-test-hyderabad", name: "HOMA-IR Test (Insulin Resistance)", short: "HOMA-IR", price: 1600, sample: "Blood", fasting: "yes",
    desc: "HOMA-IR insulin resistance test in Hyderabad at ₹1,600: fasting insulin and fasting sugar combined into one score. Useful in PCOS, fatty liver and prediabetes.",
    about: [
      "HOMA-IR (Homeostatic Model Assessment of Insulin Resistance) is a score worked out from your fasting insulin and fasting blood sugar. A higher score means your body needs more insulin to keep sugar normal.",
      "It helps doctors spot insulin resistance early, before diabetes sets in, and to follow how it improves with weight loss, exercise and treatment. Your doctor reads the score along with your weight, waist size and other reports."
    ],
    whoShould: ["PCOS", "Fatty liver (MASLD)", "Prediabetes", "Weight gain that is hard to lose"],
    faqExtra: [["What is a normal HOMA-IR score?", "Cut-offs differ between labs and populations, so your report will show the reference range used. Your doctor will interpret your score along with your sugar levels, weight and symptoms."]],
    related: ["t:insulin-fasting-test-hyderabad", "t:hba1c-test-hyderabad", "p:metabolic-wellness", "t:liver-function-test-hyderabad"]
  },
  {
    slug: "c-peptide-test-hyderabad", name: "C-Peptide Test (Fasting)", short: "C-Peptide", price: 930, sample: "Blood", fasting: "yes",
    desc: "C-peptide test in Hyderabad at ₹930: shows how much insulin your own pancreas is still making. Helps tell type 1 from type 2 diabetes. Report on WhatsApp.",
    about: [
      "When the pancreas makes insulin, it releases C-peptide in equal amounts. Insulin injections do not contain C-peptide, so this test shows how much insulin your own body is producing, even if you already take insulin.",
      "Diabetologists use it to help tell type 1 from type 2 diabetes, to check whether tablets may still work, and to plan treatment when diabetes is hard to control. Post-meal and random C-peptide can also be done."
    ],
    whoShould: ["Unclear type of diabetes", "Young adults with new diabetes", "People on insulin, before changing treatment", "Diabetes that is hard to control"],
    faqExtra: [["Can I take C-peptide if I am on insulin?", "Yes. Injected insulin does not contain C-peptide, so the test still shows your own insulin production. Follow your doctor's advice on whether to skip the morning dose before the test."]],
    related: ["t:insulin-fasting-test-hyderabad", "t:hba1c-test-hyderabad", "p:comprehensive-diabetes-screening-hyderabad"]
  },
  {
    slug: "urine-acr-test-hyderabad", name: "Urine Albumin/Creatinine Ratio (UACR)", short: "Urine ACR", price: 650, sample: "Urine (spot sample)", fasting: "no",
    desc: "Urine ACR (microalbumin) test in Hyderabad at ₹650: the earliest test for kidney damage from diabetes and high BP. One spot urine sample, report on WhatsApp.",
    about: [
      "Healthy kidneys keep albumin (a protein) in the blood. When diabetes or high BP starts to damage the kidney filters, small amounts of albumin leak into the urine. This is called microalbuminuria, and it appears years before creatinine rises.",
      "The albumin/creatinine ratio (ACR) on a spot urine sample is the recommended way to check for it. People with diabetes are usually advised to do it at least once a year. Finding it early gives time to protect the kidneys."
    ],
    whoShould: ["Everyone with diabetes, once a year", "High blood pressure", "Swelling of feet or frothy urine", "Family history of kidney disease"],
    faqExtra: [["Why might my doctor repeat a high ACR?", "Fever, heavy exercise, a urine infection or very high sugar on the day can raise ACR for a short time. Doctors usually confirm a high result with a repeat test before calling it kidney damage."]],
    related: ["t:kidney-function-test-hyderabad", "t:serum-creatinine-test-hyderabad", "t:hba1c-test-hyderabad", "t:urine-routine-test-hyderabad"]
  },
  {
    slug: "anti-tpo-test-hyderabad", name: "Anti-TPO Antibody Test", short: "Anti-TPO", price: 1000, sample: "Blood", fasting: "no",
    desc: "Anti-TPO (thyroid peroxidase antibody) test in Hyderabad at ₹1,000: finds autoimmune thyroid disease such as Hashimoto's. Report on WhatsApp.",
    about: [
      "Anti-TPO antibodies are made when the immune system attacks the thyroid gland. A positive result is the most common sign of autoimmune thyroiditis (Hashimoto's), the leading cause of an underactive thyroid in India.",
      "Doctors order it when TSH is high or borderline, when the thyroid is swollen, in pregnancy planning, and in people with other autoimmune conditions. A positive result means the thyroid should be checked regularly."
    ],
    whoShould: ["High or borderline TSH", "Swelling in the neck (goitre)", "Planning pregnancy with a thyroid problem", "Type 1 diabetes or other autoimmune conditions"],
    related: ["t:tsh-test-hyderabad", "p:thyroid-profile-test-hyderabad", "p:womens-health-checkup-hyderabad"]
  },
  {
    slug: "prolactin-test-hyderabad", name: "Prolactin Test", short: "Prolactin", price: 650, sample: "Blood", fasting: "morning",
    desc: "Prolactin test in Hyderabad at ₹650: checks the hormone behind irregular periods, milk discharge and infertility. Morning sample, report on WhatsApp.",
    about: [
      "Prolactin is a hormone from the pituitary gland in the brain. Its main job is milk production after childbirth. High prolactin at other times can stop periods, cause milk discharge from the breasts, lower sex drive and affect fertility in both women and men.",
      "Stress, poor sleep, some medicines and thyroid problems can also raise it. That is why the sample is taken in the morning, after rest, and your doctor may repeat a high result."
    ],
    whoShould: ["Irregular or missed periods", "Milk discharge from the breasts", "Difficulty conceiving", "Low sex drive or erection problems in men"],
    faqExtra: [["Which medicines can raise prolactin?", "Some medicines for acidity, vomiting, depression and psychosis can raise prolactin. Tell your doctor about all the medicines you take; do not stop any on your own."]],
    related: ["t:tsh-test-hyderabad", "t:fsh-test-hyderabad", "t:lh-test-hyderabad", "p:womens-health-checkup-hyderabad"]
  },
  {
    slug: "testosterone-test-hyderabad", name: "Testosterone Test (Total)", short: "Testosterone", price: 800, sample: "Blood", fasting: "morning",
    desc: "Total testosterone test in Hyderabad at ₹800: checks the main male hormone, linked to energy, sex drive, weight and diabetes. Morning sample, report on WhatsApp.",
    about: [
      "Testosterone is the main male sex hormone. Low levels can cause tiredness, low sex drive, erection problems, loss of muscle and weight gain. Low testosterone is more common in men with obesity and type 2 diabetes.",
      "Levels are highest in the morning, so the sample is taken early, ideally before 10 am. In women, testosterone is checked when PCOS or excess facial hair is suspected. Free testosterone can also be done if your doctor asks."
    ],
    whoShould: ["Men with low energy or low sex drive", "Men with obesity or type 2 diabetes", "Women with PCOS or excess facial hair", "Difficulty conceiving"],
    related: ["p:premium-health-checkup-men-hyderabad", "t:psa-test-hyderabad", "t:homa-ir-test-hyderabad", "t:lh-test-hyderabad"]
  },
  {
    slug: "fsh-test-hyderabad", name: "FSH Test (Follicle Stimulating Hormone)", short: "FSH", price: 1050, sample: "Blood", fasting: "cycle",
    desc: "FSH test in Hyderabad at ₹1,050: checks the hormone that controls egg and sperm production. Used in fertility, PCOS and menopause. Report on WhatsApp.",
    about: [
      "FSH comes from the pituitary gland and tells the ovaries to grow eggs and the testes to make sperm. It is one of the first tests in fertility workup for both partners.",
      "In women it is usually taken on day 2 to 5 of the period. High FSH can point to low egg reserve or menopause; together with LH it also helps doctors assess PCOS."
    ],
    whoShould: ["Difficulty conceiving", "Irregular or missed periods", "Suspected early menopause", "Low sperm count"],
    related: ["t:lh-test-hyderabad", "t:amh-test-hyderabad", "t:prolactin-test-hyderabad", "p:womens-health-checkup-hyderabad"]
  },
  {
    slug: "lh-test-hyderabad", name: "LH Test (Luteinising Hormone)", short: "LH", price: 750, sample: "Blood", fasting: "cycle",
    desc: "LH test in Hyderabad at ₹750: checks the hormone that triggers ovulation and testosterone production. Used in PCOS and fertility. Report on WhatsApp.",
    about: [
      "LH (luteinising hormone) comes from the pituitary gland. In women it triggers the release of an egg each month; in men it tells the testes to make testosterone.",
      "Doctors usually order it with FSH, on day 2 to 5 of the period. A raised LH compared with FSH is one of the patterns seen in PCOS. In men, LH helps find the cause of low testosterone."
    ],
    whoShould: ["PCOS or irregular periods", "Difficulty conceiving", "Low testosterone in men"],
    related: ["t:fsh-test-hyderabad", "t:testosterone-test-hyderabad", "t:amh-test-hyderabad", "t:prolactin-test-hyderabad"]
  },
  {
    slug: "amh-test-hyderabad", name: "AMH Test (Anti-Mullerian Hormone)", short: "AMH", price: 2670, sample: "Blood", fasting: "no",
    desc: "AMH test in Hyderabad at ₹2,670: estimates a woman's egg reserve. Used in fertility planning and PCOS. Can be done on any day of the cycle.",
    about: [
      "AMH is made by the small follicles in the ovaries that hold eggs. Its level gives an estimate of how many eggs are left (ovarian reserve). It does not measure egg quality and cannot predict exactly when menopause will start.",
      "AMH is often high in PCOS and low as egg reserve falls with age. Unlike FSH, it can be checked on any day of the menstrual cycle."
    ],
    whoShould: ["Planning pregnancy after 30", "Before IVF or fertility treatment", "PCOS", "Before treatment that can affect the ovaries"],
    related: ["t:fsh-test-hyderabad", "t:lh-test-hyderabad", "t:prolactin-test-hyderabad", "p:womens-health-checkup-hyderabad"]
  },
  {
    slug: "hbsag-test-hyderabad", name: "HBsAg Test (Hepatitis B)", short: "HBsAg", price: 600, sample: "Blood", fasting: "no",
    desc: "HBsAg hepatitis B test in Hyderabad at ₹600: the standard screening test for hepatitis B infection. Needed before surgery, in pregnancy and for jaundice.",
    about: [
      "HBsAg is a part of the hepatitis B virus. If it is found in the blood, the person currently has hepatitis B infection. Many people with long-standing hepatitis B have no symptoms but can still pass the virus on and develop liver damage over the years.",
      "The test is routine before surgery, in pregnancy, before dialysis or blood donation, and when liver tests are abnormal. A positive result needs further tests and a doctor's review; hepatitis B can be monitored and treated."
    ],
    whoShould: ["Before surgery or a procedure", "Pregnancy", "Jaundice or abnormal liver tests", "Family member with hepatitis B"],
    faqExtra: [["Is my result confidential?", "Yes. Your report is shared only with you and the doctor you name. If the result is positive, our team will guide you to a doctor for the next steps."]],
    related: ["t:liver-function-test-hyderabad", "t:hiv-test-hyderabad", "t:cbc-test-hyderabad"]
  },
  {
    slug: "hiv-test-hyderabad", name: "HIV 1 & 2 Antibody Test", short: "HIV", price: 210, sample: "Blood", fasting: "no",
    desc: "HIV 1 & 2 antibody test in Hyderabad at ₹210. Confidential, with your consent. Needed before surgery, in pregnancy and after a possible exposure.",
    about: [
      "This test looks for antibodies to HIV types 1 and 2 in the blood. It is a routine screening test before surgery and in pregnancy, and anyone can choose to be tested.",
      "After a new exposure, the body takes some weeks to make antibodies, so a test done too early can be negative. If you have had a possible exposure, your doctor may advise repeating the test later. A positive screening result is always confirmed with further tests."
    ],
    whoShould: ["Before surgery or a procedure", "Pregnancy", "After a possible exposure", "Anyone who wants to know their status"],
    faqExtra: [
      ["Is my HIV test confidential?", "Yes. The test is done only with your consent, and your result is shared only with you and the doctor you name. In India, HIV testing and results are protected by law."],
      ["What if the result is positive?", "A positive screening test is confirmed with further tests before any diagnosis. HIV is a treatable condition, and free treatment is available at government ART centres. Our team will guide you to the right doctor."]
    ],
    related: ["t:hbsag-test-hyderabad", "t:cbc-test-hyderabad"]
  },
  {
    slug: "ra-factor-test-hyderabad", name: "RA Factor Test (Rheumatoid Factor)", short: "RA Factor", price: 650, sample: "Blood", fasting: "no",
    desc: "RA factor test in Hyderabad at ₹650: a first test for rheumatoid arthritis in people with painful, swollen joints. Report on WhatsApp.",
    about: [
      "Rheumatoid factor is an antibody found in many people with rheumatoid arthritis, a condition where the immune system attacks the joints. It is usually ordered for painful, swollen joints, especially of the hands, with morning stiffness.",
      "A positive RA factor does not prove rheumatoid arthritis, and a negative one does not rule it out. Doctors read it with Anti-CCP, ESR, CRP and the pattern of joint symptoms."
    ],
    whoShould: ["Painful, swollen finger or wrist joints", "Morning stiffness lasting over 30 minutes", "Joint pain on both sides of the body"],
    related: ["t:anti-ccp-test-hyderabad", "t:ana-test-hyderabad", "t:esr-test-hyderabad", "t:crp-test-hyderabad"]
  },
  {
    slug: "anti-ccp-test-hyderabad", name: "Anti-CCP Antibody Test", short: "Anti-CCP", price: 1600, sample: "Blood", fasting: "no",
    desc: "Anti-CCP test in Hyderabad at ₹1,600: the most specific blood test for rheumatoid arthritis, often positive early. Report on WhatsApp.",
    about: [
      "Anti-CCP (anti-cyclic citrullinated peptide) antibodies are found in most people with rheumatoid arthritis and are rare in people without it. That makes it more specific than RA factor.",
      "It can be positive early in the disease, sometimes before the joints are badly affected, which helps doctors start treatment sooner and protect the joints."
    ],
    whoShould: ["Joint pain and swelling with suspected rheumatoid arthritis", "Positive RA factor", "Early arthritis of the hands"],
    related: ["t:ra-factor-test-hyderabad", "t:ana-test-hyderabad", "t:esr-test-hyderabad"]
  },
  {
    slug: "ana-test-hyderabad", name: "ANA Test (Antinuclear Antibody)", short: "ANA", price: 350, sample: "Blood", fasting: "no",
    desc: "ANA test in Hyderabad from ₹350: a screening test for autoimmune diseases such as lupus. ANA by IFA with titres is also available.",
    about: [
      "Antinuclear antibodies are made when the immune system attacks the body's own cells. ANA is the first screening test when doctors suspect an autoimmune disease such as lupus (SLE), Sjogren's syndrome or scleroderma.",
      "A low positive ANA is common in healthy people, especially women and older adults, so the result is always read with symptoms. The ANA by CLIA costs ₹350; ANA by IFA (the reference method, with pattern) costs ₹950 if your doctor asks for it."
    ],
    whoShould: ["Joint pain with rash or fever", "Rash on the face that gets worse in sunlight", "Unexplained long-standing fever or tiredness", "Dry eyes and mouth"],
    related: ["t:ra-factor-test-hyderabad", "t:anti-ccp-test-hyderabad", "t:esr-test-hyderabad", "t:crp-test-hyderabad"]
  },
  {
    slug: "stool-routine-test-hyderabad", name: "Stool Routine Test", short: "Stool Routine", price: 490, sample: "Stool (container given by us)", fasting: "no",
    desc: "Stool routine test in Hyderabad at ₹490: checks for infection, worms, blood and digestion problems. Sterile container provided, report on WhatsApp.",
    about: [
      "A stool routine examination looks at the colour and consistency of the stool and checks under the microscope for pus cells, red cells, worms, their eggs and parasites such as amoeba and giardia.",
      "It is ordered for loose motions, stomach pain, blood or mucus in the stool and suspected worm infection in children. Stool culture can be added if your doctor suspects a bacterial infection."
    ],
    whoShould: ["Loose motions or stomach pain", "Blood or mucus in stool", "Suspected worms in children", "Unexplained anaemia"],
    faqExtra: [["How do I collect the stool sample?", "Use the clean container we give you. Collect a small amount (about the size of a peanut) without urine or water mixing in, close it tightly and bring it within 1 to 2 hours."]],
    related: ["t:cbc-test-hyderabad", "t:urine-routine-test-hyderabad", "t:typhoid-widal-test-hyderabad"]
  },
  {
    slug: "pt-inr-test-hyderabad", name: "PT / INR Test (Prothrombin Time)", short: "PT/INR", price: 450, sample: "Blood", fasting: "no",
    desc: "PT/INR test in Hyderabad at ₹450: checks how fast blood clots. Needed on warfarin, before surgery and in liver disease. Report the same day.",
    about: [
      "Prothrombin time (PT) measures how long blood takes to clot. The INR is the same result expressed on a standard scale, so it can be compared between labs.",
      "People on warfarin or acenocoumarol need regular INR checks to keep the dose safe. The test is also done before surgery or procedures, and in liver disease, because the liver makes the clotting factors."
    ],
    whoShould: ["People on warfarin or acenocoumarol", "Before surgery or a procedure", "Liver disease", "Easy bruising or bleeding"],
    faqExtra: [["I am on warfarin. Should I take my dose before the test?", "Follow your doctor's instructions. Most patients take the test before their usual daily dose. Bring your current dose details so your doctor can adjust it from the INR."]],
    related: ["t:liver-function-test-hyderabad", "t:cbc-test-hyderabad", "t:d-dimer-test-hyderabad"]
  },
  {
    slug: "d-dimer-test-hyderabad", name: "D-Dimer Test", short: "D-Dimer", price: 1500, sample: "Blood", fasting: "no",
    desc: "D-dimer test in Hyderabad at ₹1,500: helps rule out a blood clot in the leg or lung. Open 24/7. For sudden breathlessness, go to an emergency first.",
    about: [
      "D-dimer is a substance released when a blood clot breaks down. A normal D-dimer makes a clot in the leg veins (DVT) or lung (pulmonary embolism) unlikely in people at low risk.",
      "A raised D-dimer does not prove a clot: it also rises after surgery, in pregnancy, infection and older age. Doctors use it together with a scan when needed."
    ],
    whoShould: ["Swelling and pain in one leg", "On your doctor's advice after long travel or surgery", "Follow-up advised by your doctor"],
    faqExtra: [["I have sudden chest pain or breathlessness. Should I come for a D-dimer?", "No. Sudden chest pain or breathlessness can be an emergency. Go to the nearest hospital emergency or call 108 straight away; do not wait for a lab test."]],
    related: ["t:pt-inr-test-hyderabad", "t:troponin-test-hyderabad", "t:cbc-test-hyderabad"]
  },
  {
    slug: "troponin-test-hyderabad", name: "Troponin I Test", short: "Troponin I", price: 1600, sample: "Blood", fasting: "no",
    desc: "Troponin I test in Hyderabad at ₹1,600: the blood test for heart muscle damage. Lab open 24/7. For chest pain, go to an emergency first.",
    about: [
      "Troponin is a protein released into the blood when heart muscle is damaged, as in a heart attack. A raised troponin, with symptoms and ECG changes, helps doctors diagnose a heart attack.",
      "Troponin can take a few hours to rise after symptoms start, so doctors often repeat it. It can also rise in kidney disease, severe infection and after heavy exercise. High-sensitivity troponin is also available on your doctor's advice."
    ],
    whoShould: ["As advised by your doctor after chest pain has been assessed", "Follow-up of a heart condition", "Breathlessness being investigated by a doctor"],
    faqExtra: [["I have chest pain right now. Should I come to the lab?", "No. Chest pain can be a heart attack. Go to the nearest hospital emergency or call 108 immediately. Treatment in the first hours saves heart muscle; do not wait for a lab test."]],
    related: ["t:ecg-test-hyderabad", "t:2d-echo-test-hyderabad", "p:heart-health-checkup-hyderabad", "t:lipid-profile-test-hyderabad"]
  },
  {
    slug: "g6pd-test-hyderabad", name: "G6PD Test (Quantitative)", short: "G6PD", price: 1950, sample: "Blood", fasting: "no",
    desc: "G6PD test in Hyderabad at ₹1,950: checks for G6PD deficiency, which can cause anaemia after certain medicines or foods. Report on WhatsApp.",
    about: [
      "G6PD is an enzyme that protects red blood cells. People with G6PD deficiency, an inherited condition, can have their red cells break down (haemolysis) after some medicines, infections or eating fava beans.",
      "Doctors test for it in newborns with jaundice, in people with unexplained anaemia or dark urine, and before starting medicines such as primaquine or dapsone."
    ],
    whoShould: ["Newborn jaundice, on your paediatrician's advice", "Anaemia with dark urine after a medicine", "Before primaquine, dapsone or similar medicines", "Family history of G6PD deficiency"],
    related: ["t:cbc-test-hyderabad", "t:thalassemia-hba2-test-hyderabad", "t:ferritin-test-hyderabad"]
  },
  {
    slug: "thalassemia-hba2-test-hyderabad", name: "Thalassaemia Screening (HbA2)", short: "Thalassaemia Screening", price: 2500, sample: "Blood", fasting: "no",
    desc: "Thalassaemia trait screening (HbA2) in Hyderabad at ₹2,500: finds thalassaemia carriers before marriage or pregnancy. Report on WhatsApp.",
    about: [
      "Thalassaemia is an inherited blood disorder. A person who carries one gene (thalassaemia trait or minor) is usually healthy but may have mild anaemia with small red cells. If both parents are carriers, each child has a 1 in 4 chance of thalassaemia major.",
      "This test measures HbA2 and other haemoglobin types. A raised HbA2 points to beta-thalassaemia trait. It is advised for couples before marriage or pregnancy, and for anaemia with small red cells that does not improve with iron."
    ],
    whoShould: ["Couples before marriage or pregnancy", "Anaemia with small red cells (low MCV)", "Anaemia not improving with iron", "Family history of thalassaemia"],
    faqExtra: [["Should I take iron tablets before this test?", "Tell your doctor if you are low on iron. Severe iron deficiency can lower HbA2 and hide the trait, so doctors sometimes correct iron first and then test."]],
    related: ["t:cbc-test-hyderabad", "t:ferritin-test-hyderabad", "t:g6pd-test-hyderabad"]
  }
];

/* ------------------------------------------------------------------ */
/* Home-collection page data                                           */
/* ------------------------------------------------------------------ */

/* Site photos (Caspian staff shoot, Aug 2026) hosted on Supabase Storage, public bucket "caspianlabs" in project caspian-cme.
   1600px JPEGs. Add a new photo: upload to site/<name>.jpg in that bucket, then reference it here. */
const PHOTO_BASE = "https://gjpbiiqkvzysmdpioexk.supabase.co/storage/v1/object/public/caspianlabs/site/";
// <img> tags load through this site (/sbx rewrite): some networks block supabase.co.
// Share tags (ogImage) keep the absolute Supabase address above.
const IMG_BASE = "/sbx/gjpbiiqkvzysmdpioexk/storage/v1/object/public/caspianlabs/site/";
const PHOTOS = {
  lab: ["lab-analysers.jpg", "Caspian Diagnostic Centre laboratory: biochemistry analysers and sample racks"],
  labWide: ["lab-wide.jpg", "Laboratory at Caspian Diagnostic Centre, Vijay Nagar Colony"],
  technician: ["lab-technician.jpg", "Lab technician processing samples at Caspian Diagnostic Centre"],
  xray: ["xray-room.jpg", "Digital X-ray room at Caspian Diagnostic Centre"],
  echo: ["echo-cardiologist.jpg", "Cardiologist performing a 2D echo at Caspian"],
  nurse: ["nurse-patient.jpg", "Nurse attending a patient at Caspian"],
  reception: ["reception.jpg", "Reception at Caspian, Vijay Nagar Colony"],
  team: ["team.jpg", "The Caspian team"],
  ultrasound: ["ultrasound-scan.jpg", "Ultrasound scan at Caspian"]
};
function photoUrl(key) { return PHOTOS[key] ? PHOTO_BASE + PHOTOS[key][0] : ""; }
function photoFig(key, caption) {
  if (!PHOTOS[key]) return "";
  return `<figure class="ph"><img src="${IMG_BASE + PHOTOS[key][0]}" alt="${esc(PHOTOS[key][1])}" width="1600" height="1067" loading="lazy" decoding="async">${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}</figure>`;
}

const HOME_PAGE = {
  slug: "home-sample-collection-hyderabad",
  title: "Blood Sample Collection at Home in Hyderabad | Free Above ₹500 | Caspian Labs",
  h1: "Blood Sample Collection at Home in Hyderabad",
  desc: "Book blood test home sample collection in Hyderabad: Vijay Nagar Colony, Mehdipatnam, Masab Tank, Asif Nagar, Attapur, Tolichowki and nearby. Free above ₹500, ₹100 per visit otherwise. Same-day reports on WhatsApp."
};

/* ------------------------------------------------------------------ */
/* Shared template                                                     */
/* ------------------------------------------------------------------ */

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
}
function inr(n) { return "₹" + n.toLocaleString("en-IN"); }
function waLink(text) { return WA + "?text=" + encodeURIComponent(text); }

function findRef(ref) {
  const [kind, slug] = ref.split(":");
  if (kind === "p") { const p = PACKAGES.find(x => x.slug === slug); return p && { href: "/packages/" + p.slug, label: p.name }; }
  const t = TESTS.find(x => x.slug === slug); return t && { href: "/tests/" + t.slug, label: t.short + " Test" };
}

function fastingText(f) {
  if (f === "yes") return "Yes, 8–12 hours of fasting is recommended. Water is fine. Book a morning slot and our team will remind you the evening before.";
  if (f === "no") return "No special preparation or fasting is needed. You can give this sample at any time of day.";
  if (f === "morning") return "No fasting is needed, but the sample is best given in the morning, ideally before 10 am, after a normal night's sleep, because this hormone changes through the day.";
  if (f === "cycle") return "No fasting is needed. Women are usually tested on day 2 to 5 of the period (day 1 is the first day of bleeding), unless the doctor advises a different day. Men can test on any day.";
  if (f === "depends") return "Fasting sugar (FBS) needs 8–12 hours of fasting; post-prandial (PPBS) is taken exactly 2 hours after a meal; random (RBS) needs no preparation. Our team will guide you when you book.";
  return "Fasting is sometimes advised depending on the tests your doctor ordered, our team will confirm exactly what to do when you book.";
}

const CSS = `:root{--blue:#0A5C9E;--blue-dark:#08487d;--teal:#ad4c3f;--ink:#152b3c;--muted:#5b6b7a;--line:#e3ecf3;--bg:#f6f9fc;--wa:#0f8440}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Segoe UI',system-ui,-apple-system,Roboto,Arial,sans-serif;color:var(--ink);line-height:1.7;background:var(--bg)}
a{color:var(--blue);text-decoration:none}a:hover{text-decoration:underline}
.top{background:var(--blue-dark);color:#eaf3fb;font-size:13px;padding:7px 0}
.top .w{max-width:900px;margin:0 auto;padding:0 20px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
header{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:10}
header .w{max-width:900px;margin:0 auto;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px}
.brand{display:flex;align-items:center;gap:10px}
.brand b{color:var(--blue);font-size:18px;font-weight:800;letter-spacing:-.02em}
.brand span{font-size:10px;color:var(--muted);letter-spacing:.14em;text-transform:uppercase;display:block}
.home{font-size:14px;font-weight:600}
.topnav{display:flex;gap:14px;flex-wrap:wrap;font-size:14px;font-weight:600}
.topnav a{color:var(--ink)}.topnav a.home{color:var(--blue)}
@media(max-width:560px){.topnav{gap:10px;font-size:13px}}
.hub{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;list-style:none;padding:0}
.hub li{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.hub li a{font-weight:700;display:block}
.hub li .hp{color:var(--ink);font-weight:800;margin-top:4px}
.hub li .hs{font-size:13px;color:var(--muted)}
.crumbs{max-width:900px;margin:14px auto 0;padding:0 20px;font-size:13px;color:var(--muted)}
.crumbs a{color:var(--muted)}
.hero{background:linear-gradient(135deg,var(--blue),#0f8fb0);color:#fff;padding:30px 0;margin-top:14px}
.hero .w{max-width:900px;margin:0 auto;padding:0 20px}
.hero h1{font-size:27px;letter-spacing:-.01em;line-height:1.3}
.hero p{opacity:.92;font-size:15px;margin-top:6px}
main{max-width:900px;margin:0 auto;padding:26px 20px 10px}
.grid{display:grid;grid-template-columns:1fr 300px;gap:22px;align-items:start}
@media(max-width:760px){.grid{grid-template-columns:1fr}}
.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:26px 28px;box-shadow:0 4px 14px rgba(10,92,158,.06)}
.card h2{color:var(--blue);font-size:19px;margin:24px 0 8px}
.card h2:first-child{margin-top:0}
.card p,.card li{color:#33465a;font-size:15px;margin-bottom:10px}
.card ul{padding-left:22px;margin-bottom:10px}
.card li{margin-bottom:6px}
.side{background:#fff;border:1px solid var(--line);border-radius:14px;padding:22px;box-shadow:0 4px 14px rgba(10,92,158,.06);position:sticky;top:80px}
.price-lbl{font-size:13px;color:var(--muted)}
.price{font-size:34px;font-weight:800;color:var(--ink);letter-spacing:-.02em;margin:2px 0 4px}
.side .meta{font-size:13px;color:var(--muted);margin-bottom:14px}
.btn{display:block;text-align:center;border-radius:10px;padding:12px 16px;font-weight:700;font-size:15px;margin-bottom:10px}
.btn-wa{background:var(--wa);color:#fff}.btn-wa:hover{text-decoration:none;filter:brightness(1.06)}
.btn-blue{background:var(--blue);color:#fff}.btn-blue:hover{text-decoration:none;filter:brightness(1.06)}
.btn-line{border:2px solid var(--blue);color:var(--blue)}.btn-line:hover{text-decoration:none;background:#eaf3fb}
.side .fine{font-size:12.5px;color:var(--muted);line-height:1.55}
.tick{color:var(--teal);font-weight:700;margin-right:6px}
.facts{width:100%;border-collapse:collapse;margin:8px 0 4px}
.facts td{border:1px solid var(--line);padding:9px 12px;font-size:14px;vertical-align:top}
.facts td:first-child{background:#f2f8fd;font-weight:600;width:40%}
.inc{display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;padding-left:0;list-style:none}
@media(max-width:560px){.inc{grid-template-columns:1fr}}
.inc li{padding-left:22px;position:relative}
.inc li:before{content:"✓";position:absolute;left:0;color:var(--teal);font-weight:700}
details.faq{border:1px solid var(--line);border-radius:10px;margin-bottom:8px;background:#fbfdff}
details.faq summary{cursor:pointer;padding:12px 16px;font-weight:600;font-size:14.5px}
details.faq p{padding:0 16px 12px;font-size:14px}
.rel{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.rel a{border:1px solid var(--line);background:#fff;border-radius:999px;padding:6px 14px;font-size:13.5px;font-weight:600}
.rel a:hover{text-decoration:none;border-color:var(--blue)}
.ph{margin:0 0 18px;border-radius:12px;overflow:hidden;background:#eaf3fb}.ph img{width:100%;height:auto;display:block}.ph figcaption{font-size:12.5px;color:var(--muted);padding:6px 10px}
.note{background:#eaf3fb;border:1px solid #cfe1f1;border-radius:10px;padding:12px 16px;margin:14px 0;font-size:14px}
footer{background:var(--blue-dark);color:#cde2f2;margin-top:34px;padding:30px 0 22px;font-size:13px}
footer .w{max-width:900px;margin:0 auto;padding:0 20px}
footer .legal{color:#fff;font-weight:700;margin-bottom:4px}
footer .links{display:flex;flex-wrap:wrap;gap:6px 16px;margin:14px 0 12px}
footer .links a{color:#cde2f2}
footer .fine{color:#9cc0dd;line-height:1.6}`;

// English pages that have Telugu, Urdu and Hindi versions (api/lang.js). Google
// honours hreflang only when both sides point at each other, so the English
// side lists them too. Keep in step with PAGES[*].english in api/lang.js.
const LANG_ALT = {
  "/home-sample-collection-hyderabad": "home-sample-collection",
  "/packages/comprehensive-diabetes-screening-hyderabad": "diabetes-screening",
  "/packages/full-body-checkup-hyderabad": "full-body-checkup",
  "/tests/hba1c-test-hyderabad": "hba1c-test",
};
function hreflangFor(canonical) {
  const path = canonical.replace(BASE, "");
  const slug = LANG_ALT[path];
  if (!slug) return "";
  return [`<link rel="alternate" hreflang="en-IN" href="${canonical}">`]
    .concat(["te", "ur", "hi"].map((c) => `<link rel="alternate" hreflang="${c}-IN" href="${BASE}/${c}/${slug}">`))
    .join("\n") + "\n";
}

function pageShell({ title, desc, canonical, breadcrumbHtml, heroH1, heroSub, bodyHtml, ld, ogImage }) {
  const ldTags = ld.map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${hreflangFor(canonical)}<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage || (BASE + "/ogimage.png")}">
${ogSizeTags(ogImage || (BASE + "/ogimage.png"))}
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${ldTags}
<style>${CSS}</style></head><body>
<div class="top"><div class="w"><span>\u{1F4CD} 10-3-761/8, Ahmed Plaza, Vijay Nagar Colony, Hyderabad 500057</span><span>\u{1F557} Open 24/7 · \u{1F4DE} <a href="tel:${PHONE_TEL}" style="color:#eaf3fb">${PHONE_DISPLAY}</a></span></div></div>
<header><div class="w">
  <a class="brand" href="/"><svg width="38" height="38" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#0A5C9E"/><path d="M24 10c5 6 8 10 8 14.5A8 8 0 0 1 16 24.5C16 20 19 16 24 10Z" fill="#fff"/><circle cx="24" cy="25" r="3.4" fill="#F25C54"/></svg><span><b>Caspian</b><span>Diagnostic Centre</span></span></a>
  <nav class="topnav" aria-label="Site"><a href="/tests">All Tests</a><a href="/packages">Packages</a><a href="/home-sample-collection-hyderabad">Home Collection</a><a href="/blog">Blog</a><a class="home" href="/">Home</a></nav>
</div></header>
<nav class="crumbs" aria-label="Breadcrumb">${breadcrumbHtml}</nav>
<div class="hero"><div class="w"><h1>${esc(heroH1)}</h1><p>${esc(heroSub)}</p></div></div>
<main>${bodyHtml}</main>
<footer><div class="w">
  <div class="legal">Caspian Lifesciences Private Limited</div>
  <div class="fine">Operating as Caspian Diagnostic Centre · 10-3-761/8, Ahmed Plaza, Vijay Nagar Colony, Hyderabad, Telangana 500057</div>
  <div class="links"><a href="/">Home</a><a href="/tests">All Tests</a><a href="/packages">Health Packages</a><a href="/home-sample-collection-hyderabad">Home Collection</a><a href="/blog">Blog</a><a href="/sitemap">All pages</a><a href="/about.html">About Us</a><a href="/pricing.html">Pricing</a><a href="/terms.html">Terms</a><a href="/privacy.html">Privacy</a><a href="/refund.html">Refund Policy</a><a href="/contact.html">Contact Us</a></div>
  <div class="fine">\u{1F4DE} ${PHONE_DISPLAY}  ·  ✉️ <a href="mailto:info@caspianlabs.in" style="color:#cde2f2">info@caspianlabs.in</a>  ·  \u{1F4AC} <a href="${WA}" style="color:#cde2f2">WhatsApp</a></div>
  <div class="fine" style="margin-top:10px">© 2026 Caspian Lifesciences Private Limited. All rights reserved. · Govt. of Telangana Regn. 07F-APMCE-1846 · PCPNDT Regn. 0116A1337</div>
</div></footer>
<script src="/assets/clarity.js?v=1" defer></script>
<script src=https://www.caspianhealthcare.in/forms-capture.js defer></script>
</body></html>`;
}

function ldBreadcrumb(items) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    "itemListElement": items.map((it, i) => ({ "@type": "ListItem", "position": i + 1, "name": it[0], "item": BASE + it[1] }))
  };
}
function ldProduct(name, desc, price, url) {
  return {
    "@context": "https://schema.org", "@type": "Product",
    "name": name, "description": desc, "url": url, "image": BASE + "/ogimage.png",
    "brand": { "@type": "Brand", "name": "Caspian Diagnostic Centre" },
    "offers": { "@type": "Offer", "price": String(price), "priceCurrency": "INR", "availability": "https://schema.org/InStock", "url": url,
      // A test cannot be "returned"; refunds follow /refund.html. No shippingDetails:
      // nothing physical is shipped (see /shipping.html), so that warning is left as is.
      "hasMerchantReturnPolicy": { "@type": "MerchantReturnPolicy", "applicableCountry": "IN", "returnPolicyCategory": "https://schema.org/MerchantReturnNotPermitted", "merchantReturnLink": BASE + "/refund.html" } }
  };
}
function ldFaq(faqs) {
  return {
    "@context": "https://schema.org", "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f[0], "acceptedAnswer": { "@type": "Answer", "text": f[1] } }))
  };
}
function ldMedicalTest(name, desc, url) {
  return { "@context": "https://schema.org", "@type": "MedicalTest", "name": name, "description": desc, "url": url };
}

function faqBlock(faqs) {
  return faqs.map(f => `<details class="faq"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("\n");
}
function relatedBlock(refs) {
  const links = (refs || []).map(findRef).filter(Boolean);
  if (!links.length) return "";
  return `<h2>Related tests &amp; packages</h2><div class="rel">${links.map(l => `<a href="${l.href}">${esc(l.label)}</a>`).join("")}</div>`;
}
// Plain guides on the clinic site that explain each result (16 December 2026).
const GUIDES = {
 "thyroid-profile-test-hyderabad": [
  [
   "/thyroid",
   "Thyroid problems: symptoms and what TSH means"
  ]
 ],
 "tsh-test-hyderabad": [
  [
   "/thyroid",
   "Thyroid problems: symptoms and what TSH means"
  ]
 ],
 "anti-tpo-test-hyderabad": [
  [
   "/thyroid",
   "Thyroid problems: symptoms and what TSH means"
  ]
 ],
 "dengue-test-hyderabad": [
  [
   "/dengue",
   "Dengue: warning signs and platelets"
  ]
 ],
 "malaria-test-hyderabad": [
  [
   "/tools/fever",
   "Fever: which test, on which day"
  ],
  [
   "/malaria",
   "Malaria: the test and the full course"
  ]
 ],
 "typhoid-widal-test-hyderabad": [
  [
   "/typhoid",
   "Typhoid: why a blood culture is better than Widal alone"
  ]
 ],
 "cbc-test-hyderabad": [
  [
   "/anaemia",
   "Anaemia: causes and how to raise haemoglobin"
  ],
  [
   "/tools/fib-4",
   "FIB-4 liver score"
  ]
 ],
 "ferritin-test-hyderabad": [
  [
   "/anaemia",
   "Anaemia: causes and how to raise haemoglobin"
  ]
 ],
 "thalassemia-hba2-test-hyderabad": [
  [
   "/anaemia",
   "Anaemia: causes and treatment"
  ]
 ],
 "serum-creatinine-test-hyderabad": [
  [
   "/creatinine",
   "What your creatinine number means"
  ],
  [
   "/tools/egfr",
   "eGFR calculator"
  ]
 ],
 "kidney-function-test-hyderabad": [
  [
   "/creatinine",
   "What your creatinine number means"
  ],
  [
   "/tools/egfr",
   "eGFR calculator"
  ]
 ],
 "blood-urea-test-hyderabad": [
  [
   "/creatinine",
   "What your creatinine number means"
  ]
 ],
 "uric-acid-test-hyderabad": [
  [
   "/uric-acid",
   "High uric acid and gout: who needs treatment"
  ]
 ],
 "urine-routine-test-hyderabad": [
  [
   "/urine-infection",
   "Urine infection: what pus cells mean"
  ]
 ],
 "urine-acr-test-hyderabad": [
  [
   "/diabetic-kidney-disease",
   "Diabetic kidney disease"
  ]
 ],
 "liver-function-test-hyderabad": [
  [
   "/jaundice",
   "Jaundice: causes and danger signs"
  ],
  [
   "/tools/fib-4",
   "FIB-4 liver score"
  ]
 ],
 "hba1c-test-hyderabad": [
  [
   "/tools/hba1c",
   "HbA1c to average sugar"
  ]
 ],
 "lipid-profile-test-hyderabad": [
  [
   "/tools/ldl-cholesterol",
   "LDL calculator and your target"
  ],
  [
   "/high-cholesterol",
   "High cholesterol: your target and food"
  ]
 ],
 "homa-ir-test-hyderabad": [
  [
   "/tools/homa-ir",
   "HOMA-IR: normal range and limits"
  ]
 ],
 "insulin-fasting-test-hyderabad": [
  [
   "/tools/homa-ir",
   "HOMA-IR: normal range and limits"
  ]
 ],
 "calcium-test-hyderabad": [
  [
   "/tools/corrected-calcium",
   "Corrected calcium calculator"
  ]
 ],
 "testosterone-test-hyderabad": [
  [
   "/pcos",
   "PCOS: how it is diagnosed"
  ]
 ],
 "amh-test-hyderabad": [
  [
   "/pcos",
   "PCOS: how it is diagnosed"
  ]
 ],
 "lh-test-hyderabad": [
  [
   "/pcos",
   "PCOS: how it is diagnosed"
  ]
 ],
 "prolactin-test-hyderabad": [
  [
   "/pcos",
   "PCOS: how it is diagnosed"
  ]
 ],
 "d-dimer-test-hyderabad": [
  [
   "/tools/wells-score",
   "Wells score for a clot in the leg or lung"
  ]
 ],
 "pt-inr-test-hyderabad": [
  [
   "/instructions/blood-thinners",
   "Living with a blood thinner"
  ]
 ],
 "vitamin-d-test-hyderabad": [
  [
   "/vitamin-d-deficiency",
   "Vitamin D: levels and how to take the sachet"
  ]
 ],
 "troponin-test-hyderabad": [
  [
   "/heart-attack",
   "Heart attack: signs and first steps"
  ]
 ],
 "ecg-test-hyderabad": [
  [
   "/heart-attack",
   "Heart attack: signs and first steps"
  ]
 ],
 "stool-routine-test-hyderabad": [
  [
   "/loose-motions",
   "Loose motions: what to do"
  ]
 ]
};
const guideNote = (slug) => GUIDES[slug] ? `<div class="note"><b>Understand your result:</b> ${GUIDES[slug].map(([u, t]) => `<a href="https://www.caspianhealthcare.in${u}">${esc(t)}</a>`).join(" · ")}</div>` : "";
function sideCard({ price, priceNote, waText, ekaLink, homeCollection, book, extLink, extLabel, priceLabel }) {
  const wa = `<a class="btn btn-wa" href="${waLink(waText)}" target="_blank" rel="noopener">\u{1F4AC} Book on WhatsApp</a>`;
  const eka = ekaLink ? `<a class="btn btn-blue" href="${ekaLink}" target="_blank" rel="noopener">Book cardiologist slot</a>` : "";
  const primary = extLink
    ? `<a class="btn btn-blue" href="${extLink}" target="_blank" rel="noopener">${esc(extLabel || "Book online")}</a>`
    : `<a class="btn btn-blue" href="${book || "/#all-tests"}">Book &amp; pay online</a>`;
  return `<aside class="side">
<div class="price-lbl">${esc(priceLabel || "Price")}</div>
<div class="price">${inr(price)}</div>
<div class="meta">${priceNote}</div>
${eka}${primary}${wa}
<a class="btn btn-line" href="tel:${PHONE_TEL}">\u{1F4DE} Call ${PHONE_DISPLAY}</a>
<div class="fine">${homeCollection === false ? "<span class=\"tick\">✓</span>Done at our centre, Vijay Nagar Colony, open 24/7" : "<span class=\"tick\">✓</span>Free home collection on orders above ₹500"}<br><span class="tick">✓</span>Pay securely online (UPI, cards) or at the centre<br><span class="tick">✓</span>Reports on WhatsApp<br><span class="tick">✓</span>Open 24/7, all days</div>
</aside>`;
}

/* ------------------------------------------------------------------ */
/* Page renderers                                                      */
/* ------------------------------------------------------------------ */

function commonFaqs(name, price, fasting, homeCollection) {
  const faqs = [
    [`How much does the ${name} cost in Hyderabad?`, `The ${name} costs ${inr(price)} at Caspian Diagnostic Centre, Vijay Nagar Colony, Hyderabad. There are no hidden charges, and home collection is free on orders above ₹500.`],
    ["Do I need to fast before this test?", fastingText(fasting)],
    ["When will I get my report?", "Most routine reports are delivered the same day or within 24 hours, directly on WhatsApp. Timing can vary for specialised tests, our team will tell you the expected time when you book."]
  ];
  if (homeCollection === false) {
    faqs.push(["Where is this done?", "At Caspian Diagnostic Centre, 10-3-761/8, Ahmed Plaza, Vijay Nagar Colony, Hyderabad 500057. We are open 24/7, walk in any time or book a slot on WhatsApp."]);
  } else {
    faqs.push(["Can I book home sample collection?", "Yes, our trained phlebotomists collect samples at your home across Hyderabad, free on orders above ₹500. Choose Home Collection when booking online, or message us on WhatsApp with your area and preferred time."]);
  }
  return faqs;
}

/**
 * WHO REVIEWS EACH PAGE, 9 October 2026, Dr Khizer's instruction: lab test and
 * package pages are reviewed by the consultant pathologist, Dr Raheel Raza.
 * Following the group rule that each speciality reviews its own pages, the
 * cardiac pages (ECG, 2D echo, Heart Health Check) are Dr Sayyed Muzammil AK's
 * and body composition is Dr Khizer's. The chest X-ray page has no named
 * reviewer until a radiologist is named. Credentials are printed exactly as
 * each doctor states them; no registration number or date is invented.
 */
const REVIEWERS = {
  pathology: { name: "Dr Raheel Raza", title: "MBBS, DCP (Gandhi), Consultant Pathologist" },
  cardiology: { name: "Dr Sayyed Muzammil AK", title: "Physician & Clinical Cardiologist (Non-Invasive)", url: "https://www.caspianhealthcare.in/doctors/dr-sayyed-muzammil" },
  obesity: { name: "Dr Khizer Hussain Junaidy", title: "Diabetologist & Bariatric Physician", url: "https://www.caspianhealthcare.in/doctors/dr-khizer-hussain-junaidy", sameAs: ["https://www.wikidata.org/wiki/Q142132746", "https://www.linkedin.com/in/drkhizerjunaidy/", "https://www.drkhizerjunaidy.com/"] },
};
const REVIEWER_BY_SLUG = {
  "ecg-test-hyderabad": "cardiology",
  "2d-echo-test-hyderabad": "cardiology",
  "heart-health-checkup-hyderabad": "cardiology",
  "body-composition": "obesity",
  "chest-x-ray-hyderabad": null,
};
function reviewerFor(slug) {
  const k = slug in REVIEWER_BY_SLUG ? REVIEWER_BY_SLUG[slug] : "pathology";
  return k ? REVIEWERS[k] : null;
}
function reviewedHtml(slug) {
  const r = reviewerFor(slug);
  if (!r) return "";
  const name = r.url ? `<a href="${r.url}">${esc(r.name)}</a>` : esc(r.name);
  return `<p class="reviewed" style="font-size:14px;color:#5b6b7a;margin-top:14px">Medically reviewed by ${name}, ${esc(r.title)}.</p>`;
}
function ldReviewed(slug, url, name) {
  const r = reviewerFor(slug);
  if (!r) return null;
  const who = { "@type": "Physician", name: r.name, jobTitle: r.title };
  if (r.url) who.url = r.url;
  if (r.sameAs) who.sameAs = r.sameAs;
  return { "@context": "https://schema.org", "@type": "MedicalWebPage", name, url, inLanguage: "en-IN", reviewedBy: who };
}

function renderPackage(p) {
  const url = `${BASE}/packages/${p.slug}`;
  const faqs = commonFaqs(p.name + " package", p.price, p.fasting, p.homeCollection).concat(p.faqExtra || []);
  const body = `<div class="grid"><div class="card">
${photoFig(p.photo)}<h2>About this package</h2>
${p.about.map(t => `<p>${esc(t)}</p>`).join("\n")}
<h2>What's included</h2>
<ul class="inc">${p.includes.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
<h2>Who is this for?</h2>
<ul>${p.idealFor.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
<h2>Preparation</h2>
<p>${esc(fastingText(p.fasting))}</p>
<div class="note">\u{1F4A1} Not sure if this is the right package? Message us on <a href="${waLink("Hi Caspian Diagnostic Centre, I need help choosing a health package.")}" target="_blank" rel="noopener">WhatsApp</a>, our team (led by practising doctors) will help you choose.</div>
<h2>Frequently asked questions</h2>
${faqBlock(faqs)}
${relatedBlock(p.related)}
${reviewedHtml(p.slug)}
</div>
${sideCard({ price: p.price, priceNote: p.tagline, waText: p.waText, ekaLink: p.ekaLink, homeCollection: p.homeCollection, book: bookHref(p.slug) })}</div>`;
  return pageShell({
    title: `${p.seoName || p.name} Price in Hyderabad: ${inr(p.price)} | Caspian Labs`,
    desc: p.desc,
    canonical: url,
    breadcrumbHtml: `<a href="/">Home</a> › <a href="/packages">Health Packages</a> › ${esc(p.name)}`,
    heroH1: `${p.name} in Hyderabad`,
    heroSub: `${p.tagline} · ${inr(p.price)} · Reports on WhatsApp`,
    bodyHtml: body, ogImage: photoUrl(p.photo),
    ld: [
      ldBreadcrumb([["Home", "/"], ["Health Packages", "/packages"], [p.name, "/packages/" + p.slug]]),
      ldProduct(p.name, p.desc, p.price, url),
      ldFaq(faqs),
      ldReviewed(p.slug, url, p.name)
    ].filter(Boolean)
  });
}

function renderTest(t) {
  const url = `${BASE}/tests/${t.slug}`;
  const faqs = commonFaqs(t.short + " test", t.price, t.fasting, t.homeCollection).concat(t.faqExtra || []);
  const body = `<div class="grid"><div class="card">
${photoFig(t.photo)}<h2>What does this test check?</h2>
${t.about.map(x => `<p>${esc(x)}</p>`).join("\n")}
${t.photo === "xray" ? `<p class="note">Need a different X-ray? <a href="/x-ray">See prices for all 63 X-rays</a>, from ₹350.</p>` : ""}
<h2>Test details</h2>
<table class="facts">
<tr><td>Price</td><td>${inr(t.price)}</td></tr>
<tr><td>Sample</td><td>${esc(t.sample)}</td></tr>
<tr><td>Fasting</td><td>${t.fasting === "yes" ? "Yes, 8–12 hours" : t.fasting === "no" ? "Not required" : t.fasting === "depends" ? "Depends on type, see FAQ" : "Sometimes, we'll confirm"}</td></tr>
<tr><td>Report</td><td>Same day / within 24 hours, on WhatsApp</td></tr>
<tr><td>${t.homeCollection === false ? "Where" : "Home collection"}</td><td>${t.homeCollection === false ? "At our centre, Vijay Nagar Colony, open 24/7" : "Available across Hyderabad, free on orders above ₹500"}</td></tr>
</table>
<h2>When should you take it?</h2>
<ul>${t.whoShould.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
<h2>Frequently asked questions</h2>
${faqBlock(faqs)}
${relatedBlock(t.related)}
${guideNote(t.slug)}
<div class="note"><b>Already have this report?</b> <a href="/read-my-report">Read it here</a>: upload the PDF or a photo and see each value against its usual range. Nothing leaves your phone.</div>
<div class="note">This page is for general information and is not a substitute for medical advice. Please discuss your reports with your doctor, you can consult our physicians at Caspian Healthcare.</div>
${reviewedHtml(t.slug)}
</div>
${sideCard({ price: t.price, priceNote: (t.homeCollection === false ? "At our centre · same-day report" : "Home collection available · same-day report"), waText: `Hi Caspian Diagnostic Centre, I'd like to book the ${t.name} (${inr(t.price)}).`, homeCollection: t.homeCollection, book: bookHref(t.slug), extLink: t.extLink, extLabel: t.extLabel })}</div>`;
  return pageShell({
    title: `${t.seoName || t.name} Price in Hyderabad: ${inr(t.price)} | Caspian Labs`,
    desc: t.desc,
    canonical: url,
    breadcrumbHtml: `<a href="/">Home</a> › <a href="/tests">All Tests</a> › ${esc(t.short)}`,
    heroH1: `${t.name} in Hyderabad`,
    heroSub: t.heroSub ? t.heroSub : t.extLink ? `${inr(t.price)} · 20-minute slot at our centre · Report explained on the spot` : `${inr(t.price)} · ${t.fasting === "yes" ? "Fasting required" : t.fasting === "no" ? "No fasting needed" : "Preparation varies"} · Same-day report on WhatsApp`,
    bodyHtml: body, ogImage: photoUrl(t.photo),
    ld: [
      ldBreadcrumb([["Home", "/"], ["All Tests", "/tests"], [t.short, "/tests/" + t.slug]]),
      ldMedicalTest(t.name, t.desc, url),
      ldProduct(t.name, t.desc, t.price, url),
      ldFaq(faqs),
      ldReviewed(t.slug, url, t.name)
    ].filter(Boolean)
  });
}

function renderHome() {
  const url = `${BASE}/${HOME_PAGE.slug}`;
  const faqs = [
    ["Is home sample collection really free?", "Home collection is free on orders of ₹500 or more. Below ₹500 a flat ₹100 visit charge applies, shown before you pay. Fasting plus post-meal sugar (FBS + PPBS) needs two visits, so the second visit is charged ₹100."],
    ["Which areas of Hyderabad do you cover?", "We collect from homes around our centre in Vijay Nagar Colony: Mehdipatnam, Masab Tank, Asif Nagar, Gudimalkapur, Attapur, Tolichowki, Lakdikapul, Nampally, Banjara Hills and nearby localities, and further across Hyderabad on request. Message us on WhatsApp with your area and we'll confirm your slot right away."],
    ["How do I prepare for a home visit?", "If your test needs fasting (8–12 hours for fasting sugar or lipid profile), book a morning slot and don't eat after dinner, water is fine. Keep your doctor's prescription handy if you have one. Our phlebotomist carries everything else."],
    ["When will I get my reports?", "Most routine reports are delivered the same day or within 24 hours, directly on WhatsApp, no need to visit the centre."],
    ["Is home collection safe and hygienic?", "Yes, our trained phlebotomists use sterile, single-use equipment for every visit, and samples are transported to our lab under proper conditions for processing."],
    ["Can I get an X-ray or CGM at home too?", "Yes. A portable chest X-ray at home (₹2,000) can be arranged through our partner radiology team for patients who can't travel, and CGM (continuous glucose monitor) sensors fitted at home at MRP with no application charge."]
  ];
  const popular = ["t:cbc-test-hyderabad", "t:hba1c-test-hyderabad", "t:tsh-test-hyderabad", "t:lipid-profile-test-hyderabad", "t:vitamin-d-test-hyderabad", "p:full-body-checkup-hyderabad", "p:comprehensive-diabetes-screening-hyderabad", "p:senior-citizen-health-checkup-hyderabad"];
  const body = `<div class="grid"><div class="card">
${photoFig("nurse", "Our nursing and phlebotomy team, Caspian, Vijay Nagar Colony")}<h2>Skip the travel, we come to you</h2>
<p>Caspian Diagnostic Centre offers professional blood-sample collection at your home, anywhere in our Hyderabad coverage area. A trained phlebotomist visits at a time that suits you, collects the sample using sterile single-use equipment, and your report arrives on WhatsApp, usually the same day.</p>
<p>Home collection is <b>free on orders of ₹500 or more</b> (₹100 per visit below that, always shown before you pay), and is especially useful for elders, busy families, new mothers and anyone recovering from illness.</p>
<h2>Areas we cover</h2>
<p>Our phlebotomists start from Vijay Nagar Colony, so the fastest slots are in <b>Mehdipatnam, Masab Tank, Asif Nagar, Gudimalkapur, Attapur, Tolichowki, Lakdikapul, Nampally, Banjara Hills, Humayun Nagar, Langar Houz and Karwan</b>. We also cover the rest of Hyderabad on request; send your area on WhatsApp and we will confirm the earliest visit.</p>
<h2>How it works</h2>
<ul>
<li><b>1. Book</b>: <a href="/?test=Complete%20Blood%20Count%20(CBC)#all-tests">book and pay online</a> and choose <em>Home collection</em>, or message us on WhatsApp / call ${PHONE_DISPLAY}.</li>
<li><b>2. We visit</b>: our phlebotomist arrives at your chosen time with everything needed.</li>
<li><b>3. Report on WhatsApp</b>: most reports the same day or within 24 hours.</li>
</ul>
<h2>Beyond blood tests</h2>
<p>We also bring imaging and monitoring home: a <a href="/tests/chest-x-ray-hyderabad">portable chest X-ray at home</a> (₹2,000, through our partner radiology team) for bedridden or elderly patients, and CGM (continuous glucose monitoring) sensors, FreeStyle Libre 2+ and Guardian IV, fitted at home at MRP with no application charge.</p>
<h2>Frequently asked questions</h2>
${faqBlock(faqs)}
<h2>Popular tests booked with home collection</h2>
<div class="rel">${popular.map(findRef).filter(Boolean).map(l => `<a href="${l.href}">${esc(l.label)}</a>`).join("")}</div>
</div>
${sideCard({ price: 0, priceNote: "", waText: "Hi Caspian Diagnostic Centre, I'd like to book home sample collection. My area is: ", homeCollection: true }).replace('<div class="price-lbl">Price</div>', '<div class="price-lbl">Home collection</div>').replace(`<div class="price">${inr(0)}</div>`, '<div class="price">FREE</div>').replace('<div class="meta"></div>', '<div class="meta">on orders above ₹500</div>')}</div>`;
  return pageShell({
    title: HOME_PAGE.title,
    desc: HOME_PAGE.desc,
    canonical: url,
    breadcrumbHtml: `<a href="/">Home</a> › Home Sample Collection`,
    heroH1: HOME_PAGE.h1,
    heroSub: "Free on orders above ₹500 · Trained phlebotomists · Reports on WhatsApp",
    bodyHtml: body, ogImage: photoUrl("nurse"),
    ld: [
      ldBreadcrumb([["Home", "/"], ["Home Sample Collection", "/" + HOME_PAGE.slug]]),
      ldFaq(faqs)
    ]
  });
}


function renderHub(kind) {
  const isTests = kind === "tests";
  const url = `${BASE}/${kind}`;
  const items = isTests ? TESTS : PACKAGES;
  const title = isTests ? "Blood Test Prices in Hyderabad: All Tests | Caspian Labs" : "Health Checkup Packages in Hyderabad with Prices | Caspian Labs";
  const desc = isTests
    ? "Blood test price list at Caspian Diagnostic Centre, Vijay Nagar Colony, Hyderabad: CBC ₹350, HbA1c ₹600, thyroid ₹470, lipid ₹650, vitamin D ₹1,350 and more. Open 24/7, home collection, book and pay online."
    : "Full body checkup ₹1,795, essential checkup ₹899, diabetes screening ₹899, heart health ₹999, senior citizen and women's packages. Caspian Diagnostic Centre, Hyderabad. Open 24/7, home collection, book online.";
  const li = items.map(x => `<li><a href="/${isTests ? "tests" : "packages"}/${x.slug}">${esc(x.name)}</a><div class="hp">${inr(x.price)}</div><div class="hs">${esc(isTests ? (x.fasting === "yes" ? "Fasting required" : x.fasting === "no" ? "No fasting" : "Preparation varies") : x.tagline)}</div></li>`).join("");
  const body = `<div class="card">
${photoFig(isTests ? "lab" : "team", isTests ? "Our laboratory in Vijay Nagar Colony" : "The Caspian team")}<p>${isTests ? "Every test below is done at our lab in Vijay Nagar Colony or collected from your home. Prices are the same online, at the centre and at home; the only extra is a ₹100 home-visit charge on orders below ₹500." : "Each package bundles the tests doctors ask for most often at a lower price than booking them one by one. Home collection is free on all packages above ₹500."} Tap a ${isTests ? "test" : "package"} for details, preparation and FAQs, then book and pay online in under a minute.</p>
<ul class="hub">${li}</ul>
${isTests ? `<p class="note" style="margin-top:18px">Looking for an X-ray? <a href="/x-ray">See prices for all 63 X-rays</a>, from ₹350 with a same-day radiologist report.</p>
<p class="note" style="margin-top:12px">Need a blood gas? <a href="/tests/abg-test-hyderabad">ABG or VBG at ₹999</a>, open 24/7, result in about 20 minutes on our own analyser.</p>
<p class="note" style="margin-top:12px">Before you book, read <a href="/blog/fasting-before-blood-test">fasting before a blood test, test by test</a> and <a href="/blog/what-does-hba1c-mean">what HbA1c means</a>.</p>` : `<h2>Tests before surgery</h2>
<p>The <a href="/packages/surgical-profile-hyderabad">Major Surgical Profile (₹2,500, report in 3 hours, 24/7)</a> covers the tests most surgeons ask for. See the list for your operation:</p>
<ul>${PREOP_SURGERIES.map(x => `<li><a href="/pre-op-tests/${x.slug}">${esc(x.title)}</a></li>`).join("")}</ul>`}
<p style="margin-top:18px">Looking for something not listed? Our full menu has 1,400+ tests. <a href="/#all-tests">Search all tests</a> or <a href="${waLink("Hi Caspian Diagnostic Centre, I'm looking for a test: ")}" target="_blank" rel="noopener">ask us on WhatsApp</a>.</p>
</div>`;
  const ld = [
    ldBreadcrumb([["Home", "/"], [isTests ? "All Tests" : "Health Packages", "/" + kind]]),
    { "@context": "https://schema.org", "@type": "ItemList", "name": isTests ? "Blood tests at Caspian Diagnostic Centre" : "Health checkup packages at Caspian Diagnostic Centre",
      "itemListElement": items.map((x, i) => ({ "@type": "ListItem", "position": i + 1, "name": x.name, "url": `${BASE}/${isTests ? "tests" : "packages"}/${x.slug}` })) }
  ];
  return pageShell({
    title, desc, canonical: url,
    breadcrumbHtml: `<a href="/">Home</a> › ${isTests ? "All Tests" : "Health Packages"}`,
    heroH1: isTests ? "Blood Tests and Prices in Hyderabad" : "Health Checkup Packages in Hyderabad",
    heroSub: isTests ? "Transparent prices · Open 24/7 · Free home collection above ₹500" : "Doctor-designed bundles · Reports on WhatsApp · Free home collection",
    bodyHtml: body, ld, ogImage: photoUrl(isTests ? "lab" : "team")
  });
}

function render404() {
  return pageShell({
    title: "Page not found | Caspian Labs",
    desc: "The page you were looking for could not be found.",
    canonical: BASE + "/",
    breadcrumbHtml: `<a href="/">Home</a>`,
    heroH1: "Page not found",
    heroSub: "The page you were looking for doesn't exist or has moved.",
    bodyHtml: `<div class="card"><p>Sorry, we couldn't find that page. It may have moved.</p><p><a href="/">Back to the homepage</a> · <a href="/tests">All tests and prices</a> · <a href="/packages">Health packages</a> · <a href="/home-sample-collection-hyderabad">Home collection</a></p></div>`,
    ld: []
  });
}

/* ------------------------------------------------------------------ */
/* Handler                                                             */
/* ------------------------------------------------------------------ */

export default function handler(req, res) {
  const { kind, slug } = req.query || {};
  let html = null;
  let status = 200;

  if (kind === "package") {
    const p = PACKAGES.find(x => x.slug === slug);
    html = p ? renderPackage(p) : null;
  } else if (kind === "test") {
    const t = TESTS.find(x => x.slug === slug);
    html = t ? renderTest(t) : null;
  } else if (kind === "home") {
    html = renderHome();
  } else if (kind === "tests" || kind === "packages") {
    html = renderHub(kind);
  }

  if (!html) { html = render404(); status = 404; }

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", status === 200 ? "public, s-maxage=3600, stale-while-revalidate=86400" : "no-store");
  res.status(status).send(html);
}

// Shared with /api/whatsapp-catalog (Meta catalog feed) so the feed prices from the same data as these pages.
export { PACKAGES, TESTS, BOOK_NAMES, fastingText };
