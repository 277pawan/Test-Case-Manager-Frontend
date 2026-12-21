import { useEffect, useState } from "react";

function Learning6() {
  const [status, setStatus] = useState("Loading...");

  const fetchWithRetry = async (url: string, retries = 3, delay = 1000) => {
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        setStatus(`Attempt ${attempt} of ${retries}...`);
        const res = await fetch(url);

        // fetch() does not throw on HTTP errors (like 404 or 500), so check res.ok manually
        if (!res.ok) {
          throw new Error(`HTTP Error: ${res.status}`);
        }

        const data = await res.json();
        console.log("Success:", data);
        setStatus("Data loaded successfully!");
        return data;
      } catch (error) {
        console.warn(`Attempt ${attempt} failed:`, error.message);

        // If this was the last attempt, stop retrying
        if (attempt === retries) {
          setStatus(`Failed after ${retries} attempts.`);
          throw error;
        }

        // Wait before retrying (exponential backoff: 1s, 2s, 4s...)
        const waitTime = delay * Math.pow(2, attempt - 1);
        await new Promise((resolve) => setTimeout(resolve, waitTime));
      }
    }
  };

  useEffect(() => {
    fetchWithRetry("https://dummyjson.com/test", 3, 1000).catch((err) =>
      console.error("Final error:", err),
    );
  }, []);

  return (
    <div>
      <h1 className="text-center text-black font-bold text-4xl p-4 bg-green-500">
        Retry Mechanism
      </h1>
      <p className="text-center mt-4 text-lg font-medium">{status}</p>
    </div>
  );
}

export default Learning6;
