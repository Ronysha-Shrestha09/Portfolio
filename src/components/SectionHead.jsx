export default function SectionHead({ number, label, title }) {
  return (
    <div className="section-head">
      <p className="eyebrow">{number} — {label}</p>
      <h2>{title}</h2>
    </div>
  );
}
