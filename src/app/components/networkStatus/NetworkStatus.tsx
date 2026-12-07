"use client";
import { useState, useEffect } from "react";
import { Modal } from "antd";

export default function Network() {
  const [status, setStatus] = useState<boolean>(true);
  useEffect(() => {
    setStatus(navigator.onLine);
    const hendleOnline = () => setStatus(true);
    const hendleOffline = () => setStatus(false);

    window.addEventListener("online", hendleOnline);
    window.addEventListener("offline", hendleOffline);
    return () => {
      window.removeEventListener("online", hendleOnline);
      window.removeEventListener("offline", hendleOffline);
    };
  }, []);
  if (status) return null;
  return (
<Modal
      open={!status}
      title="Нет интернет-подключения"
      footer={null}
      closable={false}
      centered
    >
      <p>Проверьте подключение к сети</p>
    </Modal>
  );
}
