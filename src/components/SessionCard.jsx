import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";

const SessionCard = ({ session }) => {
  const { deleteSession } = useContext(SessionContext);

  const color =
    session.priority === "High"
      ? "text-red-500"
      : session.priority === "Medium"
      ? "text-orange-500"
      : "text-green-500";

  return (
    <div className="border p-3 rounded mb-2">
      <h2 className="font-bold">{session.topic}</h2>
      <p>{session.subject}</p>
      <p>{session.duration} min</p>
      <p className={color}>{session.priority}</p>
      <p>{session.date}</p>

      <button
        onClick={() => deleteSession(session.id)}
        className="bg-red-500 text-white px-2 py-1 mt-2"
      >
        Delete
      </button>
    </div>
  );
};

export default SessionCard;