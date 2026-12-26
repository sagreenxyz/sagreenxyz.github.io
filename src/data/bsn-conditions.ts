// Conditions for the BSN checklist post. Items are separated by ";".
// Saved progress is keyed by area + group + condition name, so renaming an
// entry resets the ticks for that entry only.

export const aspects = [
	'Pathophysiology',
	'Causes and risk factors',
	'Signs and symptoms',
	'Labs and diagnostics',
	'Medications and treatment',
	'Nursing priorities',
	'Complications',
	'Patient teaching',
];

// What to look for under each aspect. Shown on a condition's page until its notes are written.
export const aspectPrompts: Record<string, string[]> = {
	Pathophysiology: [
		'What is it, and what are its types or stages?',
		'What goes wrong at the cell, organ and system level?',
		'How does that produce the symptoms?',
		'Is it acute or chronic, and how does it progress?',
	],
	'Causes and risk factors': [
		'What causes it?',
		'Which risk factors can be changed, and which cannot?',
		'Who gets it most often?',
		'How is it prevented or screened for?',
	],
	'Signs and symptoms': [
		'What are the early, late and classic findings?',
		'How does it look different in children, pregnancy or older adults?',
		'Which findings are red flags?',
	],
	'Labs and diagnostics': [
		'Which labs are abnormal, in which direction, and why?',
		'Which test confirms it?',
		'What nursing care is needed before and after testing?',
	],
	'Medications and treatment': [
		'Which drug classes are used, and how do they work?',
		'What do you check before giving each one?',
		'Which procedures, surgery or supportive therapy may be needed?',
	],
	'Nursing priorities': [
		'What do you assess and do first, and why?',
		'What do you monitor?',
		'What can be delegated, and what must the RN do?',
	],
	Complications: [
		'What can go wrong, and what is the first sign?',
		'What do you do right away?',
		'When do you call the provider or rapid response?',
	],
	'Patient teaching': [
		'What should the patient know about medications, diet and activity?',
		'Which symptoms should they report, and how urgently?',
		'What do they need at home after discharge?',
	],
};

