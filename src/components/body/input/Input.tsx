import { pendingAtom, inputValueAtom } from "@/state/todoState";
import { InputContainer, PostButton } from "@/styles/body";
import { useAtom } from "jotai";
import React from "react";
import toast, { Toaster } from "react-hot-toast";

const Input = () => {
  const [pendingTodo, setPendingTodo] = useAtom(pendingAtom);
  const [newTodo, setNewTodo] = useAtom(inputValueAtom);
  const handlePost = (todo: string) => {
    if (todo === "") {
      return toast.error("todoが入力されていません");
    }
    setPendingTodo([todo, ...pendingTodo]);
    setNewTodo("");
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
          value={newTodo}
          onChange={handleChangeNewTodo}
        />
        <PostButton onClick={() => handlePost(newTodo)}>POST</PostButton>
      </div>
    </>
  );
};

export default Input;
