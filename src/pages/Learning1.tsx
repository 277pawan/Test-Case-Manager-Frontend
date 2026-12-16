import { useState } from "react";

function Learning1() {
  const [userObject, setUserObject] = useState(new Map<string, string>());
  const [cacheSize, setCacheSize] = useState<number>(0);
  const [usedCache, setUsedCache] = useState<number>(null);
  const [count, setCount] = useState<Record<string, number>>({});
  const [result, setResult] = useState<string>("");
  const [maxkey, setMaxKey] = useState<string>("");
  const [minkey, setMinKey] = useState<string>("");

  const handleKeys = (formdata: FormData) => {
    const userkey = formdata.get("userkey") as string;
    const uservalue = formdata.get("uservalue") as string;
    if (cacheSize <= 0) {
      alert("Please set cache size");
      return;
    }

    if (usedCache === 0) {
      alert("Reached the limit of cache");
      return;
    }
    setUsedCache(cacheSize - userObject.size - 1);
    setUserObject((prev) => new Map(prev).set(userkey, uservalue));
  };

  console.log(userObject);
  const handleCache = (formdata: FormData) => {
    const cacheSize = formdata.get("cacheSize");
    setCacheSize(Number(cacheSize));
    setUsedCache(null);
  };

  const handleGetCache = (formdata: FormData) => {
    const key = formdata.get("cachekey") as string;
    if (!userObject.has(key)) {
      alert("key not found");
      return;
    }

    const updateCount = { ...count, [key]: (count[key] ?? 0) + 1 };
    setCount(updateCount);

    setResult(userObject.get(key));

    const maxkey = Object.entries(updateCount).reduce((a, b) =>
      b[1] > a[1] ? b : a,
    )[0];

    const minkey = Object.entries(updateCount).reduce((a, b) =>
      b[1] > a[1] ? a : b,
    )[0];

    setMaxKey(maxkey);
    setMinKey(minkey);
  };
  console.log(count);

  return (
    <div className="p-4 flex gap-4 bg-gray-600 w-screen h-screen">
      <form action={handleKeys} className="w-52 h-52 bg-pink-400">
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
        <p className="text-xl font-bold"> Result = {result}</p>
      </form>

      <div className=" flex flex-col justify-center items-center bg-blue-500 text-black">
        <h1>Cache Size</h1>
        <div>{cacheSize}</div>

        <h1>Remaining Size</h1>
        <div>{usedCache}</div>
      </div>

      <div className="flex flex-col p-2 bg-black text-white">
        <h1>All Cache keys with values</h1>
        {Array.from(userObject).map(([key, value]) => (
          <div key={key}>
            {key} - {value}
          </div>
        ))}
      </div>

      <div className="p-2 justify-center bg-gray-800 text-white">
        <h1>Most recently Used</h1>
        Max Key:- {maxkey} = {userObject.get(maxkey)}
      </div>

      <div className=" p-2 justify-center bg-gray-800 text-white">
        <h1>Least recently used</h1>
        Min Key:- {minkey} = {userObject.get(minkey)}
      </div>
    </div>
  );
}

export default Learning1;
