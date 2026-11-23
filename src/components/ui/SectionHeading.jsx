const SectionHeading = ({ eyebrow, title, subtitle, align = "center" }) => {
  const centered = align === "center";
  return (
    <div
      className={`flex flex-col ${
        centered ? "items-center text-center mx-auto" : "items-start text-left"
      } max-w-2xl`}
    >
      {eyebrow && (
        <span className="inline-block bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-ink">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
