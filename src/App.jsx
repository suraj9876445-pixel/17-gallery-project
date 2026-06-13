import Card from "./components/Card";
import axios from "axios";
import { useEffect, useState } from "react";

const Gallery = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `https://picsum.photos/v2/list?page=${index}&limit=30`
        );

        setUserData(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [index]);

  return (
    <div className="bg-black min-h-screen text-white">
      <div className="flex flex-wrap gap-3 p-4">
        {loading ? (
          <h2 className="text-gray-400 text-xl mx-auto mt-10">
            Loading...
          </h2>
        ) : (
          userData.map((elem) => (
            <div key={elem.id}>
              <Card elem={elem} />
            </div>
          ))
        )}
      </div>

      <div className="flex justify-center items-center gap-5 py-5">
        <button
        style={{opacity: index == 1? 0.5 : 1}}
          onClick={() => {
            if (index > 1) {
              setIndex((prev) => prev - 1);
            }
          }}
          className="bg-amber-500 text-black px-4 py-2 rounded font-bold"
        >
          Prev
        </button>

        <h4>Page {index}</h4>

        <button
          onClick={() => {
            setIndex((prev) => prev + 1);
          }}
          className="bg-amber-500 text-black px-4 py-2 rounded font-bold"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Gallery;