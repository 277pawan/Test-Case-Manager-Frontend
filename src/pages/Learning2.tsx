import { useState } from "react";

function Learning2() {
  const [userObject, setUserObject] = useState(new Map<string, string>());
  const [cacheSize, setCacheSize] = useState<number>(0);
  const [result, setResult] = useState<string>("");

  const handleKeys = (formdata: FormData) => {
    const userkey = formdata.get("userkey") as string;
    const uservalue = formdata.get("uservalue") as string;

    if (cacheSize <= 0) {
      alert("Please set cache size");
      return;
    }

    setUserObject((prev) => {
      const next = new Map(prev);

      // 1. If key exists, delete it so re-inserting moves it to the end (MRU)
      if (next.has(userkey)) {
        next.delete(userkey);
      }
      // 2. If full, evict the first item (LRU)
      else if (next.size >= cacheSize) {
        const lruKey = next.keys().next().value;
        if (lruKey !== undefined) next.delete(lruKey);
      }

      next.set(userkey, uservalue);
      return next;
    });
  };

  const handleCache = (formdata: FormData) => {
    const newSize = Number(formdata.get("cacheSize"));
    setCacheSize(newSize);

    // Trim oldest items if the new cache size is smaller than current items
    setUserObject((prev) => {
      const next = new Map(prev);
      while (next.size > newSize && newSize >= 0) {
        const lruKey = next.keys().next().value;
        if (lruKey !== undefined) next.delete(lruKey);
      }
      return next;
    });
  };

  const handleGetCache = (formdata: FormData) => {
    const key = formdata.get("cachekey") as string;

    if (!userObject.has(key)) {
      alert("key not found");
      return;
    }

    const val = userObject.get(key)!;
    setResult(val);

    // Move accessed key to the end (Most Recently Used)
    setUserObject((prev) => {
      const next = new Map(prev);
      next.delete(key);
      next.set(key, val);
      return next;
    });
  };

  // Derived values directly from Map order (Oldest -> Newest)
  const keys = Array.from(userObject.keys());
  const lruKey = keys[0] ?? "";
  const mruKey = keys[keys.length - 1] ?? "";
  const remainingSize = Math.max(0, cacheSize - userObject.size);

  return (
    <div className="p-4 flex gap-4 bg-gray-600 w-screen h-screen">
      <form action={handleKeys} className="w-52 h-52 bg-pink-400 p-2">
        <h2>User Key Form</h2>
        <input
          className="w-full p-2 border-2 border-gray-800"
          name="userkey"
          placeholder="Enter user key..."
          required
        />
        <input
          className="w-full p-2 my-2 border-2 border-gray-800"
          name="uservalue"
          placeholder="Enter user value..."
          required
        />
        <button className="p-2 bg-black text-white" type="submit">
          Submit
        </button>
      </form>

      <form action={handleCache} className="w-52 h-52 p-2 bg-purple-400">
        <h2>Cache Form</h2>
        <input
          type="number"
          min="1"
          className="w-full p-2 my-2 border-2 border-gray-800"
          name="cacheSize"
          placeholder="Enter cache size..."
        />
        <button className="p-2 bg-black text-white" type="submit">
          Submit
        </button>
      </form>

      <form action={handleGetCache} className="w-52 h-52 p-2 bg-green-500">
        <h2>Cache Get Form</h2>
        <input
          className="w-full p-2 my-2 border-2 border-gray-800"
          name="cachekey"
          placeholder="Enter cache to get..."
        />
        <button className="p-2 bg-black text-white" type="submit">
          Submit
        </button>
        <p className="text-xl font-bold">Result = {result}</p>
      </form>

      <div className="flex flex-col justify-center items-center p-4 bg-blue-500 text-black">
        <h1>Cache Size</h1>
        <div>{cacheSize}</div>
        <h1>Remaining Size</h1>
        <div>{remainingSize}</div>
      </div>

      <div className="flex flex-col p-2 bg-black text-white">
        <h1>All Cache (Oldest → Newest)</h1>
        {Array.from(userObject).map(([key, value]) => (
          <div key={key}>
            {key} - {value}
          </div>
        ))}
      </div>

      <div className="p-2 justify-center bg-gray-800 text-white">
        <h1>Most Recently Used</h1>
        MRU Key: {mruKey} = {userObject.get(mruKey)}
      </div>

      <div className="p-2 justify-center bg-gray-800 text-white">
        <h1>Least Recently Used</h1>
        LRU Key: {lruKey} = {userObject.get(lruKey)}
      </div>
    </div>
  );
}

export default Learning2;
