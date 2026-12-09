import { SpinnerContainer, SpinnerOverlay } from "./spinner.styles";

const Spinner = () => (
  <SpinnerOverlay role="status" aria-label="Loading">
    <SpinnerContainer />
  </SpinnerOverlay>
);

export default Spinner;
