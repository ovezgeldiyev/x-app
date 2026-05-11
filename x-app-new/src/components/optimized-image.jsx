// components/optimized-image.tsx
import React from "react";

const OptimizedImage = ({
  src,
  alt,
  width,
  height,
  mobileSrc,
  mobileWidth,
  mobileHeight,
  className = "",
  priority = false,
  breakpoint = "768px",
}) => {
  if (mobileSrc) {
    return (
      <picture className={className}>
        <source media={`(max-width: ${breakpoint})`} srcSet={mobileSrc} />
        <img
          src={src}
          alt={alt}
          width={mobileWidth}
          height={mobileHeight}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      loading={priority ? "eager" : "lazy"}
      style={{
        width: "100%",
        height: "auto",
        aspectRatio: `${width}/${height}`,
      }}
    />
  );
};

export { OptimizedImage };
