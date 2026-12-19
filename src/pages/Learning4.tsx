import { useState } from "react";
import UserPage from "../components/ui/user";
function Learning4() {
  const [UsersData, setUsersData] = useState<string[]>([]);
  const [currentDate, setCurrentDate] = useState<number>(null);
  return (
    <div className="bg-black text-white h-screen w-screen">
      <h1 className="font-bold tex-3xl">Memoization Concept</h1>
      <button
        type="button"
        className="bg-white p-2 text-black italic"
        onClick={() =>
          setUsersData((prev) => [...prev, `Ankita-${Date.now()}`])
        }
      >
        add Users
      </button>

      <button
        className="bg-white p-2 text-black bold m-2"
        onClick={() => setCurrentDate(Date.now())}
      >
        Check Date
      </button>
      <h2>{currentDate}</h2>

      <UserPage users={UsersData} />
    </div>
  );
}

export default Learning4;
