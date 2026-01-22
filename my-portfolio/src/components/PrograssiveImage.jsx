import { useEffect, useState } from "react";

export default function ProgressiveImage({ src, placeholder, alt, className }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    const img = new Image();
    img.src = src;
    img.onload = () => setLoaded(true);
  }, [src]);

  return (
    <div className={`pimg ${className || ""}`}>
      {placeholder && (
        <img
          className={`pimgLayer pimgPlaceholder ${loaded ? "hide" : ""}`}
          src={placeholder}
          alt={alt}
          draggable="false"
        />
      )}
      <img
        className={`pimgLayer pimgFull ${loaded ? "show" : ""}`}
        src={src}
        alt={alt}
        draggable="false"
      />
    </div>
  );
}
