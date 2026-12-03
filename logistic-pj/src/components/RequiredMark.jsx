export default function RequiredMark() {
  return (
    <>
      <span className="required-mark" aria-hidden="true"> *</span>
      <span className="visually-hidden"> (obligatorio)</span>
    </>
  );
}
