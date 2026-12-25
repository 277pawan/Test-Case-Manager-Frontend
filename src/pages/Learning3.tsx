const Learning3 = () => {
  const animals = {
    name: "Dog",
    age: 5,
    breed: "Labrador",
    owner: {
      name: "John",
      address: {
        street: "123 Main St",
        city: "New York",
        state: "NY",
      },
    },
  };

  function checkClone(obj: any): any {
    if (obj === null || typeof obj !== "object") {
      return;
    }

    if (Array.isArray(obj)) {
      const arrCopy: any[] = [];
      for (const item of obj) {
        arrCopy.push(checkClone(item));
      }
      return arrCopy;
    }

    const objCopy: { [key: string]: any } = {};
    for (const key in obj) {
      if (obj.hasOwn(key)) {
        objCopy[key] = checkClone(obj[key]);
      }
    }
    return objCopy;
  }

  function deepClone(obj: unknown): any {
    if (obj === null || typeof obj !== "object") {
      return obj;
    }

    if (Array.isArray(obj)) {
      const arrCopy: any[] = [];
      for (const item of obj) {
        arrCopy.push(deepClone(item));
      }
      return arrCopy;
    }

    const objCopy = {};
    for (const key in obj) {
      if (Object.hasOwn(obj, key)) {
        objCopy[key] = deepClone(obj[key]);
      }
    }
    return objCopy;
  }

  const ans = deepClone(animals);
  ans.owner.address.street = "shivrajpur";
  console.log(ans);
  console.log("Old object", animals);

  return (
    <div className="flex flex-col justify-center items-center p-4 bg-blue-500 text-black">
      <h1 className="font-bold text-4xl">Deep Clone Function</h1>
    </div>
  );
};

export default Learning3;
