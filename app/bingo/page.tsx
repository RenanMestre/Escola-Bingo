import type { Metadata } from "next";
import BingoClient from "./BingoClient";

export const metadata: Metadata = {
  title: "E.M. Carolina Moreira da Silva - Bingo Game",
  description: "Página do jogo de bingo da Escola Municipal Carolina Moreira da Silva",
};

export default function Page() {
  return <BingoClient />;
}