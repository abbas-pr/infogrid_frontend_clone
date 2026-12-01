/** Image with gradient placeholder; if the file is missing the gradient stays. */
export default function Media({ src, alt = "", className = "", tint = "from-purple-900/60 to-slate-900" }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${tint} ${className}`}>
      {src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={(e) => e.currentTarget.remove()}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
