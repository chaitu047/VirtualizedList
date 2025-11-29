import { useState } from "react";

export default function VirtualizedList({ height, width, itemHeight, data }) {
  const [indices, setIndices] = useState([0, Math.floor(height / itemHeight)]);
  const visibleList = data.slice(indices[0], indices[1]);

  const handleScroll = (e) => {
    const { scrollTop } = e.target;
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = startIndex + Math.floor(height / itemHeight);
    setIndices([startIndex, endIndex]);
  };

  return (
    <div
      onScroll={handleScroll}
      className="container"
      style={{ height, width }}
    >
      <div style={{ position: "relative", height: data.length * itemHeight }}>
        {visibleList.map((val, index) => {
          return (
            <div
              className="item"
              style={{
                height: itemHeight,
                position: "absolute",
                top: (indices[0] + index) * itemHeight,
              }}
            >
              {val}
            </div>
          );
        })}
      </div>
    </div>
  );
}
