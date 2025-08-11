import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
const ViewStory = () => {
    const {id ,tot} = useParams();

    const [story,setStory]=useState(null);

   const navigate = useNavigate()

    useEffect(()=>{
        fetch(`http://localhost:3000/story/${id}`)
        .then(res => res.json())
        .then((data) => setStory(data))
        .catch(error => console.log(error))
},[id]);


    if(id>tot || id<=0){
        navigate('/')
    }

  return (
    <div>
      {story ? (
        <div className='d-flex justify-content-center align-items-center'>
            <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}><i class="bi bi-arrow-left-circle-fill"></i></Link>
          <img src={story.image} alt="storyImage" className='vh-100'/>
            <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}><i class="bi bi-arrow-right-circle-fill"></i></Link>
        </div>
      ):( 
        <p>loading..</p>
      )} 
    </div>
  )
}

export default ViewStory
