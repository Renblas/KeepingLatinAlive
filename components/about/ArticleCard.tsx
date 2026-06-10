import React from 'react';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
}

interface ArticleCardProps {
  article: Article;
  onClick: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  return (
    <div 
      onClick={() => onClick(article)}
      className="min-w-[300px] p-6 bg-amber-950/50 border border-amber-800 rounded-lg text-amber-50 hover:bg-amber-900 transition-colors cursor-pointer"
    >
      <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
      <p className="text-sm opacity-80">{article.excerpt}</p>
      <span className="text-xs font-bold text-red-500 mt-4 block">Read more →</span>
    </div>
  );
};

export default ArticleCard;
