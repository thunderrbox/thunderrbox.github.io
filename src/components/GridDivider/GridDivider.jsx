import './GridDivider.css';

export default function GridDivider() {
  return (
    <div className="grid-divider">
      <div className="grid-divider-line" />
      <div className="grid-divider-cross" />
      <div className="grid-divider-line" />
    </div>
  );
}
