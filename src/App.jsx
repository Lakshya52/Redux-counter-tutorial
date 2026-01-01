import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
  decrementByAmount,
  resetValue,
} from "./redux/features/counterSlice.js";

const App = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const [amount, setAmount] = useState(0);
  return (
    <>
      <div className="flex flex-col w-dvw items-start justify-center gap-[1vw] p-[10vw] text-[1vw]">
        <h1 className=" text-[2vw] ">COUNTER : {count} </h1>
        <p className="max-w-[40vw] text-left text-xl mb-[2vw] text-[1vw]">
          This is just a simple counter application created in the learning
          process of redux toolkit. To increase / decrease the amount by 1. And
          increase / decrease by entering a special number. This project also
          have a reset button, so that you can reset the value to zero, but it
          won't reset your life, so stay positive !
        </p>

        <div className="flex gap-[1vw]">
          <button onClick={() => dispatch(increment())}>INCREASE 1</button>
          <button onClick={() => dispatch(decrement())}>DECREASE 1</button>
          <button onClick={() => dispatch(resetValue())}>RESET TO 0</button>
        </div>

        <div className="flex gap-[1vw]">
          <input
            type="number"
            // value={amount}
            placeholder="Increase by"
            onChange={(e) => setAmount(Number(e.target.value))}
          />
          <button onClick={() => dispatch(incrementByAmount(amount))}>
            INCREASE BY ENTERED NUMBER
          </button>
        </div>

        <div className="flex gap-[1vw]">
          <input
            type="number"
            // value={amount}
            placeholder="Decrease by"
            onChange={(e) => setAmount(Number(e.target.value))}
          />
          <button onClick={() => dispatch(decrementByAmount(amount))}>
            DECREASE BY ENTERED NUMBER
          </button>
        </div>
        <p className="text-center">
          <span className="text-red-700">Note :</span> The value can be negative
          here, but stay positive !
        </p>
      </div>
    </>
  );
};

export default App;
