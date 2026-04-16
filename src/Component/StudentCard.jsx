import React from "react";

function StudentCard(props) {
  return (
    <div className="card m-2" style={{ width: "18rem" }}>
      <img
        src={props.imgpath}
        className="card-img-top"
        alt="student"
      />

      <div className="card-body">
        <h5 className="card-title">{props.name}</h5>

        <p className="card-text">
          <strong>Phone:</strong> {props.phone} <br />
          <strong>Email:</strong> {props.email} <br />
          <strong>Course:</strong> {props.course}
        </p>
      </div>
    </div>
  );
}

export default StudentCard;