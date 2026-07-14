function Paragraph({ children, className = "" }) {
  return <p className={`max-w-xl text-base leading-8 text-slate-300 sm:text-lg ${className}`}>{children}</p>;
}

export default Paragraph;
