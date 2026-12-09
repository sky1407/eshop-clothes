import styled from "styled-components";

import { SpinnerContainer } from "../spinner/spinner.styles";

export const BaseButton = styled.button`
  min-width: 165px;
  width: auto;
  height: 50px;
  letter-spacing: 0.5px;
  line-height: 50px;
  padding: 0 35px;
  font-size: 15px;
  background-color: black;
  color: white;
  text-transform: uppercase;
  font-family: "Open Sans", sans-serif;
  font-weight: bolder;
  border: 1px solid black;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;

  &:hover:not(:disabled) {
    background-color: white;
    color: black;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }
`;

export const GoogleSignInButton = styled(BaseButton)`
  background-color: #4285f4;
  border-color: #4285f4;

  &:hover:not(:disabled) {
    background-color: #357ae8;
    color: white;
  }
`;

export const InvertedButton = styled(BaseButton)`
  background-color: white;
  color: black;

  &:hover:not(:disabled) {
    background-color: black;
    color: white;
  }
`;

export const ButtonSpinner = styled(SpinnerContainer)`
  width: 30px;
  height: 30px;
`;
