import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increaseBy1, increaseBy10, decreaseBy1, decreaseBy10 } from "../app/counterSlice";

const Counter = () => {
  const count = useSelector((state) => state.counter);
  console.log(count);
  const dispatch = useDispatch()

  return (
    <div>
      <h2>Counter value:{count}</h2>
      <button onClick={()=>dispatch(increaseBy1())}>Increaseby1</button>
      <button onClick={()=>dispatch(increaseBy10())}>Increaseby10</button>
      <button onClick={()=>dispatch(decreaseBy1())}>Decreaseby1</button>
      <button onClick={()=>dispatch(decreaseBy10())}>Decreaseby10</button>
      {/* <button onClick={()=>}>Reset</button> */}
    </div>
  );
};

export default Counter;
