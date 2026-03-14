import React, { useState } from "react";

const Calculator = () => {
  const [result, setresult] = useState('')
  const clickHandle = (e) => {
    setresult(result.concat(e.target.value))
  }
  const AllclearScreen =() => {
    setresult("")
  }
  const calculate = ()=>{
try{
setresult(eval(result).toString());
}
catch{
setresult("Error");
}
}
  const delateLast = () => {
    setresult(result.slice(0,-1))
  }
  return (
    <div className="bg-gray-800 text-white w-screen h-screen flex justify-center items-center">
      <div className="main w-64 h-auto bg-gray-900 rounded-2xl border-4 shadow-xl border-gray-100">
        <div className="screen p-3">
          <input
            type="text"
            value={result}
            className="text-black w-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] placeholder-black px-1 bg-gray-100 text-2xl rounded-lg outline-none text-right pt-10"
            placeholder="0"
          />
        </div>
        <div className="brand bg-gray-200 bg-opacity-90 mb-2">
          <h1 className="text-gray-900 text-xs font-bold text-center">
            SHASHI RAJ
          </h1>
        </div>
        <div className="keyword">
          
          <div className="flex justify-between m-2">
            <input
              type="button"
              onClick={AllclearScreen}
              value="AC"
              className="bg-red-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={delateLast}
              value="<"
              className="bg-green-200 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="%"
              className="bg-red-400 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="/"
              className="bg-pink-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
          </div>
          <div className="flex justify-between m-2">
            <input
              type="button"
              onClick={clickHandle}
              value="7"
              className="bg-gray-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="8"
              className="bg-gray-200 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="9"
              className="bg-gray-200 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="*"
              className="bg-yellow-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
          </div>
          <div className="flex justify-between m-2">
            <input
              type="button"
              onClick={clickHandle}
              value="4"
              className="bg-gray-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="5"
              className="bg-gray-200 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="6"
              className="bg-gray-200 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="-"
              className="bg-red-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
          </div>
          <div className="flex justify-between m-2">
            <input
              type="button"
              onClick={clickHandle}
              value="1"
              className="bg-gray-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              value="2"
              onClick={clickHandle}
              
              className="bg-gray-200 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="3"
              className="bg-gray-200 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              value="+"
              className="bg-violet-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
          </div>
           <div className="flex justify-between m-2">
            <input
              type="button"
              onClick={clickHandle}
              value="0"
              className="bg-gray-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={clickHandle}
              value="00"
              className="bg-gray-200 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              value="."
              className="bg-gray-200 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
            <input
              type="button"
              onClick={calculate}
              value="="
              className="bg-orange-300 shadow-md w-12 h-12 rounded-lg text-center text-black font-medium"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
