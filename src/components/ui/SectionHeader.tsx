import * as React from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  narrow?: boolean;
  align?: "center" | "left";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  narrow = false,
  align = "center",
}) => {
  const alignCls = align === "center" ? "text-center" : "text-left";
  const maxWidth = narrow ? "max-w-3xl" : "max-w-5xl";

  return (
    <div className={`mx-auto mb-20 ${alignCls} ${maxWidth}`}>
      {eyebrow && (
        <span className="block text-[10px] font-heading font-semibold tracking-widest uppercase text-champagne mb-5">
          {eyebrow}
        </span>
      )}
      <h2
        className="text-h1 font-heading font-bold mb-6 text-balance tracking-tight"
      >
        {title}
      </h2>
      {description && (
        <p className="section-intro text-slate-400 mb-0">{description}</p>
      )}
    </div>
  );
};
