import { useState, useCallback,useEffect ,useRef} from "react";

function App() {
  const [length, setlength] = useState(15);
  const [AllowedNumber, SetAllowednumber] = useState(false);
  const [Allowedcharcter, SetAllowedCharcter] = useState(false);
  const [password, setpassword] = useState("");
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQQRSTUVWXYZabcdefhgijklmnopqrstuvwxyz";
    if (SetAllowednumber) str += "12346789";
    if (SetAllowedCharcter) str += "@#$%*&^<>";
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setpassword(pass);
  }, [length, AllowedNumber, Allowedcharcter, setpassword]);
useEffect(()=>{
  passwordGenerator()
},[length,AllowedNumber,Allowedcharcter])

const passwordRef= useRef(null)

const copyClipboard=useCallback(()=>{
  passwordRef?.current.select()
  window.navigator.clipboard.writeText(password)
},[password])
  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg text-orange-500 my-8 px-3 py-4 bg-gray-700">
        <h1 className="text-white text-center">password generator</h1>
        <div className="flex shadow overflow-hidden rounded-lg mb-4">
          <input
            type="text"
            value={password}
            className="outline-none py-1 px-3 w-full bg-white"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button className="rounded-xl text-red bg-blue px-3 py-1 shrink-0 cursor-pointer"
          onClick={copyClipboard}
          >
            copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={1}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e)=>{setlength(e.target.value)}}
            />
            <label>length:{length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox" 
            defaultChecked={AllowedNumber}
            id="numberCheck"
            onChange={(prev)=>!prev}
            />
            <label >number</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox" 
            defaultChecked={Allowedcharcter}
            id="charCheck"
            onChange={(prev)=>!prev}
            />
            <label htmlFor="charCheck" >charcter</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
