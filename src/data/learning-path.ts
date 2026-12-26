// Foundations: concepts to learn before the conditions that depend on them.
// Each stage is in study order. Every entry says how the concept connects, and
// that line appears on the condition's own page. To add another foundation, write
// a blog post with `foundation: <slug>` in its frontmatter and list it here.
import { everyCondition } from './bsn-conditions';

type Stage = { name: string; leads: Record<string, string> };
type Foundation = { slug: string; title: string; href: string; summary: string; stages: Stage[] };

const list: Foundation[] = [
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
