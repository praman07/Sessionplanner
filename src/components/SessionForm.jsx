import { useForm } from "react-hook-form";
import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";

const SessionForm = () => {
  const { register, handleSubmit, reset } = useForm();
  const { addSession } = useContext(SessionContext);

  const onSubmit = (data) => {
    addSession({ ...data, id: Date.now() });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-3">

      <input {...register("topic", { required: true })} placeholder="Topic" className="border p-2 w-full" />

      <select {...register("subject")} className="border p-2 w-full">
        <option>DSA</option>
        <option>Web Dev</option>
        <option>DBMS</option>
        <option>OS</option>
        <option>Other</option>
      </select>

      <input type="number" {...register("duration")} placeholder="Duration (min)" className="border p-2 w-full" />

      <select {...register("priority")} className="border p-2 w-full">
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input type="date" {...register("date")} className="border p-2 w-full" />

      <button className="bg-blue-500 text-white px-4 py-2">Add</button>
    </form>
  );
};

export default SessionForm;