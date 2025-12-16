import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, skipVal } from "./features/CounterSlice";
import { useState } from "react";

const App = () => {
  const num = useSelector((state) => state.counter.count);
  const dispatch = useDispatch()

  const [numInp, setNumInp] = useState(0)
  
  return (
    <div className="bg-neutral-200 h-screen flex justify-center items-center">
      <div className="w-80 bg-neutral-100 shadow-md flex flex-col items-center p-6 gap-4 [corner-shape:squircle] rounded-2xl">
        <div className="flex flex-col items-center bg-neutral-200 w-full rounded-xl shadow-inner p-4">
          <h1 className="text-8xl font-semibold bg-neutral-100 shadow-sm rounded-lg flex items-center justify-center text-neutral-600 p-4 w-40">{num}</h1>
        </div>
        <input type="text" onChange={(e)=> setNumInp(e.target.value)} placeholder="-skip-" className="p-1 px-2 w-14 text-center bg-neutral-200 flex justify-center items-center rounded-md shadow-inner text-zinc-500 font-semibold text-shadow-2xs"/>
        <div
          className="*:bg-neutral-200 rounded-xl *:rounded-md p-2 *:px-2 *:py-1 flex justify-center items-center gap-6 *:select-none 
                *:shadow-inner *:active:scale-90 *:w-14 w-full font-semibold text-white text-xl *:text-shadow-sm"
        >
          <button onClick={()=> dispatch(increment())}>++</button>
          <button onClick={()=> dispatch(decrement())}>--</button>
          <button onClick={()=> {
            dispatch(skipVal(numInp))
          }}>skip</button>
        </div>
      </div>
    </div>
  );
};

export default App;
