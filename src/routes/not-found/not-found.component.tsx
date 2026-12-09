import { Link } from "react-router";

import { NotFoundContainer } from "./not-found.styles";

const NotFound = () => (
  <NotFoundContainer>
    <h2>Page not found</h2>
    <Link to="/">Back to the homepage</Link>
  </NotFoundContainer>
);

export default NotFound;
