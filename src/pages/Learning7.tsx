import { useEffect, useState } from "react";

interface product {
  id: string;
  title: string;
}
function Learning7() {
  const [open, setOpen] = useState<boolean>(false);
  const [data, setData] = useState<product[]>([]);
  const [selected, setSelected] = useState<string[]>([]);

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelected((prev) => [...prev, e.target.value]);
    } else if (!e.target.checked) {
      setSelected((prev) => prev.filter((item) => item !== e.target.value));
    }
  };

  const fetchdata = async () => {
    const res = await fetch(`https://dummyjson.com/products?limit=20&skip=0`);
    const data = await res.json();
    setData(data.products);
    return;
  };

  useEffect(() => {
    const init = async () => {
      await fetchdata();
    };
    init();
  }, [open]);

  return (
    <div>
      <h1 className="text-3xl font-bold font-serif p-2 bg-purple-800 text-white text-center">
        Implementing Multi Select Box
      </h1>

      <div className="relative">
        <button
          type="button"
          className="border-2 shadow-sm shadow-purple-600 border-blue-800 m-2 rounded p-2 bg-blue-300 font-medium text-black text-2xl"
          onClick={() => setOpen(!open)}
        >
          Select your options
        </button>

        {open && (
          <div className="h-48 w-72 bg-black text-white overflow-y-scroll p-2">
            {data.map((data) => (
              <label
                className="w-full inline-block p-2 border-b-2 border-white"
                key={data.id}
              >
                <input
                  type="checkbox"
                  className="m-1"
                  value={data.title}
                  onChange={(e) => handleSelect(e)}
                />
                {data.title}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="m-4 text-md font-medium bg-orange-800 text-white">
        {selected.map((data, index) => (
          <p className="text-xl p-2" key={index}>
            {data}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Learning7;
