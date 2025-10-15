import React from "react";
import Header from "./header/Header";
import Body from "./body";

const Container = () => {
  return (
    <div className="h-100 w-full grid grid-rows-[5rem_1fr]">
      <Header />
      <Body />
    </div>
  );
};

export default Container;
