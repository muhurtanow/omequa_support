import { Link as ReactLink } from "react-router-dom";

const Link = ({ children, to, className }: any) => {
  return (
    <ReactLink
      to={to}
      className={`no-underline hover:underline hover:decoration-primary cursor-pointer ${className}`}
    >
      {children}
    </ReactLink>
  );
};

export default Link;
