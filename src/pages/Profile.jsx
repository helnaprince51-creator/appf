import { useEffect, useState } from "react";
import API from "../api/api";

export default function Profile() {
  const [user, setUser] = useState({});
  const [rentedCount, setRentedCount] = useState(0);
  const [edit, setEdit] = useState(false);

  useEffect(() => {
    API.get("/user/profile").then(res => {
      setUser(res.data.user);
      setRentedCount(res.data.rentedCount);
    });
  }, []);

  const update = async () => {
    const res = await API.put("/user/profile", user);
    setUser(res.data);
    setEdit(false);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>

      <p className="mb-4">
        <strong>Books Rented:</strong> {rentedCount}
      </p>

      {["name","email","phone","place","education"].map(f => (
        <input
          key={f}
          className="border w-full p-2 mb-2"
          disabled={!edit}
          value={user[f] || ""}
          onChange={e => setUser({ ...user, [f]: e.target.value })}
        />
      ))}

      {!edit ? (
        <button
          onClick={() => setEdit(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          Edit Profile
        </button>
      ) : (
        <button
          onClick={update}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Save Changes
        </button>
      )}
    </div>
  );
}
