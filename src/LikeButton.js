import React, { useState } from 'react';

function LikeButton() {
  // State to keep track of the number of likes
  const [likes, setLikes] = useState(0);

  // Function to handle the like button click
  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div>
      <button onClick={handleLike}>👍 Like</button>
      <p>{likes} {likes === 1 ? 'Like' : 'Likes'}</p>
    </div>
  );
}

export default LikeButton;
