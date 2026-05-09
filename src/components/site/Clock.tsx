import { useEffect, useState } from "react";

function formatCT() {
  return (
    new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "America/Chicago",
      hour12: false,
    }).format(new Date()) + " CT"
  );
}

export function Clock() {
  const [t, setT] = useState("·");
  useEffect(() => {
    setT(formatCT());
    const id = setInterval(() => setT(formatCT()), 15000);
    return () => clearInterval(id);
  }, []);
  return <span>{t}</span>;
}
