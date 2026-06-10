import { getLessonBySlug, getAllSlugs, getLessonById } from './app/lib/lessons.js';

const slugs = getAllSlugs();
for (const slug of slugs) {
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
    } catch (e) {
        console.log(`Error on slug ${slug}: ${e.message}`);
    }
}
console.log("Done checking slugs locally");
