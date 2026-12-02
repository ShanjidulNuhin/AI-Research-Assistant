"use client";

import { useEffect, useState } from "react";

export default function BackendStatus() {
  const [status, setStatus] = useState("Connecting to backend...");

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }
        return response.text();
      })
      .then((message) => {
        setStatus(`Connected: ${message}`);
      })
      .catch(() => {
        setStatus("Could not connect to backend");
      });
  }, []);

  return <p>{status}</p>;
}