"use client"

import { useState } from "react";
import ScrollSection from "../../components/ScrollSection";
import ArticleCard from "../../components/about/ArticleCard";

const articles = [
  { id: 1, title: "The History of Latin", excerpt: "An overview of the evolution of the Latin language...", content: "Latin began as a dialect in the region of Latium... Over time, it spread throughout the Roman Empire, becoming the lingua franca of the western world." },
  { id: 2, title: "Teaching Latin Online", excerpt: "How we adapt traditional methods for the digital age...", content: "Technology allows us to reach students across the globe. Our interactive lessons combine classic texts with modern pedagogical tools." },
  { id: 3, title: "Why Latin Matters", excerpt: "Latin as a living language in the 21st century.", content: "From legal and medical terminology to scientific nomenclature, Latin remains embedded in modern vocabulary. Learning Latin is learning how to think clearly." },
];

export default function About() {
  const [expandedArticle, setExpandedArticle] = useState<any>(null);

  return (
    <>
        <ScrollSection className="pt-32 pb-12 flex flex-col items-center justify-center px-6">
          <div className="max-w-4xl mx-auto w-full mb-12">
            <h2 className="text-4xl font-bold text-amber-50">Latest Insights</h2>
          </div>
          <div className="w-full max-w-4xl flex overflow-x-auto gap-6 pb-6 cursor-pointer scrollbar-hide">
            {articles.map((article) => (
              <ArticleCard 
                key={article.id} 
                article={article} 
                onClick={setExpandedArticle}
              />
            ))}
          </div>
        </ScrollSection>

        <ScrollSection className="py-12 flex items-center justify-center px-6">
          <div className="max-w-4xl mx-auto w-full">
            <h1 className="text-5xl font-bold text-amber-50 mb-8 -ml-1">About Us</h1>
            <div className="grid md:grid-cols-5 gap-8 items-center">
              <div className="md:col-span-2">
                <img src="/lydia-berent.png" alt="Lydia Berent" className="rounded-lg shadow-lg w-full" />
              </div>
              <div className="md:col-span-3 text-amber-50 text-lg space-y-4">
                <p>Salve!</p>
                <p>I am Lydia Berent: the founder of Keeping Latin Alive. I am a senior and AP Latin student at Cardinal Gibbons High School.</p>
                <p>This website was designed and programmed by Caleb Berent—a current computer science major and a three year Latin student.</p>
                <p>Latin is know as a dying language, and my mission is to spread this beautiful language that is embedded in common language everyday. This website includes a free online self-guided course and other Latin resources. I hope you learn and grow this language that has so much life left!</p>
                <p>Scientia non habet inimicum nisi ignorantem.- Knowledge has no enemy but the ignorant.</p>
                <p>Vale!</p>
              </div>
            </div>
          </div>
        </ScrollSection>

        {expandedArticle && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6" onClick={() => setExpandedArticle(null)}>
            <div 
              className="bg-amber-950 p-8 rounded-lg max-w-2xl w-full border border-amber-700 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="absolute top-4 right-4 text-amber-50 hover:text-red-500 font-bold"
                onClick={() => setExpandedArticle(null)}
              >
                ✕ Close
              </button>
              <h2 className="text-3xl font-bold text-amber-50 mb-4">{expandedArticle.title}</h2>
              <div className="text-amber-100 leading-relaxed">
                {expandedArticle.content}
              </div>
            </div>
          </div>
        )}
      </>
  );
}
