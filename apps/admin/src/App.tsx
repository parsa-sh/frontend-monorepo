import { useState } from "react";
import { Button } from "@repo/ui";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
   const [count, setCount] = useState(0);
   console.log("API URL:", import.meta.env.VITE_API_URL);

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
               <h1>Turborepo Frontend</h1>
               <p>
                  This app is using Turborepo to manage multiple packages and
                  applications in a single repository with shared UI components.
               </p>
            </div>
            <Button onClick={() => setCount((count) => count + 1)}>
               Count number is {count}
            </Button>
         </section>

         <div className="ticks"></div>

         <section id="next-steps">
            <div
               style={{
                  display: "flex",
                  gap: "12px",
                  padding: "24px",
                  justifyContent: "center",
               }}
            >
               <Button
                  variant="primary"
                  onClick={() => alert("Shared Button with Primary variant")}
               >
                  Primary
               </Button>
               <Button
                  variant="secondary"
                  onClick={() => alert("Shared Button with Secondary variant")}
               >
                  Secondary
               </Button>
               <Button
                  variant="danger"
                  onClick={() => alert("Shared Button with Danger variant")}
               >
                  Danger
               </Button>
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
