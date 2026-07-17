import { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);

  return (
    <div className="container mt-5">
      <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: "500px" }}
      >
        <h2 className="text-center mb-4">My Profile</h2>

        <div className="mb-3">
          <strong>Name:</strong>
          <p>{user.name}</p>
        </div>

        <div className="mb-3">
          <strong>Email:</strong>
          <p>{user.email}</p>
        </div>

        <div className="mb-3">
          <strong>Account Created:</strong>
          <p>
            {user.createdAt
              ? new Date(user.createdAt).toLocaleDateString()
              : ""}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;