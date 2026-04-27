import { useEffect, useState } from "react";
import "./SingleColor.css";

const SingleColor = ({ rgb, weight, index, hexColor }) => {
  const [alert, setAlert] = useState(false);
  const bcg = rgb.join(",");
  const hexValue = `#${hexColor}`;

  // Calculate luminance to determine if we should use light or dark text
  // Using the standard relative luminance formula
  const [r, g, b] = rgb;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b);
  const useLightText = luminance < 150;

  useEffect(() => {
    const timeOut = setTimeout(() => {
      setAlert(false);
    }, 2000);
    return () => clearTimeout(timeOut);
  }, [alert]);

  return (
    <article
      className={`color ${useLightText ? "color-light" : ""}`}
      style={{
        backgroundColor: `rgb(${bcg})`,
      }}
      onClick={() => {
        setAlert(true);
        navigator.clipboard.writeText(hexValue);
      }}
    >
      <div className="color-info">
        <p className="percent-value">{weight}%</p>
        <p className="color-value">{hexValue}</p>
      </div>
      {alert && <p className="alert">Copied!</p>}
    </article>
  );
};

export default SingleColor;
