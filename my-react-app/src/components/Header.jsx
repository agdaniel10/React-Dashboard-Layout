import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const profileClick = () => {
    navigate("profile");
  };

  return (
    <header className="p-4 bg-white shadow flex justify-between items-center">
      <h1 className="text-lg font-semibold">Miura Capital Finance</h1>

      <button
        onClick={profileClick}
        className="border-2 border-white p-2 bg-blue-500 text-white rounded"
      >
        Check Profile
      </button>
    </header>
  );
}
