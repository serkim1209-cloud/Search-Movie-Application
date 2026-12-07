'use client'
import { Spin } from "antd";
import { useEffect, useState } from "react";
export default function Loading() {
  const [load, setLoad] = useState(false);
  useEffect(() => {
    setLoad(true)
  }, []);
 // if (!load) return null;
  return (
    <div className="flex items-center justify-center min-h-screen w-full ">
      <Spin size="large" />
    </div>
  );
}
