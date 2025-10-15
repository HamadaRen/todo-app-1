import { styled } from "styled-components";
import { COLORS } from "./color";

export const TodoContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 10rem 4rem;
  gap: 3rem;
`;

export const CompletedContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  border: 3px solid #eaa221;
  border-radius: 5px;
  justify-content: center;
  color: #000;
  font-weight: 700;
  font-size: 20px;
`;

export const InputContainer = styled.input`
  width: 30rem;
  height: 3rem;
  padding: 0.25rem;
  background-color: white;
  display: flex;
  align-items: center;
  border: 2px solid #50c878;
  color: #000;
  &:focus {
    border: 2px solid #50c878;
    outline: none;
  }
`;

export const PostButton = styled.div`
  min-width: 5rem;
  height: 3rem;
  padding: 0.25rem;
  background-color: ${COLORS.BG_GREEN};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  &:hover {
    opacity: 0.8;
  }
`;
