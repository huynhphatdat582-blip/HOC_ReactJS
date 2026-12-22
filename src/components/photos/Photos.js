import React, { useEffect, useState } from "react";
import axios from "axios";
import PhotoItem from "./PhotoItem";
import "./Photos.css";

export default function Photos() {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("loading");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setStatus("loading");
      try {
        const { data } = await axios.get("https://picsum.photos/v2/list", {
          params: { page, limit: 8 }, signal: controller.signal
        });
        if (controller.signal.aborted) return;
        setPhotos(prev => [...prev, ...data]);
        setStatus(data.length < 8 ? "end" : "ready");
      } catch (err) {
        if (!controller.signal.aborted) setStatus("error");
      }
    }
    load();
    return () => controller.abort();
  }, [page, retry]);
  return <section>
    <div className="gallery">
      {photos.map(p => <PhotoItem key={p.id} photo={p} />)}
    </div>
    {status === "loading" && <p>Đang tải...</p>}
    {status === "error" && <button onClick={() => {
      setStatus("loading"); setRetry(r => r + 1);
    }}>Lỗi tải ảnh. Thử lại</button>}
    <button disabled={status !== "ready"} onClick={() => {
      setStatus("loading"); setPage(p => p + 1);
    }}>{status === "end" ? "Đã tải hết" : "Load More"}</button>
  </section>;
}
