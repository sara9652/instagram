import React, { useEffect, useState } from "react";

const Suggestions = () => {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/profile')
      .then((res) => res.json())
      .then((data) => {
        setProfile(data);
      })
      .catch((err) => {
        console.error('Error fetching profile:', err);
      });

    fetch('http://localhost:3000/suggestions')
      .then((res) => res.json())
      .then((data) => {
        setSuggestions(data);
      })
      .catch((err) => {
        console.error('Error fetching suggestions:', err);
      });
  }, []);

  return (
    <div>
      <div className="w-60   " style={{margin:'60px 100px'}}>
         {profile ? (
        <div className="d-flex">
          <img className="suggestiondp rounded-circle"src={profile.profile_pic}alt="Profile-pic"/>
          <p className="mt-1">{profile.username}</p>
           <p className=' ms-auto fw-semibold fontsize'>Switch</p>
        </div>
      ) : (
        <p>Profile not found</p> )}

        <div className="d-flex mt-3">
            <p className="lead fs-6">Suggested for you</p>
            <b className=' ms-auto fw-semibold fs-12  '>See All</b>
        </div>
      
        {suggestions.length >0 ? (
            <div>
              {suggestions.map((suggeation)=>(
                <div key={suggeation.id}>
                    <div className='d-flex'>
                        <img  className='suggestiondp rounded-circle ' src={suggeation.profile_pic} alt="Profile-pic" />
                        <div className="d-flex flex-column align-items-start mt-1">
                          <p className="fw-semibold mb-0">{suggeation.username}</p>
                          <p className="text-muted" style={{ fontSize: '12px' }}>Suggested for you</p>
                        </div>
                        <p className=' ms-auto fw-semibold fontsize '>Follow</p>
                    </div>
                </div>
                
              ))}
            </div>
            
        ):(
          <p>Not Found</p>
        )}

      </div>
      <div className="suggested opacity-50 "style={{margin:'0px 100px 0px '}}>
         <p>About Help Press API Jobs Privacy Terms Locations Language Meta Verified</p>
         <p>© 2025 INSTAGRAM FROM META</p>
      </div>
    </div>
  );
};

export default Suggestions;
