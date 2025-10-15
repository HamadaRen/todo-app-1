import { InputContainer, PostButton } from "@/styles/body";
import React from "react";

const Input = () => {
  return (
    <div className="h-full w-full flex items-center justify-center px-4 gap-4">
      <InputContainer placeholder="Todoを入力" />
      <PostButton>POST</PostButton>
    </div>
  );
};

export default Input;
