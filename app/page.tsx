// import Image from "next/image";
"use client";
import { useState } from "react";

export default function Home() {
  const [result, setResult] = useState(0);
  const [firstVal, setFirstVal] = useState(0);
  const [secondVal, setSecondVal] = useState(0);
  const [history, setHistory] = useState([0, 1]);
  // const styleContainer = (height, width) => {
  //   {
  //     backgroundColor: "white";
  //     width: width;
  //     height: height;
  //     padding: "5px";
  //   }
  // };

  const add = (a: number, b: number) => {
    const res = a + b;
    setHistory([...history, res]);
    return setResult(a + b);
  };

  const sub = (a: number, b: number) => {
    return setResult(a - b);
  };

  const div = (a: number, b: number) => {
    return setResult(a / b);
  };

  const mod = (a: number, b: number) => {
    return setResult(a * b);
  };

  return (
    <div
      style={{
        backgroundColor: "white",
        width: "100vh",
        height: "1500px",
        padding: "5px",
      }}
      // style={styleContainer(200, 300)}
    >
      <div
        style={{
          height: "400px",
          width: "300px",
          borderRadius: "10px",
          borderColor: "grey",
          borderWidth: "2px",
          padding: "5px",
        }}
      >
        <div
          style={{
            height: "30px",
            width: "280px",
            borderRadius: "3px",
            borderColor: "grey",
            borderWidth: "2px",
            padding: "5px",
            display: "flex",
            color: "black",
          }}
          onClick={() => {
            setHistory([]);
          }}
        >
          clr
        </div>
        <div
          style={{
            height: "40px",
            width: "280px",
            paddingTop: "5px",
            display: "flex",
            gap: "2px",
          }}
        >
          <div
            style={{
              height: "30px",
              width: "50%",
              borderRadius: "3px",
              borderWidth: "2px",
              color: "black",
            }}
          >
            <input
              value={firstVal}
              style={{
                width: "100%",
                borderColor: "grey",
                textAlign: "center",
              }}
              type="number"
              onChange={(e) => {
                console.log("11111111111111111111", parseInt(e.target.value));

                setFirstVal(parseInt(e.target.value));
              }}
            ></input>
          </div>
          <div
            style={{
              height: "30px",
              width: "50%",
              borderRadius: "3px",
              borderWidth: "2px",
              color: "black",
            }}
          >
            <input
              value={secondVal}
              style={{
                width: "100%",
                borderColor: "grey",
                textAlign: "center",
              }}
              type="number"
              onChange={(e) => {
                setSecondVal(parseInt(e.target.value));
              }}
            ></input>
          </div>
        </div>

        <div
          style={{
            height: "40px",
            width: "280px",
            paddingTop: "5px",
            display: "flex",
            gap: "2px",
          }}
        >
          <div
            style={{
              height: "30px",
              width: "25%",
              borderRadius: "3px",
              borderColor: "grey",
              borderWidth: "2px",
              padding: "2px",
              color: "black",
              textAlign: "center",
            }}
            onClick={() => {
              add(firstVal, secondVal);
            }}
          >
            +
          </div>
          <div
            style={{
              height: "30px",
              width: "25%",
              borderRadius: "3px",
              borderColor: "grey",
              borderWidth: "2px",
              padding: "2px",
              color: "black",
              textAlign: "center",
            }}
            onClick={() => {
              sub(firstVal, secondVal);
            }}
          >
            -
          </div>
          <div
            style={{
              height: "30px",
              width: "25%",
              borderRadius: "3px",
              borderColor: "grey",
              borderWidth: "2px",
              padding: "2px",
              color: "black",
              textAlign: "center",
            }}
            onClick={() => {
              mod(firstVal, secondVal);
            }}
          >
            *
          </div>
          <div
            style={{
              height: "30px",
              width: "25%",
              borderRadius: "3px",
              borderColor: "grey",
              borderWidth: "2px",
              padding: "2px",
              color: "black",
              textAlign: "center",
            }}
            onClick={() => {
              div(firstVal, secondVal);
            }}
          >
            /
          </div>
        </div>

        <div
          style={{
            height: "50px",
            width: "280px",
            borderRadius: "3px",
            borderColor: "grey",
            borderWidth: "2px",
            padding: "5px",
            color: "black",
            textAlign: "center",
          }}
        >
          {result}
        </div>
        <div
          style={{
            height: "50px",
            width: "280px",
            borderRadius: "3px",
            borderColor: "grey",
            borderWidth: "2px",
            padding: "5px",
            color: "black",
            textAlign: "center",
          }}
        >
          {history.map((dat: number) => (
            // eslint-disable-next-line react/jsx-key
            <div>{dat}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
