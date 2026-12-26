// Foundations: concepts to learn before the conditions that depend on them.
// Each stage is in study order. Every entry says how the concept connects, and
// that line appears on the condition's own page. To add another foundation, write
// a blog post with `foundation: <slug>` in its frontmatter and list it here.
import { everyCondition } from './bsn-conditions';

type Stage = { name: string; leads: Record<string, string> };
type Foundation = { slug: string; title: string; href: string; summary: string; stages: Stage[] };

// In suggested study order.
const list: Foundation[] = [
	{
		slug: 'fluid-electrolyte-acid-base',
		title: "Fluid, electrolyte and acid-base balance",
		href: '/blog/fluid-electrolyte-acid-base/',
		summary: "Fluid shifts, sodium, potassium, calcium, magnesium, phosphate and blood gases.",
		stages: [
			{
				name: "Fluid balance",
				leads: {
					"Fluid volume deficit": "Water and sodium leave the vessels, so there is less volume to perfuse organs.",
					"Fluid volume excess": "The body holds more sodium and water than it can use, and it leaks into tissue.",
					"Third spacing": "Fluid moves into a space where it can’t circulate, so weight is up while vessels are dry.",
					"Dehydration": "Children have more water for their size and lose it faster than adults.",
				},
			},
			{
				name: "Electrolytes",
				leads: {
					"Hyponatremia": "Water moves into brain cells and they swell.",
					"Hypernatremia": "Water leaves brain cells and they shrink.",
					"Hypokalemia": "Low potassium weakens muscle and makes the heart irritable.",
					"Hyperkalemia": "High potassium slows conduction and can stop the heart.",
					"Hypocalcemia": "Low calcium makes nerves and muscles fire too easily.",
					"Hypercalcemia": "High calcium quiets nerves and muscles.",
					"Hypomagnesemia": "Low magnesium excites nerves and makes low potassium hard to correct.",
					"Hypermagnesemia": "High magnesium depresses reflexes, breathing and blood pressure.",
					"Hypophosphatemia": "Low phosphate starves cells of energy, including breathing muscles.",
					"Hyperphosphatemia": "High phosphate binds calcium, so calcium falls.",
				},
			},
			{
				name: "Acid-base",
				leads: {
					"Metabolic acidosis": "Acid builds up or bicarbonate is lost. The lungs respond by breathing faster.",
					"Metabolic alkalosis": "Acid is lost or base is gained. The lungs respond by breathing slower.",
					"Respiratory acidosis": "Carbon dioxide is retained, which adds acid.",
					"Respiratory alkalosis": "Carbon dioxide is blown off, which removes acid.",
				},
			},
			{
				name: "GI and liver losses",
				leads: {
					"Nausea and vomiting": "Losing stomach acid and potassium leads to metabolic alkalosis and low volume.",
					"Diarrhea": "Losing bicarbonate and potassium leads to metabolic acidosis and low volume.",
					"Bowel obstruction": "Fluid pools in the bowel, so the vessels lose volume.",
					"Acute pancreatitis": "Fluid shifts into the abdomen, and calcium can fall.",
					"Cirrhosis": "Low albumin and high portal pressure push fluid out of the vessels.",
					"Ascites": "Fluid is trapped in the abdomen while the kidneys keep holding sodium.",
					"Pyloric stenosis": "Repeated vomiting causes low chloride, low potassium and metabolic alkalosis.",
					"Refeeding syndrome": "Insulin drives phosphate, potassium and magnesium into cells.",
				},
			},
			{
				name: "Hormones",
				leads: {
					"SIADH": "Too much ADH holds water, which dilutes sodium.",
					"Diabetes insipidus": "Too little ADH effect wastes water, which concentrates sodium.",
					"Diabetic ketoacidosis (DKA)": "Glucose pulls water out, ketones add acid, and total body potassium is low.",
					"Hyperosmolar hyperglycemic state (HHS)": "Very high glucose causes severe water loss with little or no ketoacidosis.",
					"Addison's disease": "Low aldosterone loses sodium and water and holds potassium.",
					"Adrenal crisis": "Sudden steroid lack causes low volume, low sodium and high potassium.",
					"Cushing's syndrome": "Excess cortisol holds sodium and water and wastes potassium.",
					"Hyperaldosteronism": "Excess aldosterone holds sodium and wastes potassium.",
					"Hypoparathyroidism": "Low parathyroid hormone lowers calcium and raises phosphate.",
					"Hyperparathyroidism": "High parathyroid hormone pulls calcium out of bone.",
				},
			},
			{
				name: "Kidneys",
				leads: {
					"Acute kidney injury": "The kidneys suddenly stop clearing fluid, potassium and acid.",
					"Chronic kidney disease": "Fluid, potassium, phosphate and acid build up slowly while calcium falls.",
					"End-stage renal disease": "Dialysis has to do the work of balancing fluid, electrolytes and acid.",
					"Nephrotic syndrome": "Losing albumin in urine lowers oncotic pressure, so fluid leaks into tissue.",
				},
			},
			{
				name: "Large shifts",
				leads: {
					"Burns": "Leaking capillaries move fluid out of the vessels, and damaged cells release potassium.",
					"Heat stroke": "Sweating and fever drain water and sodium.",
					"Rhabdomyolysis": "Broken muscle releases potassium and phosphate and can injure the kidneys.",
					"Tumor lysis syndrome": "Dying cancer cells release potassium, phosphate and uric acid.",
					"Hypercalcemia of malignancy": "Cancer raises calcium, which causes water loss and slows the nervous system.",
				},
			},
		],
	},
	{
		slug: 'cardiac-output',
		title: 'Cardiac output',
		href: '/blog/cardiac-output/',
		summary: 'Heart rate, stroke volume, preload, afterload and contractility.',
		stages: [
			{
				name: 'Volume and pressure',
				leads: {
					'Fluid volume deficit': 'Less blood returns to the heart, so preload and stroke volume fall.',
					'Fluid volume excess': 'Extra volume raises preload, which a weak heart may not be able to pump forward.',
					Hypertension: 'Blood pressure is cardiac output times vascular resistance. High resistance is high afterload.',
					'Hypertensive crisis': 'A sudden rise in afterload can overwhelm the left ventricle.',
				},
			},
			{
				name: 'Rate and rhythm',
				leads: {
					Bradycardia: 'A slow rate lowers output when stroke volume can’t rise enough to make up for it.',
					'Heart blocks': 'Blocked beats slow the ventricles, so output falls.',
					'Atrial fibrillation': 'Losing the atrial kick and beating fast both cut filling time and preload.',
					'Atrial flutter': 'A fast ventricular rate shortens filling, which lowers preload.',
					'Supraventricular tachycardia (SVT)': 'A very fast rate leaves too little time to fill, so stroke volume drops.',
					'Ventricular tachycardia': 'Fast, poorly timed beats leave little filling time, so output can collapse.',
				},
			},
			{
				name: 'Heart muscle and valves',
				leads: {
					'Coronary artery disease': 'Muscle that is short of oxygen contracts poorly, and a fast rate raises its oxygen need.',
					NSTEMI: 'Injured muscle loses contractility, which lowers stroke volume.',
					STEMI: 'A large area of dead muscle can sharply cut contractility and output.',
					Cardiomyopathy: 'Weak muscle lowers contractility. Stiff or thick muscle limits filling and preload.',
					'Aortic stenosis': 'A narrow aortic valve acts as fixed, high afterload on the left ventricle.',
					'Aortic regurgitation': 'Blood leaks back into the ventricle, raising preload and wasting part of each beat.',
					'Mitral stenosis': 'A narrow mitral valve limits left ventricular filling, which lowers preload.',
					'Mitral regurgitation': 'Part of each beat goes backward into the left atrium instead of forward to the body.',
				},
			},
			{
				name: 'Heart failure',
				leads: {
					'Left-sided heart failure': 'The left ventricle can’t contract or fill well, so output falls and pressure backs up into the lungs.',
					'Right-sided heart failure': 'The right ventricle can’t move blood to the lungs, so blood backs up in the veins and left-sided preload falls.',
					'Acute decompensated heart failure': 'The body’s ways of protecting output stop working, and preload and afterload are both too high.',
					'Pulmonary edema': 'When the left ventricle can’t keep up with its preload, pressure pushes fluid into the lungs.',
				},
			},
			{
				name: 'Blocked filling or flow',
				leads: {
					'Cardiac tamponade': 'Fluid squeezes the heart so it can’t fill. Preload falls even though vein pressure is high.',
					'Constrictive pericarditis': 'A stiff pericardium limits filling, which holds down stroke volume.',
					'Pulmonary embolism': 'A clot raises right ventricular afterload and cuts the blood reaching the left side.',
					'Tension pneumothorax': 'Pressure in the chest compresses the great veins, so preload falls quickly.',
				},
			},
			{
				name: 'Shock and organ damage',
				leads: {
					'Hypovolemic shock': 'Preload is the main problem: there isn’t enough volume to pump.',
					'Cardiogenic shock': 'Contractility is the main problem: the pump itself fails.',
					'Obstructive shock': 'Something blocks filling or outflow, so output falls even with a working heart.',
					Sepsis: 'Vessels relax and leak, so afterload and preload fall. Output is often high at first.',
					'Septic shock': 'Resistance drops so low that pressure falls, even when output is normal or high.',
					'Anaphylactic shock': 'Widespread vasodilation and leaking drop afterload and preload together.',
					'Neurogenic shock': 'Loss of sympathetic tone drops resistance and slows the heart, so rate can’t compensate.',
					'Acute kidney injury': 'Low output means low kidney blood flow, a common cause of prerenal injury.',
					'Multiple organ dysfunction syndrome': 'Organs fail when output and oxygen delivery stay too low for too long.',
				},
			},
		],
	},
	{
		slug: 'oxygenation-gas-exchange',
		title: "Oxygenation and gas exchange",
		href: '/blog/oxygenation-gas-exchange/',
		summary: "Ventilation, diffusion, perfusion, and how oxygen reaches the tissues.",
		stages: [
			{
				name: "Airway",
				leads: {
					"Obstructive sleep apnea": "The upper airway collapses in sleep, so ventilation stops again and again.",
					"Croup": "Swelling narrows a child’s small airway, which sharply raises the work of breathing.",
					"Epiglottitis": "A swollen epiglottis can suddenly block all ventilation.",
					"Foreign body aspiration": "An object blocks airflow to part or all of the lungs.",
				},
			},
			{
				name: "Airflow in and out",
				leads: {
					"Asthma": "Bronchospasm, swelling and mucus trap air and block ventilation.",
					"Status asthmaticus": "Airflow stays blocked, the patient tires, and carbon dioxide starts to rise.",
					"Childhood asthma": "Smaller airways narrow faster, so children tire sooner.",
					"COPD: emphysema": "Lost alveolar walls trap air and leave less surface for gas exchange.",
					"COPD: chronic bronchitis": "Mucus and narrow airways lower ventilation and cause V/Q mismatch.",
					"Bronchiectasis": "Widened, scarred airways hold mucus that blocks airflow and invites infection.",
					"Cystic fibrosis": "Thick mucus plugs airways and traps bacteria.",
					"Bronchiolitis (RSV)": "Swollen small airways and mucus block airflow in infants.",
				},
			},
			{
				name: "Alveoli that can’t exchange gas",
				leads: {
					"Atelectasis": "Collapsed alveoli get blood but no air, which is a shunt.",
					"Postoperative atelectasis": "Shallow breathing after surgery lets alveoli collapse.",
					"Pneumonia": "Alveoli fill with fluid and cells, so blood passes without picking up oxygen.",
					"COVID-19": "Inflamed, fluid-filled alveoli can cause severe hypoxemia.",
					"Tuberculosis": "Infection damages and scars lung tissue used for gas exchange.",
					"Pulmonary edema": "Fluid in the alveoli blocks diffusion.",
					"Acute respiratory distress syndrome (ARDS)": "Leaky, collapsed alveoli cause shunt that oxygen alone doesn’t fix.",
					"Neonatal respiratory distress syndrome": "Too little surfactant lets alveoli collapse with each breath.",
					"Pulmonary fibrosis": "Thick, stiff tissue slows diffusion, so oxygen drops with activity.",
				},
			},
			{
				name: "Pleura and chest wall",
				leads: {
					"Pleural effusion": "Fluid around the lung keeps it from expanding.",
					"Empyema": "Pus around the lung limits expansion and is a source of infection.",
					"Pneumothorax": "Air around the lung lets it collapse, so that side stops ventilating.",
					"Tension pneumothorax": "Trapped air collapses the lung and shifts the chest, which stops both gas exchange and blood return.",
					"Hemothorax": "Blood around the lung limits expansion and lowers circulating volume.",
					"Flail chest": "A loose section of ribs moves the wrong way, so each breath moves less air.",
				},
			},
			{
				name: "Blood flow and oxygen carrying",
				leads: {
					"Pulmonary embolism": "Alveoli get air but no blood, which is dead space.",
					"Pulmonary hypertension": "Narrowed lung vessels limit blood flow past the alveoli.",
					"Cor pulmonale": "Long-term low oxygen tightens lung vessels and strains the right side of the heart.",
					"Iron deficiency anemia": "Saturation can be normal while too little hemoglobin is carrying oxygen.",
					"Blood-loss anemia": "Fewer red cells carry less oxygen, even at 100% saturation.",
					"Sickle cell disease and crisis": "Low oxygen makes red cells sickle and block small vessels.",
				},
			},
			{
				name: "When gas exchange fails",
				leads: {
					"Acute respiratory failure": "The lungs can’t keep oxygen up, or can’t clear carbon dioxide, or both.",
					"Respiratory acidosis": "Low ventilation retains carbon dioxide.",
					"Respiratory alkalosis": "Fast breathing removes too much carbon dioxide.",
				},
			},
		],
	},
	{
		slug: 'inflammation-immune-response',
		title: "Inflammation and immune response",
		href: '/blog/inflammation-immune-response/',
		summary: "How the body responds to injury and infection, and what happens when that goes wrong.",
		stages: [
			{
				name: "Inflammation and healing",
				leads: {
					"Acute inflammation": "Vessels widen and leak so white cells can reach the injury.",
					"Chronic inflammation": "The response never shuts off, so it scars healthy tissue.",
					"Fever": "Chemical signals reset the body’s temperature set point.",
					"Impaired wound healing": "Poor blood flow, nutrition or immunity stalls the stages of healing.",
					"Pressure injuries": "Tissue starved of blood dies, then has to go through inflammation and repair.",
				},
			},
			{
				name: "Infection",
				leads: {
					"Cellulitis": "Bacteria in the skin trigger redness, warmth, swelling and pain.",
					"Pneumonia": "Inflammatory fluid and white cells fill the alveoli.",
					"Appendicitis": "A blocked, inflamed appendix can swell until it ruptures.",
					"Peritonitis": "Inflammation of the abdominal lining causes a rigid belly and large fluid shifts.",
					"Pyelonephritis": "Infection in the kidney causes a whole-body response with fever and flank pain.",
					"Meningitis": "Swelling around the brain raises pressure in a closed space.",
					"Endocarditis": "Infected growths on heart valves damage them and can break off as emboli.",
					"Osteomyelitis": "Swelling inside rigid bone cuts off blood supply, so antibiotics reach it poorly.",
					"Surgical site infection": "Expected redness at a new incision is mild. Spreading redness, pus or fever is not.",
				},
			},
			{
				name: "An overactive response",
				leads: {
					"Allergic reactions": "IgE and mast cells release histamine to something harmless.",
					"Anaphylaxis": "Histamine release through the whole body drops blood pressure and closes airways.",
					"Latex allergy": "Repeated contact sensitizes the immune system to latex proteins.",
					"Contact dermatitis": "T cells cause a delayed rash a day or more after contact.",
					"Asthma": "Airway inflammation makes the bronchi swell and overreact.",
					"Transfusion reactions": "Antibodies attack donor cells when the blood doesn’t match.",
				},
			},
			{
				name: "Attack on the self",
				leads: {
					"Autoimmune disorders": "The immune system loses tolerance and attacks the body’s own tissue.",
					"Rheumatoid arthritis": "Immune cells inflame the joint lining and erode cartilage and bone.",
					"Systemic lupus erythematosus": "Immune complexes lodge in many organs and inflame them.",
					"Type 1 diabetes": "T cells destroy the beta cells that make insulin.",
					"Graves' disease": "Antibodies switch on the thyroid.",
					"Multiple sclerosis": "Immune cells strip myelin in the brain and spinal cord.",
					"Myasthenia gravis": "Antibodies block the receptors muscles need to contract.",
					"Guillain-Barré syndrome": "An immune response, often after infection, attacks peripheral nerves.",
					"Crohn's disease": "Inflammation goes through the full bowel wall in patches.",
					"Ulcerative colitis": "Inflammation spreads along the lining of the colon.",
					"Psoriasis": "T cell signals make skin cells grow too fast.",
				},
			},
			{
				name: "A weak response",
				leads: {
					"Immunodeficiency disorders": "Missing or weak defenses mean infections are frequent and hard to clear.",
					"HIV/AIDS": "The virus destroys CD4 T cells, which direct the immune response.",
					"Opportunistic infections": "Organisms that are normally harmless cause disease when defenses are low.",
					"Neutropenia": "With few neutrophils, there may be no pus or redness to warn you.",
					"Febrile neutropenia": "Fever may be the only sign of a life-threatening infection.",
				},
			},
			{
				name: "Transplants",
				leads: {
					"Transplant rejection": "The recipient’s immune system attacks the donor organ.",
					"Graft-versus-host disease": "Donor immune cells attack the recipient’s tissue.",
				},
			},
			{
				name: "A response through the whole body",
				leads: {
					"Sepsis": "The response to infection turns on the body and damages organs.",
					"Septic shock": "Widespread vasodilation and leaking vessels drop pressure and perfusion.",
					"Anaphylactic shock": "Massive histamine release dilates vessels and closes airways.",
					"Disseminated intravascular coagulation (DIC)": "Inflammation triggers clotting everywhere until clotting factors run out.",
					"Acute respiratory distress syndrome (ARDS)": "Inflammation makes lung capillaries leak into the alveoli.",
					"Multiple organ dysfunction syndrome": "Uncontrolled inflammation and poor perfusion shut down organs one after another.",
				},
			},
		],
	},
];

export const foundations = list.map((f) => ({
	...f,
	count: f.stages.reduce((n, s) => n + Object.keys(s.leads).length, 0),
	stages: f.stages.map((s) => ({
		name: s.name,
		leads: Object.entries(s.leads).map(([name, why]) => {
			const condition = everyCondition.find((c) => c.name === name);
			if (!condition) throw new Error(`Learning path names an unknown condition: ${name}`);
			return { name, why, slug: condition.slug, id: condition.id };
		}),
	})),
}));

export const readFirst = (conditionSlug: string) =>
	foundations.flatMap((f) =>
		f.stages.flatMap((s) =>
			s.leads
				.filter((l) => l.slug === conditionSlug)
				.map((l) => ({ slug: f.slug, title: f.title, href: f.href, why: l.why })),
		),
	);
