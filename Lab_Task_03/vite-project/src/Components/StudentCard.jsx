import { useState } from "react";
import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

function StudentCard({ student, onFavorite }) {
  const [fav, setFav] = useState(false);

  const handleFav = () => {
    setFav(!fav);
    onFavorite(!fav);
  };

  return (
    <div className="card">
      <img src={student.avatar} alt={student.name} className="avatar" />

      <h3>{student.name}</h3>
      <p>ID: {student.id}</p>
      <p>Major: {student.major}</p>

      <StatBadge label="GPA" value={student.gpa} />

      <button onClick={handleFav} className={fav ? "fav active" : "fav"}>
        {fav ? "❤️ Favorited" : "🤍 Favorite"}
      </button>

      <div className="courses">
        <CourseTag courseName="Math" color="#3498db" />
        <CourseTag courseName="AI" color="#2ecc71" />
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  student: PropTypes.object.isRequired,
  onFavorite: PropTypes.func.isRequired,
};

export default StudentCard;