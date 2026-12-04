export default function SectionLabel({
  number,
  children,
  light = false,
}: {
  number: string;
  children: string;
  light?: boolean;
}) {
  return (
    <div className={`section-label ${light ? "section-label-light" : ""}`}>
      <span className="section-index">{number}</span>
      <span>{children}</span>
    </div>
  );
}
