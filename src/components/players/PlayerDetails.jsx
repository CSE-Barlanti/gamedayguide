import { API_BASE_URL } from "../../config";
import "./PlayerDetails.css";


const PlayerDetails = (props) => {
  return (
    <>
      <section className="player-edit-links">
        <a href="edit-link" onClick={props.showEdit}>&#9998;</a>
        <a href="delete-link" onClick={props.showDelete}>&#x2715;</a>
      </section>
      <img src={`${API_BASE_URL}/images/${props.image}`} alt={props.name} />
      <div className="player-dialog-info">
        <p className="player-dialog-number">#{props.number}</p>
        <h2>{props.name}</h2>
        <p><strong>Position:</strong> {props.position}</p>
        <p><strong>Year:</strong> {props.year}</p>
        <p><strong>Height:</strong> {props.height}</p>
        <p><strong>Weight:</strong> {props.weight} lbs</p>
        <p><strong>Hometown:</strong> {props.hometown}</p>
      </div>
    </>
  );
};

export default PlayerDetails;