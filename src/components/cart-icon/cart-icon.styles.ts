import styled from "styled-components";

export const ShoppingIcon = styled.img`
  width: 24px;
  height: 24px;
`;

export const CartIconContainer = styled.button`
  width: 45px;
  height: 45px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: none;
  border: none;
  padding: 0;
`;

export const ItemCount = styled.span`
  position: absolute;
  font-size: 10px;
  font-weight: bold;
  bottom: 12px;
`;
