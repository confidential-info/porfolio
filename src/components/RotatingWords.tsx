import { useEffect, useState } from "react";

const roles = [
  "Full Stack Developer",
  "Next.js Developer",
  "Software Developer",
];

export default function RotatingWords() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % roles.length);
        setVisible(true);
      }, 300);
    }, 2500); // for now change every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className={`inline-block transition-all duration-300 ease-in-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      {roles[index]}
    </span>
  );
}
