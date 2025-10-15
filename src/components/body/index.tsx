"use client";
import { TodoContainer, CompletedContainer } from "@/styles/body";
import React from "react";
import Input from "./input/Input";

const Body = () => {
  return (
    <div className="h-[calc(100vh-5rem)] w-full bg-[#FFFFF0] grid grid-rows-[5rem_1fr]">
      <Input />
      <TodoContainer>
        <CompletedContainer>未完了</CompletedContainer>
        <CompletedContainer>対応中</CompletedContainer>
        <CompletedContainer>完了</CompletedContainer>
      </TodoContainer>
    </div>
  );
};

export default Body;
