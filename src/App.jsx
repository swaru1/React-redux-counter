import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByFive } from "./features/CounterSlice";

const App = () => {
  const num = useSelector((state) => state.counter.count);
  const dispatch = useDispatch()

  return (
    <div className="bg-neutral-200 h-screen flex justify-center items-center">
      <div className="w-80 bg-neutral-100 shadow-md flex flex-col items-center p-6 gap-4 rounded-xl">
        <div className="flex flex-col items-center bg-neutral-200 w-full rounded-xl shadow-inner p-4">
          <h1 className="text-8xl font-semibold bg-neutral-100 shadow-sm rounded-lg flex items-center justify-center text-neutral-600 p-4 w-40">{num}</h1>
        </div>
        <div
          className="*:bg-neutral-200 rounded-xl *:rounded-md p-2 *:px-2 *:py-1 flex justify-center items-center gap-6 *:select-none 
                *:shadow-inner *:active:scale-90 *:w-14 w-full font-extrabold text-neutral-50 text-xl *:text-shadow-xs"
        >
          <button onClick={()=> dispatch(increment())}>++</button>
          <button onClick={()=> dispatch(decrement())}>--</button>
          <button onClick={()=> dispatch(incrementByFive())}>+5</button>
        </div>
      </div>
    </div>
  );
};

export default App;
