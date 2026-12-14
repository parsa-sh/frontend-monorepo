import { useState } from "react";
import { Button } from "@repo/ui";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
   const [count, setCount] = useState(0);

   return (
      <>
         <section id="center">
            <div className="hero">
               <img
                  src={heroImg}
                  className="base"
                  width="170"
                  height="179"
                  alt=""
               />
               <img src={reactLogo} className="framework" alt="React logo" />
               <img src={viteLogo} className="vite" alt="Vite logo" />
            </div>
            <div>
               <h1>Get started</h1>
               <p>
                  Edit <code>src/App.tsx</code> and save to test{" "}
                  <code>HMR</code>
               </p>
            </div>
            <button
               type="button"
               className="counter"
               onClick={() => setCount((count) => count + 1)}
            >
               Count Number is {count}
            </button>
         </section>

         <div className="ticks"></div>

         <section id="next-steps">
            <div style={{ display: "flex", gap: "12px", padding: "24px" ,justifyContent: "center"}}>
               <Button variant="primary">Primary</Button>
               <Button variant="secondary">Secondary</Button>
               <Button variant="danger">Danger</Button>
               <Button disabled>Disabled</Button>
            </div>
         </section>
         <div className="ticks"></div>
         <section id="footer">
            <p>
               This is a <code>Vite</code> + <code>React</code> +{" "}
               <code>TypeScript</code> project.
            </p>
         </section>
      </>
   );
}

export default App;
