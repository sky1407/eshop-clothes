import styled from "styled-components";

import Button from "../button/button.component";

export const PaymentFormContainer = styled.div`
  width: 100%;
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const FormContainer = styled.form`
  min-width: 500px;
  max-width: 100%;

  @media screen and (max-width: 800px) {
    min-width: 100%;
  }
`;

export const TestCardHint = styled.p`
  font-size: 14px;
  color: grey;
  margin: 0 0 20px;
`;

export const StatusMessage = styled.p<{ $isError: boolean }>`
  font-size: 15px;
  margin: 20px 0 0;
  color: ${({ $isError }) => ($isError ? "#c0392b" : "#1e8449")};
`;

export const PaymentButton = styled(Button)`
  margin-left: auto;
  margin-top: 30px;
`;
