import { COLORS } from "@/styles/color";
import React from "react";

const Header = () => {
  return (
    <div
      className="h-full w-full flex justify-center items-center text-3xl font-bold"
      style={{ background: `${COLORS.BG_GREEN}` }}
    >
      Todoリスト
    </div>
  );
};

export default Header;
