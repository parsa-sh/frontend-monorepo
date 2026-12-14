"use client";

import Image from "next/image";
import { Button } from "@repo/ui";

export default function Home() {
   return (
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
         <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
            <Image
               className="dark:invert h-5 w-[100px]"
               src="/next.svg"
               alt="Next.js logo"
               width={100}
               height={20}
               priority
            />

            <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
               <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                  Monorepo Frontend
               </h1>
               <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                  This is a monorepo frontend project built with Next.js,
                  TypeScript, Tailwind CSS and shared UI components.
               </p>
            </div>
            <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
               <div style={{ display: "flex", gap: "12px", padding: "24px" }}>
                  <Button
                     variant="primary"
                     onClick={() => alert("Shared Button with Primary variant")}
                  >
                     Primary
                  </Button>
                  <Button
                     variant="secondary"
                     onClick={() =>
                        alert("Shared Button with Secondary variant")
                     }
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
            </div>
         </main>
      </div>
   );
}
