import React from 'react'

const Student = () => {
  return (
    <>
  <div className="card" style={{ width: "18rem" }}>
    <img 
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_lvjjRAVDQ-nBDq_4dy1xCyRjjDaHV-Tqcw&s" 
      className="card-img-top" 
      alt="student" 
    />

    <div className="card-body">
      <p>
        <strong>Name:</strong> Pratiksha Shirsath
      </p>
      <p>
        <strong>Phone:</strong> 7028232975
      </p>
      <p>
        <strong>Email:</strong> Pratikshas@gmail.com
      </p>
      <p>
        <strong>Course:</strong> Python FS
      </p>
    </div>
  </div>
</>
  )
}

export default Student;