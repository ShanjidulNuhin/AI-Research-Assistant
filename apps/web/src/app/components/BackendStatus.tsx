
"use client";

import { useEffect, useState } from "react";

export default function BackendStatus() {
  const [status, setStatus] = useState("Checking backend...");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }
        return response.json();
      })
      .then((data) => {
        setStatus(`Connected: ${data.message}`);
      })
      .catch(() => {
        setStatus("Could not connect to backend");
      });
  }, []);

  return <p>{status}</p>;
}
