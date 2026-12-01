/** Image with gradient placeholder; if the file is missing the gradient stays. */
export default function Media({ src, alt = "", className = "", tint = "black" }) {
  return (
    <div className={`relative  overflow-hidden bg-black  justify-center align-center flex text-center ${tint} ${className}`}>
      <p className="mt-6">{src}</p>
    </div>
  );
}
