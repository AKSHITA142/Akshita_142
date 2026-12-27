// External links open in a new tab
export default function Link({ href, className, children }) {
  const external = href.startsWith("http") || href.endsWith(".pdf");
  return (
    <a href={href} className={className} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}
