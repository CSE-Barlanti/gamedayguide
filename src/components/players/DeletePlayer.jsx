import { useState } from "react";
import { API_BASE_URL } from "../../config";

const DeletePlayer = (props) => {
  const [result, setResult] = useState("");

  const deletePlayer = async () => {
    setResult("Deleting...");

    const response = await fetch(`${API_BASE_URL}/api/players/${props._id}`, {
      method: "DELETE",
    });

    if (response.status === 200) {
      setResult("Player deleted successfully!");
      setTimeout(() => {
        props.close_dialog();
        props.remove_player_from_list(props._id);
      }, 1500);
    } else {
      setResult("Error: " + (await response.text()));
    }
  };

  return (
    <div className="delete-player">
      <h2>Are you sure you want to delete {props.name}?</h2>
      <section className="delete-buttons">
        <button onClick={props.close_dialog}>No</button>
        <button onClick={deletePlayer}>Yes</button>
      </section>
      <p>{result}</p>
    </div>
  );
};

export default DeletePlayer;