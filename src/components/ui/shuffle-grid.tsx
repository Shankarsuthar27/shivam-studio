import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface ImageData {
  id: number;
  src: string;
  category: string;
}

const shuffleData: ImageData[] = [
  {
    id: 1,
    src: "/img1.jpg",
    category: "Wedding",
  },
  {
    id: 2,
    src: "/img2.jpg",
    category: "Fashion",
  },
  {
    id: 3,
    src: "/img3.jpg",
    category: "Portrait",
  },
  {
    id: 4,
    src: "/img4.jpg",
    category: "Studio",
  },
  {
    id: 5,
    src: "/img5.jpg",
    category: "Baby",
  },
  {
    id: 6,
    src: "/img6.jpg",
    category: "Product",
  },
  {
    id: 7,
    src: "/img7.jpg",
    category: "Outdoor",
  },
  {
    id: 8,
    src: "/img8.jpg",
    category: "Portrait",
  },
  {
    id: 9,
    src: "/img9.jpg",
    category: "Couple",
  },
  {
    id: 10,
    src: "/img10.jpg",
    category: "Event",
  },
  {
    id: 11,
    src: "/img11.jpg",
    category: "Commercial",
  },
  {
    id: 12,
    src: "/img1.jpg",
    category: "Fine Art",
  },
  {
    id: 13,
    src: "/img2.jpg",
    category: "Fashion",
  },
  {
    id: 14,
    src: "/img3.jpg",
    category: "Maternity",
  },
  {
    id: 15,
    src: "/img4.jpg",
    category: "Outdoor",
  },
  {
    id: 16,
    src: "/img5.jpg",
    category: "Commercial",
  },
];

const shuffle = (array: ImageData[]) => {
  let currentIndex = array.length,
    randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex],
    ];
  }

  return [...array];
};

export const ShuffleGrid = () => {
  const timeoutRef = useRef<any>(null);
  const [squares, setSquares] = useState(shuffleData);

  const shuffleSquares = () => {
    setSquares((prev) => shuffle([...prev]));
    timeoutRef.current = setTimeout(shuffleSquares, 3000);
  };

  useEffect(() => {
    shuffleSquares();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="grid grid-cols-4 grid-rows-4 h-[450px] gap-2 md:h-[550px] lg:h-[600px] w-full">
      {squares.map((sq) => (
        <motion.div
          key={sq.id}
          layout
          transition={{ type: "spring", stiffness: 250, damping: 30 }}
          className="w-full h-full rounded-md border border-neutral-800 bg-neutral-900 overflow-hidden relative group"
        >
          <img
            src={sq.src}
            alt={sq.category}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 filter brightness-90 group-hover:brightness-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
            <span className="text-[10px] tracking-widest text-[#D4AF37] uppercase font-semibold">
              {sq.category}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
