import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function Projects({ items }) {
  const containerRef = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const [preview, setPreview] = useState(null); // { top, left, width, item }
  const [animKey, setAnimKey] = useState(0);

  // Close on ESC
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setActiveId(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Reposition preview when active changes
  useLayoutEffect(() => {
    if (!activeId) {
      setPreview(null);
      return;
    }

    const container = containerRef.current;
    const row = container?.querySelector(`[data-id="${activeId}"]`);
    if (!container || !row) return;

    const c = container.getBoundingClientRect();
    const r = row.getBoundingClientRect();

    // Centered floating card ABOVE the clicked row (like your screenshots)
    const cardWidth = Math.min(420, c.width * 0.55);
    const left = r.left - c.left + (r.width / 2 - cardWidth / 2);
    const top = r.top - c.top + 10; // slightly over the row

    const item = items.find((x) => x.id === activeId);

    setAnimKey((k) => k + 1); // restart pop animation
    setPreview({
      top: Math.max(0, top - 85),
      left: Math.max(10, Math.min(left, c.width - cardWidth - 10)),
      width: cardWidth,
      item,
    });
  }, [activeId, items]);

  // Close if click outside preview
  useEffect(() => {
    function onDown(e) {
      if (!activeId) return;
      const container = containerRef.current;
      if (!container) return;

      const previewEl = container.querySelector(".previewCard");
      if (previewEl && previewEl.contains(e.target)) return;

      const clickedRow = container.querySelector(`[data-id="${activeId}"]`);
      if (clickedRow && clickedRow.contains(e.target)) return;

      setActiveId(null);
    }
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [activeId]);

  return (
    <div className="projectsBox" ref={containerRef}>
      <div className="projectList">
        {items.map((it) => (
          <button
            key={it.id}
            data-id={it.id}
            className={`projectRow ${it.color} ${activeId === it.id ? "active" : ""}`}
            onClick={() => setActiveId((v) => (v === it.id ? null : it.id))}
            type="button"
          >
            <div className="rowLeft">
              <div className="rowTitle">{it.title}</div>
            </div>
            <div className="rowRight">
              <div className="rowDesc">{it.desc}</div>
            </div>
          </button>
        ))}
      </div>

      {/* Floating preview */}
      {preview && (
        <div
          key={animKey}
          className="previewCard"
          style={{
            top: preview.top,
            left: preview.left,
            width: preview.width,
          }}
        >
          <div className="previewInner">
            <div className="previewHeader">{preview.item.preview?.title || preview.item.title}</div>

            <div className="previewMedia">
              {(preview.item.preview?.images || []).slice(0, 2).map((src, idx) => (
                <div className="previewShot" key={idx}>
                  <img src={src} alt="" draggable="false" />
                </div>
              ))}
            </div>

            {/* small “tabs” style (matches the airline card feeling) */}
            <div className="previewTabs">
              <span className="tab">Visualizations</span>
              <span className="tab tabActive">View Data</span>
              <span className="tab">Export</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
