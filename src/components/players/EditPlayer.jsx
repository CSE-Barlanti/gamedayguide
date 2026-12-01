import { useState } from "react";
import "./AddPlayer.css";
import { API_BASE_URL } from "../../config";

const EditPlayer = (props) => {
  const [result, setResult] = useState("");
  const [prevSrc, setPrevSrc] = useState(`${API_BASE_URL}/images/${props.image}`);

  const uploadImage = (e) => {
    if (e.target.files[0]) {
      setPrevSrc(URL.createObjectURL(e.target.files[0]));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setResult("Sending...");

    const formData = new FormData(e.target);

    const response = await fetch(`${API_BASE_URL}/api/players/${props._id}`, {
      method: "PUT",
      body: formData,
    });

    if (response.status === 200) {
      setResult("Player updated successfully!");
      props.update_player_in_list(await response.json());
    } else {
      setResult("Error: " + (await response.text()));
    }
  };

  return (
    <form className="add-player-form" onSubmit={onSubmit} style={{ boxShadow: "none" }}>
      <h2>Edit {props.name}</h2>
      <label htmlFor="edit-name">Name</label>
      <input type="text" id="edit-name" name="name" required minLength="3" defaultValue={props.name} />
      <div className="add-player-row">
        <div>
          <label htmlFor="edit-number">Jersey #</label>
          <input type="number" id="edit-number" name="number" required min="0" max="99" defaultValue={props.number} />
        </div>
        <div>
          <label htmlFor="edit-position">Position</label>
          <input type="text" id="edit-position" name="position" required minLength="3" defaultValue={props.position} />
        </div>
      </div>
      <div className="add-player-row">
        <div>
          <label htmlFor="edit-height">Height</label>
          <input type="text" id="edit-height" name="height" required defaultValue={props.height} />
        </div>
        <div>
          <label htmlFor="edit-weight">Weight (lbs)</label>
          <input type="number" id="edit-weight" name="weight" required min="100" max="400" defaultValue={props.weight} />
        </div>
      </div>
      <div className="add-player-row">
        <div>
          <label htmlFor="edit-year">Year</label>
          <select id="edit-year" name="year" required defaultValue={props.year}>
            <option value="Freshman">Freshman</option>
            <option value="Sophomore">Sophomore</option>
            <option value="Junior">Junior</option>
            <option value="Senior">Senior</option>
            <option value="Redshirt Senior">Redshirt Senior</option>
          </select>
        </div>
        <div>
          <label htmlFor="edit-hometown">Hometown</label>
          <input type="text" id="edit-hometown" name="hometown" required minLength="3" defaultValue={props.hometown} />
        </div>
      </div>
      <label htmlFor="edit-img">Player Photo</label>
      <input type="file" id="edit-img" name="img" accept="image/*" onChange={uploadImage} />
      <img src={prevSrc} alt="" style={{ width: "150px", height: "auto", marginTop: "10px" }} />
      <button type="submit" className="add-player-submit">Save Changes</button>
      <p className="add-player-status">{result}</p>
    </form>
  );
};

export default EditPlayer;