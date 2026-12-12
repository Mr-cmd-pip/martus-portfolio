import { Link, useLocation } from 'react-router-dom';
import { isHomePath } from '../scroll';

/** On the home page a plain link (scrolled by the document click handler in scroll.js); elsewhere a router link to the same path. */
export default function NavAnchor({ href, children, ...rest }) {
  return isHomePath(useLocation().pathname) ? (
    <a href={href} {...rest}>{children}</a>
  ) : (
    <Link to={href} {...rest}>{children}</Link>
  );
}
