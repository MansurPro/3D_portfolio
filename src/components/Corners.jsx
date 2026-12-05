// Camera frame marks: four L-shaped hairlines at the corners of a viewing area.
const Corners = ({ inset = "inset-4" }) => (
  <div className={`pointer-events-none absolute ${inset}`} aria-hidden="true">
    <span className="absolute left-0 top-0 size-5 border-l border-t border-ink" />
    <span className="absolute right-0 top-0 size-5 border-r border-t border-ink" />
    <span className="absolute bottom-0 left-0 size-5 border-b border-l border-ink" />
    <span className="absolute bottom-0 right-0 size-5 border-b border-r border-ink" />
  </div>
);
export default Corners;
