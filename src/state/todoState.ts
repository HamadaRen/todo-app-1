import { atom } from "jotai";

export const completeAtom = atom<string[]>([]);
export const inProgressAtom = atom<string[]>([]);
export const pendingAtom = atom<string[]>([]);
export const inputValueAtom = atom<string>("");
