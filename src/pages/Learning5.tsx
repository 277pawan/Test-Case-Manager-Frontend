import { useCallback, useEffect, useRef, useState } from "react";

// Infinite Scrolling
interface Product {
  total: number;
  products: ProductItem[];
}

interface ProductItem {
  id: string;
  title: string;
}
function Learning5() {
  const [data, setData] = useState<Product>({ total: 0, products: [] });
  const [open, setOpen] = useState<boolean>(false);
  const [selected, setSelected] = useState(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const loadRef = useRef<HTMLDivElement | null>(null);
  const hasMore = data.products.length < data.total;

  const fetchData = useCallback(async (skip: number) => {
    const res = await fetch(
      `https://dummyjson.com/products?limit=10&skip=${skip}`,
    );

    const newData: Product = await res.json();
    setData((prev) => ({
      total: newData.total,
      products:
        skip === 0 ? newData.products : [...prev.products, ...newData.products],
    }));
  }, []);

  useEffect(() => {
    const init = async () => {
      await fetchData(0);
    };
    init();
  }, [fetchData]);

  useEffect(() => {
    if (!open || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (enteries) => {
        if (enteries[0].isIntersecting) {
          fetchData(data.products.length);
        }
        console.log(enteries);
      },
      {
        root: scrollRef.current,
        threshold: 0.1,
      },
    );

    observer.observe(loadRef.current);

    return () => observer.disconnect();
  }, [open, hasMore, data.products.length, fetchData]);

  return (
    <div className="bg-purple-700 text-white text-center p-4">
      <h1 className="font-bold text-4xl mb-4">Infinite Scrolling</h1>

      {/* 1. Add a relative wrapper around both the button and the dropdown */}
      <div className="relative inline-block text-left">
        <button
          className="bg-white p-2 rounded text-black w-52"
          type="button"
          onClick={() => setOpen(!open)}
        >
          {selected ? selected.title : "Choose an option..."}
        </button>

        {/* 2. Position the dropdown absolute relative to the wrapper */}
        {open && (
          <div
            ref={scrollRef}
            className="absolute left-0 top-full mt-1 h-48 w-52 p-2 rounded bg-black text-white text-center overflow-y-scroll z-10"
          >
            {data?.products.map((item) => (
              <p
                className="border-b-2 border-white py-1 cursor-pointer hover:bg-gray-800"
                key={item.id}
                onClick={() => {
                  setSelected(item);
                  setOpen(false);
                }}
              >
                {item.title}
              </p>
            ))}

            {hasMore && (
              <div ref={loadRef} className="py-2 text-xs text-gray-400">
                {" "}
                Loading more ....
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Learning5;
