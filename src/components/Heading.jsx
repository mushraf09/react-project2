function Heading({ children, className = "" }) {
  return <h2 className={`text-3xl font-semibold sm:text-4xl ${className}`}>{children}</h2>;
}

export default Heading;