const raw: Record<string, Record<string, string>> = {
	'Adult health (med-surg)': {
		'Cardiovascular: coronary and pump':
			'Hypertension; Hypertensive crisis; Hyperlipidemia; Coronary artery disease; Stable angina; Unstable angina; NSTEMI; STEMI; Left-sided heart failure; Right-sided heart failure; Pulmonary edema; Cardiomyopathy; Atherosclerosis; Resistant hypertension; Acute decompensated heart failure; Sudden cardiac death',
		'Cardiovascular: rhythm':
			'Atrial fibrillation; Atrial flutter; Supraventricular tachycardia (SVT); Bradycardia; Heart blocks; Ventricular tachycardia; Ventricular fibrillation; Asystole; Pulseless electrical activity (PEA)',
		'Cardiovascular: valve and inflammatory':
			'Aortic stenosis; Aortic regurgitation; Mitral stenosis; Mitral regurgitation; Endocarditis; Myocarditis; Pericarditis; Cardiac tamponade; Rheumatic heart disease; Constrictive pericarditis; Tricuspid valve disease; Pulmonic valve disease',
		'Cardiovascular: vascular':
			"Peripheral artery disease; Chronic venous insufficiency; Venous ulcers; Arterial ulcers; Deep vein thrombosis (DVT); Aortic aneurysm; Aortic dissection; Raynaud's phenomenon; Buerger's disease; Varicose veins; Acute arterial ischemia",
		'Respiratory: upper airway':
			'Rhinitis; Sinusitis; Pharyngitis; Epistaxis; Obstructive sleep apnea; Laryngeal cancer; Common cold (acute viral rhinopharyngitis); Laryngitis; Deviated septum; Nasal fracture; Nasal and sinus obstruction; Head and neck cancer',
		'Respiratory: obstructive':
			'Asthma; Status asthmaticus; COPD: emphysema; COPD: chronic bronchitis; Bronchiectasis',
		'Respiratory: infectious':
			'Influenza; COVID-19; Pneumonia; Tuberculosis; Lung abscess; Fungal lung infections; Acute bronchitis; Atypical mycobacterial infection',
		'Respiratory: pleural, vascular and other':
			'Atelectasis; Pleural effusion; Empyema; Pneumothorax; Tension pneumothorax; Hemothorax; Flail chest; Pulmonary embolism; Pulmonary hypertension; Cor pulmonale; Pulmonary fibrosis; Lung cancer; Pleurisy; Rib fractures; Sarcoidosis; Environmental lung diseases',
		'Neurologic: vascular and acute':
			'Transient ischemic attack (TIA); Ischemic stroke; Hemorrhagic stroke; Subarachnoid hemorrhage; Cerebral aneurysm; Concussion; Traumatic brain injury; Epidural hematoma; Subdural hematoma; Increased intracranial pressure; Brain tumor',
		'Neurologic: spinal':
			'Spinal cord injury; Autonomic dysreflexia; Herniated disc; Cauda equina syndrome; Spinal shock; Incomplete spinal cord syndromes; Neurogenic bladder and bowel; Spinal cord tumors',
		'Neurologic: chronic and degenerative':
			"Epilepsy and seizures; Migraine; Parkinson's disease; Multiple sclerosis; Amyotrophic lateral sclerosis (ALS); Myasthenia gravis; Huntington's disease; Alzheimer's disease; Other dementias; Cluster headache; Tension-type headache; Restless legs syndrome; Status epilepticus; Narcolepsy; Cholinergic crisis",
		'Neurologic: infectious and peripheral':
			"Meningitis; Encephalitis; Guillain-Barré syndrome; Bell's palsy; Trigeminal neuralgia; Peripheral neuropathy; Chronic inflammatory demyelinating polyneuropathy (CIDP); Tetanus",
		'Endocrine: diabetes':
			'Type 1 diabetes; Type 2 diabetes; Hypoglycemia; Diabetic ketoacidosis (DKA); Hyperosmolar hyperglycemic state (HHS); Diabetic neuropathy; Diabetic nephropathy; Diabetic retinopathy; Diabetic foot ulcers',
		'Endocrine: thyroid and parathyroid':
			"Hypothyroidism; Myxedema coma; Hyperthyroidism; Graves' disease; Thyroid storm; Thyroid cancer; Hypoparathyroidism; Hyperparathyroidism; Goiter; Thyroiditis; Multiple endocrine neoplasia (MEN)",
		'Endocrine: adrenal, pituitary and metabolic':
			"Cushing's syndrome; Addison's disease; Adrenal crisis; Pheochromocytoma; Hyperaldosteronism; Acromegaly; SIADH; Diabetes insipidus; Obesity; Metabolic syndrome",
		'Renal and urinary':
			'Cystitis; Pyelonephritis; Urosepsis; Kidney stones; Hydronephrosis; Glomerulonephritis; Nephrotic syndrome; Polycystic kidney disease; Acute kidney injury; Chronic kidney disease; End-stage renal disease; Urinary incontinence; Urinary retention; Bladder cancer; Kidney cancer; Urethritis; Interstitial cystitis (bladder pain syndrome); Urinary tract obstruction; Renal trauma; Renal vascular problems; Overactive bladder',
		'GI: upper':
			"GERD; Hiatal hernia; Barrett's esophagus; Achalasia; Gastritis; Peptic ulcer disease; Upper GI bleed; Dumping syndrome; Esophageal cancer; Gastric cancer; Nausea and vomiting; Oral inflammation and infections; Oral cancer; Esophagitis",
		'GI: lower':
			"Irritable bowel syndrome; Crohn's disease; Ulcerative colitis; Celiac disease; Diverticulitis; Appendicitis; Peritonitis; Lower GI bleed; Bowel obstruction; Paralytic ileus; Abdominal and inguinal hernias; Hemorrhoids; Colorectal cancer; Acute abdominal pain; Chronic abdominal pain; Diarrhea; Constipation; Fecal incontinence; Intestinal fistulas; Malabsorption syndrome; Lactase deficiency; Short bowel syndrome; Anal fissure; Anal abscess; Anal fistula; Anal cancer; Pilonidal sinus",
		'GI: liver, gallbladder, pancreas and nutrition':
			'Viral hepatitis (A through E); Fatty liver disease; Cirrhosis; Ascites; Esophageal varices; Hepatic encephalopathy; Liver cancer; Gallstones; Cholecystitis; Acute pancreatitis; Chronic pancreatitis; Pancreatic cancer; Malnutrition; Refeeding syndrome; Drug- and chemical-induced liver disease',
		Musculoskeletal:
			"Sprains and strains; Rotator cuff injury; Carpal tunnel syndrome; Low back pain; Fractures; Hip fracture; Compartment syndrome; Fat embolism syndrome; Amputation; Osteoarthritis; Osteoporosis; Gout; Osteomyelitis; Paget's disease of bone; Bone cancer; Fibromyalgia; Osteomalacia; Spinal stenosis; Neck pain; Common foot problems; Septic arthritis; Ankylosing spondylitis; Psoriatic arthritis; Reactive arthritis; Polymyositis and dermatomyositis; Myofascial pain syndrome; Systemic exertion intolerance disease",
		'Hematologic: anemias':
			'Iron deficiency anemia; B12 deficiency (pernicious) anemia; Folate deficiency anemia; Aplastic anemia; Hemolytic anemia; Anemia of chronic disease; Sickle cell disease and crisis; Thalassemia; Blood-loss anemia',
		'Hematologic: bleeding, clotting and other':
			'Polycythemia vera; Hemophilia; Von Willebrand disease; Immune thrombocytopenia (ITP); Thrombotic thrombocytopenic purpura (TTP); Heparin-induced thrombocytopenia (HIT); Disseminated intravascular coagulation (DIC); Neutropenia; Transfusion reactions; Hemochromatosis; Myelodysplastic syndrome; Spleen disorders',
		'Oncologic: cancers':
			'Acute leukemias; Chronic leukemias; Hodgkin lymphoma; Non-Hodgkin lymphoma; Multiple myeloma; Breast cancer; Prostate cancer',
		'Oncologic: emergencies':
			'Tumor lysis syndrome; Superior vena cava syndrome; Malignant spinal cord compression; Hypercalcemia of malignancy; Febrile neutropenia; Chemotherapy extravasation',
		Immune:
			"Allergic reactions; Anaphylaxis; Latex allergy; Systemic lupus erythematosus; Rheumatoid arthritis; Scleroderma; Sjögren's syndrome; Transplant rejection; Graft-versus-host disease; Autoimmune disorders; Immunodeficiency disorders",
		Infectious:
			'HIV/AIDS; Opportunistic infections; Mononucleosis; Lyme disease; MRSA; VRE; C. difficile infection; Catheter-associated UTI (CAUTI); Central line infection (CLABSI); Ventilator-associated pneumonia (VAP); Malaria; Protozoal infections; Parasitic worm (helminth) infections',
		Skin: 'Pressure injuries; Burns; Cellulitis; Shingles; Psoriasis; Eczema; Contact dermatitis; Impetigo; Scabies; Fungal skin infections; Stevens-Johnson syndrome; Necrotizing fasciitis; Basal cell carcinoma; Squamous cell carcinoma; Melanoma; Herpes simplex; Plantar warts; Keloids; Angiomas; Alopecia; Vitiligo; Keratosis (actinic and seborrheic); Nevi (moles)',
		'Eyes and ears':
			"Cataracts; Open-angle glaucoma; Angle-closure glaucoma; Macular degeneration; Retinal detachment; Conjunctivitis; Hearing loss; Otitis media; Ménière's disease; Vertigo; Refractive errors; Corneal abrasion; Eye trauma; Strabismus; Blepharitis; Hordeolum (stye); Uveitis; Eye tumors; Otitis externa; Otosclerosis; Presbycusis; Cerumen impaction; Foreign body in the ear",
		'Eyes, ears and skin: findings to recognize':
			'Diplopia; Photophobia; Ptosis; Exophthalmos; Tinnitus; Jaundice; Cyanosis; Erythema; Petechiae; Ecchymosis; Hematoma; Skin tenting',
		'Pain, inflammation and healing':
			'Acute pain; Nociceptive pain; Neuropathic pain; Acute inflammation; Chronic inflammation; Fever; Impaired wound healing',
		'Reproductive: female':
			'Endometriosis; Polycystic ovary syndrome (PCOS); Uterine fibroids; Pelvic inflammatory disease; Pelvic organ prolapse; Menopause; Cervical cancer; Ovarian cancer; Endometrial cancer',
		'Reproductive: male':
			'Benign prostatic hyperplasia (BPH); Prostatitis; Epididymitis; Testicular torsion; Testicular cancer; Erectile dysfunction; Penile cancer; Hydrocele; Hypogonadism; Male infertility',
		'Sexually transmitted infections':
			'Chlamydia; Gonorrhea; Syphilis; Genital herpes; HPV; Trichomoniasis',
		'Fluids and electrolytes':
			'Fluid volume deficit; Fluid volume excess; Third spacing; Hyponatremia; Hypernatremia; Hypokalemia; Hyperkalemia; Hypocalcemia; Hypercalcemia; Hypomagnesemia; Hypermagnesemia; Hypophosphatemia; Hyperphosphatemia',
		'Acid-base':
			'Metabolic acidosis; Metabolic alkalosis; Respiratory acidosis; Respiratory alkalosis',
		Perioperative:
			'Malignant hyperthermia; Postoperative hemorrhage; Postoperative atelectasis; Postoperative ileus; Surgical site infection; Wound dehiscence; Evisceration; Emergence delirium; Postoperative temperature problems; Postoperative urinary retention; Postoperative nausea and vomiting',
	},
	'Critical care and emergency': {
		Shock: 'Hypovolemic shock; Cardiogenic shock; Septic shock; Anaphylactic shock; Neurogenic shock; Obstructive shock',
		'Organ failure':
			'Sepsis; Acute respiratory distress syndrome (ARDS); Acute respiratory failure; Multiple organ dysfunction syndrome; Acute liver failure',
		Emergencies:
			'Cardiac arrest; Polytrauma; Abdominal trauma; Rhabdomyolysis; Poisoning; Drug overdose; Heat stroke; Hypothermia; Frostbite; Drowning; Bites and stings; Salicylate (aspirin) toxicity',
	},
	'Maternal-newborn': {
		'Early pregnancy':
			'Hyperemesis gravidarum; Miscarriage; Ectopic pregnancy; Molar pregnancy; Cervical insufficiency',
		'Later pregnancy':
			'Gestational hypertension; Preeclampsia; Eclampsia; HELLP syndrome; Gestational diabetes; Placenta previa; Placental abruption; Placenta accreta; Rh incompatibility; TORCH infections; Group B strep; Multiple gestation',
		Labor: 'Preterm labor; Prelabor rupture of membranes; Labor dystocia; Shoulder dystocia; Umbilical cord prolapse; Uterine rupture; Amniotic fluid embolism; Chorioamnionitis',
		Postpartum:
			'Postpartum hemorrhage; Uterine atony; Endometritis; Mastitis; Postpartum thromboembolism; Postpartum depression; Postpartum psychosis',
		Newborn:
			'Prematurity; Neonatal respiratory distress syndrome; Transient tachypnea of the newborn; Meconium aspiration; Newborn jaundice; Kernicterus; Neonatal hypoglycemia; Cold stress; Neonatal sepsis; Necrotizing enterocolitis; Neonatal abstinence syndrome; Fetal alcohol spectrum disorders',
	},
	Pediatrics: {
		Respiratory:
			'Bronchiolitis (RSV); Croup; Epiglottitis; Childhood asthma; Cystic fibrosis; Foreign body aspiration; Tonsillitis',
		Cardiac:
			'Ventricular septal defect; Atrial septal defect; Patent ductus arteriosus; Coarctation of the aorta; Tetralogy of Fallot; Transposition of the great arteries; Kawasaki disease; Rheumatic fever',
		'Gastrointestinal':
			"Cleft lip and palate; Tracheoesophageal fistula; Pyloric stenosis; Intussusception; Hirschsprung's disease; Gastroenteritis; Dehydration",
		'Neurologic and developmental':
			'Spina bifida; Hydrocephalus; Cerebral palsy; Febrile seizures; Reye syndrome; Down syndrome; Autism spectrum disorder; ADHD',
		Musculoskeletal:
			'Developmental dysplasia of the hip; Clubfoot; Scoliosis; Legg-Calvé-Perthes disease; Slipped capital femoral epiphysis; Juvenile idiopathic arthritis; Muscular dystrophy; Osteogenesis imperfecta',
		'Genitourinary and renal':
			'Hypospadias; Cryptorchidism; Vesicoureteral reflux; Enuresis; Hemolytic uremic syndrome; Childhood nephrotic syndrome',
		Cancer: 'Acute lymphoblastic leukemia (ALL); Wilms tumor; Neuroblastoma; Retinoblastoma; Osteosarcoma',
		'Infectious and communicable':
			'Measles; Mumps; Rubella; Chickenpox; Pertussis; Fifth disease; Hand, foot and mouth disease; Scarlet fever; Head lice; Pinworms',
		'Metabolic, safety and other':
			'Phenylketonuria (PKU); Lead poisoning; Failure to thrive; Sudden infant death syndrome (SIDS); Child abuse and neglect',
	},
	'Mental health': {
		Mood: 'Major depressive disorder; Persistent depressive disorder; Bipolar I disorder; Bipolar II disorder; Seasonal depression; Suicide risk',
		'Anxiety and trauma':
			'Generalized anxiety disorder; Panic disorder; Phobias; Obsessive-compulsive disorder; Acute stress disorder; PTSD; Dissociative disorders',
		Psychotic: 'Schizophrenia; Schizoaffective disorder; Delusional disorder',
		Personality:
			'Borderline personality disorder; Antisocial personality disorder; Narcissistic personality disorder; Paranoid personality disorder; Other personality disorders',
		Eating: 'Anorexia nervosa; Bulimia nervosa; Binge eating disorder',
		'Substance use':
			'Alcohol use disorder; Alcohol withdrawal; Delirium tremens; Wernicke-Korsakoff syndrome; Opioid use disorder; Opioid withdrawal; Stimulant use disorder; Sedative use disorder and withdrawal',
		'Medication-related emergencies and effects':
			'Serotonin syndrome; Neuroleptic malignant syndrome; Lithium toxicity; Extrapyramidal symptoms; Tardive dyskinesia',
		Other: 'Somatic symptom disorder; Conduct disorder; Insomnia; Grief; Intimate partner violence',
	},
	'Older adult and community health': {
		Geriatric:
			'Delirium; Dementia care; Depression in older adults; Falls; Frailty; Polypharmacy; Incontinence in older adults; Elder abuse',
		Community:
			'Vaccine-preventable diseases; Disease outbreaks; Foodborne illness; Environmental exposures; Disaster-related illness and injury; Bioterrorism agents',
		'End of life':
			'Chronic pain; Dyspnea at end of life; Cachexia; Palliative care needs; Hospice care needs',
	},
};

