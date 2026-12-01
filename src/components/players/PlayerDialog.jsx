import { useState } from "react";
import "./PlayerDialog.css";
import PlayerDetails from "./PlayerDetails";
import EditPlayer from "./EditPlayer";
import DeletePlayer from "./DeletePlayer";

const PlayerDialog = (props) => {
  const [showContent, setShowContent] = useState("details");

  const showEdit = (event) => {
    event.preventDefault();
    setShowContent("edit");
  };

  const showDelete = (event) => {
    event.preventDefault();
    setShowContent("delete");
  };

  return (
    <div className="player-dialog-overlay" onClick={props.close_dialog}>
      <div className="player-dialog" onClick={(e) => e.stopPropagation()}>
        <button className="player-dialog-close" onClick={props.close_dialog}>&times;</button>

        {showContent === "details" ? (
          <PlayerDetails {...props} showEdit={showEdit} showDelete={showDelete} />
        ) : showContent === "edit" ? (
          <EditPlayer {...props} />
        ) : (
          <DeletePlayer {...props} />
        )}
      </div>
    </div>
  );
};

export default PlayerDialog;