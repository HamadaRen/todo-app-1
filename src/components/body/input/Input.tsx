import { pendingAtom } from "@/state/todoState";
import { InputContainer, PostButton } from "@/styles/body";
import { useAtom } from "jotai";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Input = () => {
  const [pendingTodo, setPendingTodo] = useAtom(pendingAtom);
  const [newTodo, setNewTodo] = useState<string>("");
  const handlePost = (todo: string) => {
    if (todo === "") {
      return toast.error("todoが入力されていません");
    }
    setPendingTodo([todo, ...pendingTodo]);
    toast.success("todoが登録されました！");
  };
  const handleChangeNewTodo = (e: {
    target: { value: React.SetStateAction<string> };
  }) => {
    setNewTodo(e.target.value);
  };
  return (
    <>
      <Toaster />
      <div className="h-full w-full flex items-center justify-center px-4 gap-4">
        <InputContainer
          placeholder="Todoを入力"
          onChange={handleChangeNewTodo}
        />
        <PostButton onClick={() => handlePost(newTodo)}>POST</PostButton>
      </div>
    </>
  );
};

export default Input;
