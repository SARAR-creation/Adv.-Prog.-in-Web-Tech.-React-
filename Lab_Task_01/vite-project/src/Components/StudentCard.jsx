import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

function StudentCard({ name, id, avatar, gpa, major }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} className="avatar" />

      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Major: {major}</p>

      <StatBadge label="GPA" value={gpa} />

      <div className="courses">
        <CourseTag courseName="Math" color="#3498db" />
        <CourseTag courseName="AI" color="#2ecc71" />
        <CourseTag courseName="DBMS" color="#9b59b6" />
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
};

export default StudentCard;