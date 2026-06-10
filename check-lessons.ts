import { getAllSlugs, getLessonBySlug, getLessonById } from './app/lib/lessons';

console.log("Starting check...");
const slugs = getAllSlugs();
for (const slug of slugs) {
    console.log(`Checking ${slug}...`);
    const lesson = getLessonBySlug(slug);
    if (!lesson) {
        console.log(`Slug ${slug} not found!`);
        continue;
    }
    const previousLesson = getLessonById(lesson.id - 1);
    const nextLesson = getLessonById(lesson.id + 1);
    
    // Simulate what the component does
    try {
        lesson.components.map(c => {
            if (c.type === 'video') {}
            if (c.type === 'quiz') {}
            if (c.type === 'reference') {}
        });
    } catch (e: any) {
        console.log(`Error on slug ${slug}: ${e.message}`);
    }
}
console.log("Done checking slugs locally");
