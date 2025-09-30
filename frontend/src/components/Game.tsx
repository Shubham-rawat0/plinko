import { useEffect, useRef, useState } from "react";
import { BallManager } from "../game/classes/BallManager";
import axios from "axios";

export function Game() {
  const [ballManager, setBallManager] = useState<BallManager>();
  const [mult, setMult] = useState<number | null>(null);
  const [money, setMoney] = useState<string>(""); 
  const [balance, setBalance] = useState<number>(10); 
  const [result, setResult] = useState<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const multTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      const manager = new BallManager(canvasRef.current);
      setBallManager(manager);
    }
  }, [canvasRef]);

  const handleAddBall = async () => {
    const bet = Number(money);
    if (!ballManager || money.trim() === "" || bet <= 0) return;

   
    const roundedBalance = Math.round(balance * 100) / 100;
    const roundedBet = Math.round(bet * 100) / 100;

    if (roundedBet > roundedBalance) {
      alert("You cannot bet more than your balance!");
      return;
    }

    if (multTimeout.current) {
      clearTimeout(multTimeout.current);
      multTimeout.current = null;
    }

    setBalance((prev) => Math.round((prev - roundedBet) * 100) / 100);

    setMult(NaN); 
    setResult(null);

    const response = await axios.post("http://localhost:3000/game", {
      data: 1,
    });

    ballManager.addBall(response.data.point);

    multTimeout.current = setTimeout(() => {
      const multiplier = response.data.multiplier;
      const winnings = Math.round(roundedBet * multiplier * 100) / 100;

      setMult(multiplier);
      setResult(winnings);

      setBalance((prev) => Math.round((prev + winnings) * 100) / 100);

      multTimeout.current = null;
    }, 3000);
  };

  return (
    <div className="flex flex-row justify-center items-start p-5">
      <canvas ref={canvasRef} width={800} height={800}></canvas>

      <div className="flex flex-col ml-5 space-y-4">
        <p className="text-white font-bold">Balance: {balance.toFixed(2)}</p>

        <label className="text-white font-bold">
          Enter Amount:
          <input
            type="number"
            placeholder="Enter your amount"
            className="ml-2 p-1 rounded border text-black placeholder-black"
            value={money}
            onChange={(e) => setMoney(e.target.value)}
          />
        </label>

        <button
          className="bg-green-400 h-10 rounded-lg text-center px-5 font-bold hover:bg-green-500 transition-all"
          onClick={handleAddBall}
          disabled={balance <= 0 || Number(money) <= 0} 
        >
          Drop Ball
        </button>

        <p className="text-white font-semibold">
          {mult === null
            ? ""
            : isNaN(mult)
            ? "Calculating..."
            : `Multiplier: ${mult}x`}
        </p>

        {result !== null && (
          <p className="text-yellow-400 font-bold">
            Result: {result.toFixed(2)}
          </p>
        )}
      </div>
    </div>
  );
}
