const icons = {
  note: <><path d="M14 8h15l7 7v25H14z" /><path d="M19 21h12M19 27h12M19 33h7" /></>,
  hall: <><path d="M8 19 24 9l16 10z" /><path d="M12 23v13M20 23v13M28 23v13M36 23v13M8 40h32" /></>,
  shield: <><path d="M24 7l15 5v12c0 9-6 14-15 18C15 38 9 33 9 24V12z" /><path d="m17 24 5 5 9-10" /></>,
  peak: <><path d="M5 39 18 16l9 15 5-7 11 15z" /><circle cx="33" cy="13" r="4" /></>,
  plus: <path d="M24 13v22M13 24h22" />,
};

/* One door: frame, dark room behind it, and a leaf that swings on its left edge. */
export default function Door({ name, kind, icon, color, curve, children }) {
  return (
    <span className="door" style={{ '--c': color }} data-curve={curve}>
      <span className="casing" />
      <span className="opening">{children}</span>
      <span className="leaf">
        <span className="front">
          <span className="porthole"><svg viewBox="0 0 48 48" aria-hidden="true">{icons[icon]}</svg></span>
          <span className="sign"><b>{name}</b><small>{kind}</small></span>
          <span className="ribs" />
          <span className="pull" />
        </span>
        <span className="rear" />
      </span>
      <span className="spill" />
    </span>
  );
}
