export default function SectionHeading({ eyebrow, title, description, light = false, centered = false }) {
  return (
    <div className={`section-heading${light ? " heading-light" : ""}${centered ? " text-center" : ""}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="display-title">{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
