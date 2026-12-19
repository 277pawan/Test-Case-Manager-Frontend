import { useEffect, useRef, useState } from "react";

interface ProductItem {
  id: string;
  title: string;
}

interface Product {
  total: number;
  products: ProductItem[];
}
function Learning6() {
  const [selected, setSelected] = useState<ProductItem>(null);
  const [open, setOpen] = useState<boolean>(false);
  const [data, setData] = useState<Product>({ total: 0, products: [] });
  const listref = useRef<HTMLDivElement | null>(null);
  const lastref = useRef<HTMLDivElement | null>(null);
  const hasMore = data.products.length < data.total;

  const fetchdata = async (skip: number) => {
    const res = await fetch(
      `https://dummyjson.com/products?limit=10&skip=${skip}`,
    );
    const data = await res.json();
    console.log(data);
    setData((prev) => ({
      total: data.total,
      products:
        skip === 0 ? data.products : [...prev.products, ...data.products],
    }));
    return;
  };

  useEffect(() => {
    const init = async () => {
      await fetchdata(0);
    };
    init();
  }, []);

  useEffect(() => {
    if (!open || !hasMore) {
      return;
    }
    const observer = new IntersectionObserver(
      (enteries) => {
        if (enteries[0].isIntersecting) {
          fetchdata(data.products.length);
        }
      },
      {
        root: listref.current,
        threshold: 0.1,
      },
    );

    observer.observe(lastref.current);

    return () => observer.disconnect();
  }, [hasMore, open, data.products.length]);

  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="text-black font-bold p-2 text-center">
        Infinite Scrolling
      </h1>
      <div className="relative">
        <button
          className="p-2 text-white bg-black shadow-md shadow-purple-600 rounded"
          type="button"
          onClick={() => setOpen(!open)}
        >
          {selected ? selected.title : "Choose an option"}
        </button>

        {open && (
          <div ref={listref} className="absolute h-48 w-60 overflow-y-scroll">
            {data?.products.map((data) => (
              <p
                className="border-2 border-b-black p-2 cursor-pointer"
                key={data.id}
                onClick={() => setSelected({ id: data.id, title: data.title })}
              >
                {data.title}
              </p>
            ))}
            {hasMore && <div ref={lastref}>{hasMore ? "Loading..." : ""}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

export default Learning6;
