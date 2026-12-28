import React, { useEffect, useState } from "react";
import { FaRegImage } from "react-icons/fa";

const MediaImage = ({ src, alt = "", className = "", imageClassName = "h-full w-full object-cover", fallbackClassName = "", iconClassName = "text-3xl", loading = "lazy" }) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  return (
    <span className={`relative block overflow-hidden ${className}`}>
      {(!src || failed || !loaded) && <span aria-label="Image unavailable" className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#252525] via-[#171717] to-[#101010] text-gray-500 ${fallbackClassName}`}><FaRegImage className={iconClassName} /></span>}
      {src && !failed && <img src={src} alt={alt} loading={loading} decoding="async" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} className={`relative block ${imageClassName} ${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-300`} />}
    </span>
  );
};

export default MediaImage;
