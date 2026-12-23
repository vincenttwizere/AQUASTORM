import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Button({ to, href, children, variant = "primary", className = "", ...props }) {
  const classes = `button button-${variant} ${className}`.trim();
  const content = <>{children}<ArrowUpRight size={17} aria-hidden="true" /></>;
  if (to) return <Link className={classes} to={to} {...props}>{content}</Link>;
  if (href) return <a className={classes} href={href} {...props}>{content}</a>;
  return <button className={classes} type="button" {...props}>{content}</button>;
}
