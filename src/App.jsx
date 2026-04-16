import React from 'react'
import Student from "./Component/Student.jsx"
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.min.js"
import Student2 from './Component/Student2.jsx'
import Student3 from './Component/Student3.jsx'
import Student4 from './Component/Student4.jsx'
import StudentCard from './Component/StudentCard.jsx'

//import StudentCard from "./StudentCard";

function App() {
  const stdarr = [
    {
      name: "Pratiksha Shirsath",
      Phone: 8965646676,
      email: "pratikshas@gmail.com",
      course: "python",
      imgpath:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_lvjjRAVDQ-nBDq_4dy1xCyRjjDaHV-Tqcw&s",
    },
    {
      name: "Pratiksha Shirsath",
      Phone: 8965646676,
      email: "pratikshas@gmail.com",
      course: "python",
      imgpath:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_lvjjRAVDQ-nBDq_4dy1xCyRjjDaHV-Tqcw&s",
    },
    {
      name: "Pratiksha Shirsath",
      Phone: 8965646676,
      email: "pratikshas@gmail.com",
      course: "python",
      imgpath:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_lvjjRAVDQ-nBDq_4dy1xCyRjjDaHV-Tqcw&s",
    },
    {
      name: "Pratiksha Shirsath",
      Phone: 8965646676,
      email: "pratikshas@gmail.com",
      course: "python",
      imgpath:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_lvjjRAVDQ-nBDq_4dy1xCyRjjDaHV-Tqcw&s",
    },
  ];

  return (
    <>
      <h1 className="text-center text-dark py-2">
        Student Registration App
      </h1>

      <div className="container">
        <div className="d-flex flex-row flex-nowrap">
          {stdarr.map((val, index) => {
            return (
              <StudentCard
                key={index}
                name={val.name}
                phone={val.Phone}
                email={val.email}
                course={val.course}
                imgpath={val.imgpath}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;