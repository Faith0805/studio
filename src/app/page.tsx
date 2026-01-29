"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dice } from "@/components/dice";
import { Confetti } from "@/components/confetti";
import { Loader2 } from "lucide-react";

export default function Home() {
  const [diceValue, setDiceValue] = useState<number>(6);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [key, setKey] = useState(0);

  const handleRoll = () => {
    setIsRolling(true);
    setShowConfetti(false);
    setKey((prevKey) => prevKey + 1);

    setTimeout(() => {
      const newValue = Math.floor(Math.random() * 6) + 1;
      setDiceValue(newValue);
      setIsRolling(false);
      setShowConfetti(true);
    }, 1000);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      {showConfetti && <Confetti />}
      <div className="flex flex-col items-center space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-5xl font-bold font-headline tracking-tighter sm:text-6xl">
            Roll Mania
          </h1>
          <p className="text-muted-foreground md:text-xl">
            Click the button to roll the dice!
          </p>
        </div>

        <div aria-live="polite">
          <Dice key={key} value={diceValue} isRolling={isRolling} />
          {!isRolling && (
            <span className="sr-only">Dice landed on {diceValue}</span>
          )}
        </div>

        <Button
          onClick={handleRoll}
          disabled={isRolling}
          size="lg"
          className="w-48 text-lg"
        >
          {isRolling ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Rolling...
            </>
          ) : (
            "Roll Dice"
          )}
        </Button>
      </div>
    </main>
  );
}
