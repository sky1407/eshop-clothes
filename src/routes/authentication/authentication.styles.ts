import styled from "styled-components";

export const AuthenticationContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 40px;
  width: 900px;
  max-width: 100%;
  margin: 30px auto;

  @media screen and (max-width: 800px) {
    justify-content: center;
  }
`;
