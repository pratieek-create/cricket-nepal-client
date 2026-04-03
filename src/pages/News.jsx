import { useEffect, useState } from 'react';
import API from '../api/axios';

const News = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    API.get('/news').then(res => setArticles(res.data)).catch(console.error);
  }, []);

  return (
    <div style={{ padding:'32px', maxWidth:'800px', margin:'0 auto' }}>
      <h2>Latest News</h2>
      {articles.map(a => (
        <div key={a._id} style={{ borderBottom:'1px solid #eee', padding:'24px 0' }}>
          <h3 style={{ margin:'0 0 8px' }}>{a.title}</h3>
          <p style={{ color:'#666', fontSize:'14px', margin:'0 0 8px' }}>
            {new Date(a.createdAt).toDateString()}
          </p>
          <p style={{ color:'#444', lineHeight:'1.7' }}>{a.content.slice(0, 200)}...</p>
        </div>
      ))}
      {articles.length === 0 && <p>No news articles yet.</p>}
    </div>
  );
};

export default News;