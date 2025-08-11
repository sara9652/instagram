import React, { useEffect, useState } from 'react';

const Posts = () => {
  const [posts, setPosts] = useState([]); 

  useEffect(() => {
    fetch('http://localhost:3000/posts')
      .then((res) => res.json())
      .then((data) => {
          setPosts(data);
      }).catch((err) => {
        console.error('Error fetching posts:', err);
      });
  }, []);

  return (
    <div className='d-flex justify-content-center'>
       {posts.length > 0 ? (
        <div>
            <h5 className='my-3 mt-5'>Suggested Posts</h5>
            {posts.map((post)=>(
                <div className='my-3' key={post.id}>
                    <div className='d-flex'>
                        <img  className='dp rounded-circle' src={post.user.profile_pic} alt="Profile-pic" />
                        <p>{post.user.username}</p>
                        <span className=' time ms-1 text-secondary '>{post.user.time}</span>
                        <p className=' follow  ms-1 fw-semibold'>{post.user.follow}</p>
                    </div>
                    <img className='image' src={post.image} alt="post" />
                    <div className='mt-2'>
                        <i className="bi bi-heart fs-5 mx-2 fw-bold"></i>
                        <i className="bi bi-chat fs-5 mx-2 fw-bold"></i>
                        <i className="bi bi-send fs-5 mx-2 fw-bold"></i>
                    </div>
                    <div>
                        <b>{post.likes} <span className='fw-semibold'>likes dev_girl<span className='fw-light'> and</span></span> Others</b>
                    </div>
                    <p>{post.caption}</p>
                </div>
            ))}
        </div>
       ):(
        <div>
            Post Loading .....
        </div>
       )}
    </div>
  );
};

export default Posts;
