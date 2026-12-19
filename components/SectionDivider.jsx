import { memo } from "react";

const SectionDivider = memo(() => {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="section-divider" />
    </div>
  );
});

SectionDivider.displayName = "SectionDivider";
export default SectionDivider;
