import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function CardDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => setPost(data));
  }, [id]);

  if (!post) return <div>Loading...</div>;

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={() => navigate(-1)}>Back</button>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
}

export default CardDetail;
