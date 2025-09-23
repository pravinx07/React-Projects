import "./App.css";

function App() {
  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="text-3xl text-center p-4">Calculator</h1>
      <div className="flex pt-25  w-[410px] h-[100px] border-full border-1 rounded-t-lg border-blue-300">
        <input type="number" className="bg-gray-400  w-[400px" />
      </div>
      <div>
        <div className="flex flex-wrap w-[410px] h-[400px] border-1 border-blue-500 rounded-b-lg pt-1">
        <div className=" flex border-1 w-[100px] hover:cursor-pointer h-[95px] items-center bg-orange-300 justify-center">
          <button className="text-4xl font-bold ">-</button>
        </div>
        <div className=" flex border-1 w-[100px] hover:cursor-pointer bg-orange-300 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold">+</button>
        </div>
        <div className=" flex border-1 w-[100px]  hover:cursor-pointer bg-orange-300 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold ">*</button>
        </div>

        <div className=" flex border-1 w-[100px]  bg-orange-300 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold">/</button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            1
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            2
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            3
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            4
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            5
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            6
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            8
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            9
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            0
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-xl font-bold text-white hover:cursor-pointer">
            Clear
          </button>
        </div>
        <div className=" flex border-1 w-[100px] bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-4xl font-bold text-white hover:cursor-pointer">
            =
          </button>
        </div>
        <div className=" flex border-1 w-[100px]  bg-purple-500 h-[95px] items-center justify-center">
          <button className="text-xl font-bold text-white hover:cursor-pointer ">
            back
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}

export default App;
