// Case study posts, in the order they should be worked.
import { getCollection } from 'astro:content';
import { everyCondition } from './bsn-conditions';

export const getCases = async () => {
	const posts = await getCollection('blog', ({ data }) => !!data.caseStudy);
	return posts
		.map((post) => ({
			id: post.id,
			title: post.data.title,
			description: post.data.description,
			...post.data.caseStudy!,
			conditions: post.data.caseStudy!.conditions.map((name) => {
				const condition = everyCondition.find((c) => c.name === name);
				if (!condition) throw new Error(`${post.id} names an unknown condition: ${name}`);
				return { name, slug: condition.slug };
			}),
		}))
		.sort((a, b) => a.order - b.order);
};
