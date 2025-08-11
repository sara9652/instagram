import React from 'react'

const Sidebar = () => {
  return (
   <div className='m-4 position-fixed'>

      <div className='d-flex flex-column gap-3 fw-semibold '>

        <img className='logo-text mb-3' src="/assets/insta-text.png" alt="insta-text" />

        <div className="d-flex align-items-center gap-3">
          <i className="bi bi-house-door-fill"></i>
          <span>Home</span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <i className="bi bi-search"></i>
          <span>Search</span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <i className="bi bi-compass"></i>
          <span>Explore</span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <i className="bi bi-collection-play"></i>
          <span>Reels</span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <i className="bi bi-send"></i>
          <span>Messages</span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <i className="bi bi-heart"></i>
          <span>Notifications</span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <i className="bi bi-plus-square"></i>
          <span>Create</span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <i className="bi bi-person-circle"></i>
          <span>Profile</span>
        </div>

        <div className="d-flex align-items-center gap-3">
          <i className="bi bi-list"></i>
          <span>More</span>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
