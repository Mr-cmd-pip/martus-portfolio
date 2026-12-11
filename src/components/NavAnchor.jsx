import { Link, useLocation } from 'react-router-dom';

/** In-page anchor on the home page, router link to /#section from anywhere else. */
export default function NavAnchor({ href, children, ...rest }) {
  const isHome = useLocation().pathname === '/';
  return isHome ? (
    <a href={href} {...rest}>{children}</a>
  ) : (
    <Link to={`/${href}`} {...rest}>{children}</Link>
  );
}