// Conditions from each course's study guide and chapter topics, for the course tag and filter.
// Names must match the list above; the build fails if one doesn't.
const courseLists: Record<string, string[]> = {
	D444: [
		"Cataracts; Open-angle glaucoma; Angle-closure glaucoma; Macular degeneration; Retinal detachment; Conjunctivitis; Hearing loss; Otitis media; Ménière's disease; Vertigo; Diabetic retinopathy",
		"Epilepsy and seizures; Migraine; Parkinson's disease; Multiple sclerosis; Amyotrophic lateral sclerosis (ALS); Myasthenia gravis; Huntington's disease",
		"Shingles; Melanoma; Basal cell carcinoma; Squamous cell carcinoma; Pressure injuries; Bites and stings",
		"Fluid volume deficit; Fluid volume excess; Third spacing; Hyponatremia; Hypernatremia; Hypokalemia; Hyperkalemia; Hypocalcemia; Hypercalcemia; Hypomagnesemia; Hypermagnesemia; Hypophosphatemia; Hyperphosphatemia; Metabolic acidosis; Metabolic alkalosis; Respiratory acidosis; Respiratory alkalosis",
		"Rhinitis; Sinusitis; Pharyngitis; Epistaxis; Laryngeal cancer; Influenza; COVID-19; Pneumonia; Tuberculosis; Lung abscess; Fungal lung infections; Pertussis; Asthma; COPD: emphysema; COPD: chronic bronchitis; Bronchiectasis; Cystic fibrosis",
		"Atelectasis; Pleural effusion; Pneumothorax; Flail chest; Pulmonary edema; Pulmonary embolism; Pulmonary hypertension; Cor pulmonale; Pulmonary fibrosis; Lung cancer",
		"GERD; Hiatal hernia; Achalasia; Gastritis; Peptic ulcer disease; Upper GI bleed; Esophageal cancer; Gastric cancer; Foodborne illness",
		"Irritable bowel syndrome; Crohn's disease; Ulcerative colitis; Celiac disease; Appendicitis; Peritonitis; Gastroenteritis; Bowel obstruction; Abdominal and inguinal hernias; Hemorrhoids; Colorectal cancer; Abdominal trauma",
		"Viral hepatitis (A through E); Cirrhosis; Esophageal varices; Acute liver failure; Liver cancer; Gallstones; Cholecystitis; Acute pancreatitis; Chronic pancreatitis; Pancreatic cancer",
		"Benign prostatic hyperplasia (BPH); Prostatitis; Epididymitis; Erectile dysfunction; Prostate cancer; Testicular cancer",
		"Chronic pain; Gout; Allergic reactions; Latex allergy; Transplant rejection; HIV/AIDS; Vaccine-preventable diseases",
		"Varicose veins; Common cold (acute viral rhinopharyngitis); Laryngitis; Deviated septum; Nasal fracture; Nasal and sinus obstruction; Head and neck cancer; Acute bronchitis",
		"Atypical mycobacterial infection; Pleurisy; Rib fractures; Sarcoidosis; Environmental lung diseases; Cluster headache; Tension-type headache; Restless legs syndrome",
		"Nausea and vomiting; Oral inflammation and infections; Oral cancer; Esophagitis; Acute abdominal pain; Chronic abdominal pain; Diarrhea; Constipation",
		"Fecal incontinence; Intestinal fistulas; Malabsorption syndrome; Lactase deficiency; Short bowel syndrome; Anal fissure; Anal abscess; Anal fistula",
		"Anal cancer; Pilonidal sinus; Drug- and chemical-induced liver disease; Autoimmune disorders; Immunodeficiency disorders; Malaria; Protozoal infections; Parasitic worm (helminth) infections",
		"Herpes simplex; Plantar warts; Keloids; Angiomas; Alopecia; Vitiligo; Keratosis (actinic and seborrheic); Nevi (moles)",
		"Refractive errors; Corneal abrasion; Eye trauma; Strabismus; Blepharitis; Hordeolum (stye); Uveitis; Eye tumors",
		"Otitis externa; Otosclerosis; Presbycusis; Cerumen impaction; Foreign body in the ear; Diplopia; Photophobia; Ptosis",
		"Exophthalmos; Tinnitus; Jaundice; Cyanosis; Erythema; Petechiae; Ecchymosis; Hematoma",
		"Skin tenting; Acute pain; Nociceptive pain; Neuropathic pain; Acute inflammation; Chronic inflammation; Fever; Impaired wound healing",
		"Penile cancer; Hydrocele; Hypogonadism; Male infertility; Salicylate (aspirin) toxicity",
		"Diverticulitis; Anaphylaxis",
	],
	D446: [
		"Malignant hyperthermia; Postoperative hemorrhage; Postoperative atelectasis; Postoperative ileus; Surgical site infection; Wound dehiscence; Evisceration",
		"Hypertension; Hypertensive crisis; Hyperlipidemia; Coronary artery disease; Stable angina; Unstable angina; NSTEMI; STEMI; Left-sided heart failure; Right-sided heart failure; Cardiomyopathy",
		"Aortic stenosis; Aortic regurgitation; Mitral stenosis; Mitral regurgitation; Endocarditis; Myocarditis; Pericarditis; Cardiac tamponade; Rheumatic heart disease; Rheumatic fever",
		"Peripheral artery disease; Chronic venous insufficiency; Deep vein thrombosis (DVT); Aortic aneurysm; Aortic dissection; Raynaud's phenomenon; Buerger's disease; Varicose veins",
		"Type 1 diabetes; Type 2 diabetes; Hypoglycemia; Diabetic ketoacidosis (DKA); Hyperosmolar hyperglycemic state (HHS); Diabetic neuropathy; Diabetic nephropathy; Diabetic retinopathy; Diabetic foot ulcers",
		"Hypothyroidism; Myxedema coma; Hyperthyroidism; Graves' disease; Thyroid storm; Thyroid cancer; Hypoparathyroidism; Hyperparathyroidism",
		"Cushing's syndrome; Addison's disease; Adrenal crisis; Pheochromocytoma; Hyperaldosteronism; Acromegaly; SIADH; Diabetes insipidus",
		"Iron deficiency anemia; B12 deficiency (pernicious) anemia; Folate deficiency anemia; Aplastic anemia; Hemolytic anemia; Anemia of chronic disease; Sickle cell disease and crisis; Thalassemia",
		"Polycythemia vera; Hemophilia; Von Willebrand disease; Immune thrombocytopenia (ITP); Thrombotic thrombocytopenic purpura (TTP); Heparin-induced thrombocytopenia (HIT); Disseminated intravascular coagulation (DIC); Neutropenia; Transfusion reactions",
		"Acute leukemias; Chronic leukemias; Hodgkin lymphoma; Non-Hodgkin lymphoma; Multiple myeloma",
		"Tumor lysis syndrome; Superior vena cava syndrome; Malignant spinal cord compression; Hypercalcemia of malignancy; Febrile neutropenia",
		"Sprains and strains; Rotator cuff injury; Carpal tunnel syndrome; Low back pain; Fractures; Hip fracture; Compartment syndrome; Fat embolism syndrome; Amputation; Osteoarthritis; Osteoporosis; Gout; Osteomyelitis; Paget's disease of bone; Bone cancer; Fibromyalgia; Muscular dystrophy",
		"Rheumatoid arthritis; Systemic lupus erythematosus; Scleroderma; Sjögren's syndrome; Lyme disease",
		"Acute pain; Chronic pain; Nociceptive pain; Neuropathic pain; Salicylate (aspirin) toxicity",
		"Transient ischemic attack (TIA); Ischemic stroke; Hemorrhagic stroke; Epilepsy and seizures; Migraine; Cluster headache; Tension-type headache; Restless legs syndrome",
		"Parkinson's disease; Multiple sclerosis; Amyotrophic lateral sclerosis (ALS); Myasthenia gravis; Huntington's disease; Alzheimer's disease; Other dementias; Dementia care; Delirium; ADHD",
		"Spinal cord injury; Autonomic dysreflexia; Neurogenic shock; Herniated disc; Guillain-Barré syndrome; Bell's palsy; Trigeminal neuralgia",
		"Cystitis; Pyelonephritis; Catheter-associated UTI (CAUTI); Kidney stones; Glomerulonephritis; Nephrotic syndrome; Polycystic kidney disease; Acute kidney injury; Chronic kidney disease; End-stage renal disease; Urinary incontinence; Urinary retention; Bladder cancer; Kidney cancer",
		"Atherosclerosis; Resistant hypertension; Acute decompensated heart failure; Sudden cardiac death; Constrictive pericarditis; Tricuspid valve disease; Pulmonic valve disease; Acute arterial ischemia",
		"Spinal shock; Incomplete spinal cord syndromes; Neurogenic bladder and bowel; Spinal cord tumors; Status epilepticus; Narcolepsy; Cholinergic crisis; Chronic inflammatory demyelinating polyneuropathy (CIDP)",
		"Tetanus; Goiter; Thyroiditis; Multiple endocrine neoplasia (MEN); Urethritis; Interstitial cystitis (bladder pain syndrome); Urinary tract obstruction; Renal trauma",
		"Renal vascular problems; Overactive bladder; Osteomalacia; Spinal stenosis; Neck pain; Common foot problems; Septic arthritis; Ankylosing spondylitis",
		"Psoriatic arthritis; Reactive arthritis; Polymyositis and dermatomyositis; Myofascial pain syndrome; Systemic exertion intolerance disease; Blood-loss anemia; Hemochromatosis; Myelodysplastic syndrome",
		"Spleen disorders; Chemotherapy extravasation; Emergence delirium; Postoperative temperature problems; Postoperative urinary retention; Postoperative nausea and vomiting",
	],
};

