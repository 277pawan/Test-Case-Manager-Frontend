import { IndianRupee, Stars } from "lucide-react";
import { useEffect, useState } from "react";

interface Product {
  id: string;
  images: string[];
  title: string;
  price: number;
  rating: number;
  description: string;
}
function Learning8() {
  const [data, setData] = useState<Product[]>([]);
  const fetchData = async () => {
    const res = await fetch("https://dummyjson.com/products?limit=10");
    const data = await res.json();
    console.log(data);
    setData(data.products);
  };
  useEffect(() => {
    const init = async () => {
      await fetchData();
    };
    init();
  }, []);
  console.log(data);
  return (
    <div className="min-h-screen w-full">
      <h1 className="text-black m-4 text-center text-4xl font-bold">
        InfiniteScroll
      </h1>
      <div className="flex h-[800px] overflow-y-scroll flex-col items-center">
        {data.map((data, index) => (
          <div key={index} className="w-[600px] bg-orange-300 m-2 p-4 shrink-0">
            <div className="h-[450px] bg-pink-600 overflow-hidden">
              <img
                src={data.images[0]}
                alt=""
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-1 mt-2">
              <div className="flex gap-4">
                <p className="flex items-center gap-1 font-bold text-2xl">
                  <Stars color="red" /> {data.rating}
                </p>
                <p className="flex items-center gap-1 font-bold text-2xl">
                  <IndianRupee color="white" /> {data.price}
                </p>
              </div>
              <p className="font-bold text-xl">{data.title}</p>
              <p className="font-bold text-xl">{data.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Learning8;
