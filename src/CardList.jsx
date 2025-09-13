import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

function CardList() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  const cardRefs = useRef({});

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  useEffect(() => {
    const lastViewedId = sessionStorage.getItem('lastViewedCardId');

    if (lastViewedId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const card = cardRefs.current[lastViewedId];
          if (card) {
            card.scrollIntoView({ behavior: 'auto', block: 'center' });
          }
          sessionStorage.removeItem('lastViewedCardId');
        }, 100);
      });
    }
  }, [posts]);

  const handleCardClick = (id) => {
    sessionStorage.setItem('lastViewedCardId', id);
    navigate(`/view/${id}`);
  };

  return (
    <div className="product-grid">
      {posts.map((post) => (
        <div
          key={post.id}
          className="product-card"
          ref={(el) => (cardRefs.current[post.id] = el)}
          onClick={() => handleCardClick(post.id)}
        >
          <img
            src={`https://picsum.photos/seed/${post.id}/300/200`}
            alt="Product"
            className="product-image"
          />
          <div className="product-info">
            <h3>{post.title}</h3>
            <p>{post.body.slice(0, 80)}...</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default CardList;

// import React, { useEffect, useState, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';

// function CardList() {
//   const [posts, setPosts] = useState([]);
//   const navigate = useNavigate();
//   const cardRefs = useRef({});

//   useEffect(() => {
//     fetch('https://jsonplaceholder.typicode.com/posts')
//       .then((res) => res.json())
//       .then((data) => setPosts(data));
//   }, []);

//   useEffect(() => {
//     const lastViewedId = sessionStorage.getItem('lastViewedCardId');

//     if (lastViewedId) {
//       requestAnimationFrame(() => {
//         setTimeout(() => {
//           const card = cardRefs.current[lastViewedId];
//           if (card) {
//             card.scrollIntoView({ behavior: 'auto', block: 'center' });
//           }
//           sessionStorage.removeItem('lastViewedCardId');
//         }, 100);
//       });
//     }
//   }, [posts]);

//   const handleCardClick = (id) => {
//     sessionStorage.setItem('lastViewedCardId', id);
//     navigate(`/view/${id}`);
//   };

//   return (
//     <div className="card-container">
//       {posts.map((post) => (
//         <div
//           key={post.id}
//           className="card"
//           ref={(el) => (cardRefs.current[post.id] = el)}
//           onClick={() => handleCardClick(post.id)}
//         >
//           <h3>{post.title}</h3>
//           <p>{post.body.slice(0, 100)}...</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default CardList;

// import React, { useEffect, useState, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';

// function CardList() {
//   const [posts, setPosts] = useState([]);
//   const navigate = useNavigate();
//   const cardRefs = useRef({});

//   useEffect(() => {
//     fetch('https://jsonplaceholder.typicode.com/posts')
//       .then((res) => res.json())
//       .then((data) => setPosts(data));
//   }, []);

//   useEffect(() => {
//     const lastViewedId = sessionStorage.getItem('lastViewedCardId');

//     if (lastViewedId) {
//       requestAnimationFrame(() => {
//         setTimeout(() => {
//           const card = cardRefs.current[lastViewedId];
//           if (card) {
//             card.scrollIntoView({ behavior: 'smooth', block: 'center' });
//           }
//           sessionStorage.removeItem('lastViewedCardId');
//         }, 100); // Delay to ensure layout is stable
//       });
//     }
//   }, [posts]);

//   const handleCardClick = (id) => {
//     sessionStorage.setItem('lastViewedCardId', id);
//     navigate(`/view/${id}`);
//   };

//   return (
//     <div className="card-container">
//       {posts.map((post) => (
//         <div
//           key={post.id}
//           className="card"
//           ref={(el) => (cardRefs.current[post.id] = el)}
//           onClick={() => handleCardClick(post.id)}
//         >
//           <h3>{post.title}</h3>
//           <p>{post.body.slice(0, 100)}...</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default CardList;

// import React, { useEffect, useState, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';

// function CardList() {
//   const [posts, setPosts] = useState([]);
//   const navigate = useNavigate();
//   const cardRefs = useRef({});

//   useEffect(() => {
//     fetch('https://jsonplaceholder.typicode.com/posts')
//       .then((res) => res.json())
//       .then((data) => setPosts(data));
//   }, []);

//   useEffect(() => {
//     const lastViewedId = sessionStorage.getItem('lastViewedCardId');

//     if (lastViewedId) {
//       requestAnimationFrame(() => {
//         setTimeout(() => {
//           const card = cardRefs.current[lastViewedId];
//           if (card) {
//             card.scrollIntoView({ behavior: 'smooth', block: 'center' });
//           }
//           sessionStorage.removeItem('lastViewedCardId');
//         }, 100);
//       });
//     }
//   }, [posts]);

//   const handleCardClick = (id) => {
//     sessionStorage.setItem('lastViewedCardId', id);
//     navigate(`/view/${id}`);
//   };

//   return (
//     <div className="card-container">
//       {posts.map((post) => (
//         <div
//           key={post.id}
//           className="card"
//           ref={(el) => (cardRefs.current[post.id] = el)}
//           onClick={() => handleCardClick(post.id)}
//         >
//           <h3>{post.title}</h3>
//           <p>{post.body.slice(0, 100)}...</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default CardList;