const coursesFor = new Map<string, string[]>();
for (const [course, rows] of Object.entries(courseLists)) {
	for (const name of rows.join(';').split(';').map((n) => n.trim())) {
		coursesFor.set(name, [...(coursesFor.get(name) ?? []), course]);
	}
}

const slug = (s: string) =>
	s
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

export const areas = Object.entries(raw).map(([name, groups]) => ({
	name,
	id: slug(name),
	groups: Object.entries(groups).map(([group, items]) => ({
		name: group,
		conditions: items.split(';').map((c) => ({
			name: c.trim(),
			slug: slug(c),
			id: [name, group, c].map(slug).join('/'),
			courses: coursesFor.get(c.trim()) ?? [],
		})),
	})),
}));

export const everyCondition = areas.flatMap((a) => a.groups.flatMap((g) => g.conditions));
export const total = everyCondition.length;

const courseNames: Record<string, string> = {
	D444: 'Adult Health I',
	D446: 'Adult Health II',
};

export const courses = Object.keys(courseLists).map((code) => ({
	code,
	name: courseNames[code] ?? code,
	total: everyCondition.filter((c) => c.courses.includes(code)).length,
}));

const known = new Set(everyCondition.map((c) => c.name));
const unknown = [...coursesFor.keys()].filter((name) => !known.has(name));
if (unknown.length) throw new Error(`Course list names not in the checklist: ${unknown.join(', ')}`);

// Each condition's page address comes from its name, so names must stay unique.
const slugs = everyCondition.map((c) => c.slug);
const repeated = slugs.filter((s, i) => slugs.indexOf(s) !== i);
if (repeated.length) throw new Error(`Two conditions share a page address: ${repeated.join(', ')}`);
