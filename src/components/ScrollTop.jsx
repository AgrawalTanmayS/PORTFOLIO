import { useEffect, useState } from "react";

function ScrollTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () =>
      setShow(window.scrollY > 400);

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="
      fixed
      bottom-6
      right-6
      bg-violet-600
      px-4
      py-3
      rounded-full
      shadow-lg
      hover:bg-violet-500
      "
    >
      ↑
    </button>
  );
}

export default ScrollTop;