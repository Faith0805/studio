"use client";

import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from "lucide-react";
import type { LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

type DiceProps = {
  value: number;
  isRolling: boolean;
};

const diceIcons = [
  (props: LucideProps) => <Dice1 {...props} />,
  (props: LucideProps) => <Dice2 {...props} />,
  (props: LucideProps) => <Dice3 {...props} />,
  (props: LucideProps) => <Dice4 {...props} />,
  (props: LucideProps) => <Dice5 {...props} />,
  (props: LucideProps) => <Dice6 {...props} />,
];

export function Dice({ value, isRolling }: DiceProps) {
  const Icon = diceIcons[value - 1];

  return (
    <div
      className={cn(
        "p-4 rounded-lg shadow-lg bg-card",
        isRolling && "animate-roll"
      )}
    >
      <Icon className="w-32 h-32 text-primary" />
    </div>
  );
}
