// "use client"; // <-- Add this line at the top

// import Link from "next/link";
// import { useEffect, useState } from "react";

// export default function Home() {
//   const [wiggle, setWiggle] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setWiggle(true), 2000);
//     const stopTimer = setTimeout(() => setWiggle(false), 3500);
//     return () => {
//       clearTimeout(timer);
//       clearTimeout(stopTimer);
//     };
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-orange-100 flex items-center justify-center p-5">
//       <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
//         <h1 className="text-4xl font-bold mb-4">Did you eat yet?</h1>
//         <p className="text-gray-600 mb-8">
//           Your Michelin-star chef is waiting… 👀
//         </p>

//         <div className="flex flex-col gap-5">
//           <Link href="/yes">
//             <button className="w-full bg-yellow-300 hover:bg-yellow-400 transition-all transform hover:scale-105 motion-reduce:transform-none py-3 rounded-xl font-semibold text-lg shadow-md">
//               🍚 Yes
//             </button>
//           </Link>

//           <Link href="/menu">
//             <button
//               className={`w-full bg-pink-300 hover:bg-pink-400 transition-all transform hover:scale-105 motion-reduce:transform-none py-3 rounded-xl font-semibold text-lg shadow-md ${
//                 wiggle ? "animate-wiggle" : ""
//               }`}
//             >
//               🥺 Not yet
//             </button>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";

// export default function Home() {
//   const [wiggle, setWiggle] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setWiggle(true), 2000);
//     const stopTimer = setTimeout(() => setWiggle(false), 3500);
//     return () => {
//       clearTimeout(timer);
//       clearTimeout(stopTimer);
//     };
//   }, []);

//   return (
//     <div className="relative min-h-screen bg-gradient-to-br from-red-600 via-red-400 to-pink-300 flex items-center justify-center p-5 overflow-hidden">

//       {/* Floating sparkles */}
//       <div className="absolute w-full h-full pointer-events-none">
//         {[...Array(20)].map((_, i) => (
//           <span
//             key={i}
//             className={`absolute bg-white rounded-full opacity-70 animate-float`}
//             style={{
//               width: `${Math.random() * 6 + 4}px`,
//               height: `${Math.random() * 6 + 4}px`,
//               top: `${Math.random() * 100}%`,
//               left: `${Math.random() * 100}%`,
//               animationDelay: `${Math.random() * 3}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* Card */}
//       <div className="relative bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center drop-shadow-[0_0_40px_rgba(255,105,180,0.6)]">
//         {/* Shimmer title */}
//         <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-red-500 via-red-300 to-pink-400 bg-clip-text text-transparent animate-shimmer">
//           Did you eat yet?
//         </h1>

//         <p className="text-gray-700 mb-8 text-lg">
//           Your Michelin-star chef is waiting… 👀✨
//         </p>

//         <div className="flex flex-col gap-5">
//           <Link href="/yes">
//             <button className="w-full bg-red-400 hover:bg-red-500 transition-all transform hover:scale-105 motion-reduce:transform-none py-3 rounded-xl font-semibold text-lg shadow-md shadow-red-500/50 text-white">
//               🍚 Yes
//             </button>
//           </Link>

//           <Link href="/menu">
//             <button
//               className={`w-full bg-pink-300 hover:bg-pink-400 transition-all transform hover:scale-105 motion-reduce:transform-none py-3 rounded-xl font-semibold text-lg shadow-md shadow-pink-400/50 ${
//                 wiggle ? "animate-wiggle" : ""
//               }`}
//             >
//               🥺 Not yet
//             </button>
//           </Link>
//         </div>
//       </div>

//       {/* Tailwind custom animations */}
//       <style jsx>{`
//         @keyframes wiggle {
//           0%, 100% { transform: rotate(0deg); }
//           25% { transform: rotate(-10deg); }
//           75% { transform: rotate(10deg); }
//         }
//         .animate-wiggle {
//           animation: wiggle 0.6s ease-in-out;
//         }

//         @keyframes float {
//           0% { transform: translateY(0) translateX(0); opacity: 0.7; }
//           50% { transform: translateY(-20px) translateX(10px); opacity: 1; }
//           100% { transform: translateY(-40px) translateX(-10px); opacity: 0; }
//         }
//         .animate-float {
//           animation: float 4s infinite ease-in-out;
//         }

//         @keyframes shimmer {
//           0% { background-position: -200px 0; }
//           100% { background-position: 200px 0; }
//         }
//         .animate-shimmer {
//           background-size: 400px 100%;
//           animation: shimmer 2.5s linear infinite;
//         }
//       `}</style>
//     </div>
//   );
// }

// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";

// export default function Home() {
//   const [wiggle, setWiggle] = useState(false);
//   const [mounted, setMounted] = useState(false);
//   const [particles, setParticles] = useState([]);

//   useEffect(() => {
//     const timer = setTimeout(() => setWiggle(true), 2000);
//     const stopTimer = setTimeout(() => setWiggle(false), 3500);

//     setMounted(true);

//     // Create pure glitter particles
//     const newParticles = Array.from({ length: 80 }).map((_, i) => ({
//       id: i,
//       left: Math.random() * 100,
//       delay: Math.random() * 5,
//       duration: Math.random() * 6 + 8,
//       size: Math.random() * 2 + 0.5,
//       drift: (Math.random() - 0.5) * 80,
//       glowColor: `hsl(${Math.random() * 360}, 100%, 75%)`,
//     }));

//     setParticles(newParticles);

//     return () => {
//       clearTimeout(timer);
//       clearTimeout(stopTimer);
//     };
//   }, []);

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#FF69B4] via-[#9933CC] to-[#00FFFF] flex items-center justify-center p-5 font-mono selection:bg-pink-500 selection:text-white">

//       {/* --- CSS Styles for Glitter --- */}
//       <style jsx>{`
//         @keyframes floatUp {
//           0% {
//             transform: translateY(110vh) translateX(0) scale(0.5);
//             opacity: 0;
//           }
//           10% {
//             opacity: 1;
//             transform: translateY(100vh) translateX(var(--drift)) scale(1);
//           }
//           50% {
//             transform: translateY(50vh) translateX(calc(var(--drift)/2)) scale(1.2);
//             opacity: 0.8;
//           }
//           90% { opacity: 1; }
//           100% {
//             transform: translateY(-10vh) translateX(0) scale(0.5);
//             opacity: 0;
//           }
//         }

//         @keyframes sparkle {
//           0%, 100% {
//             box-shadow: 0 0 2px #fff, 0 0 5px var(--glow-color), 0 0 10px var(--glow-color), 0 0 15px var(--glow-color);
//           }
//           50% {
//             box-shadow: 0 0 1px #fff, 0 0 3px var(--glow-color), 0 0 6px var(--glow-color), 0 0 10px var(--glow-color);
//           }
//         }

//         .glitter {
//           position: absolute;
//           width: 0.5rem;
//           height: 0.5rem;
//           border-radius: 50%;
//           background: white;
//           animation-name: floatUp, sparkle;
//           animation-timing-function: ease-in-out;
//           animation-iteration-count: infinite;
//           animation-delay: var(--delay);
//           animation-duration: var(--duration);
//         }
//       `}</style>

//       {/* --- Glitter Particles --- */}
//       {mounted && particles.map((p) => (
//         <div
//           key={p.id}
//           className="glitter z-0 pointer-events-none select-none"
//           style={{
//             left: `${p.left}%`,
//             width: `${p.size}rem`,
//             height: `${p.size}rem`,
//             "--drift": `${p.drift}px`,
//             "--delay": `${p.delay}s`,
//             "--duration": `${p.duration}s`,
//             "--glow-color": p.glowColor,
//           }}
//         />
//       ))}

//       {/* --- Main Glassmorphism Card --- */}
//       <div className="relative z-10 bg-white/30 backdrop-blur-lg border-4 border-pink-200/50 rounded-[2rem] shadow-[0_0_60px_rgba(255,105,180,0.6)] p-10 max-w-md w-full text-center hover:shadow-[0_0_80px_rgba(255,105,180,0.8)] transition-shadow duration-500">

//         <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#FF00CC] to-[#333399] text-white px-6 py-2 rounded-full border-2 border-white shadow-[0_0_15px_#FF00CC] font-bold tracking-widest uppercase text-sm animate-pulse">
//           Love_Msg_
//         </div>

//         <h1 className="text-4xl md:text-5xl font-black mb-4 text-white drop-shadow-[4px_4px_0_rgba(255,20,147,0.5)] tracking-tighter">
//           Did you eat yet?
//         </h1>

//         <p className="text-white mb-8 font-bold text-lg drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]">
//           Your <span className="text-[#FFFF00] underline decoration-wavy decoration-2 decoration-pink-500">Michelin-star chef</span> is waiting… 👀
//         </p>

//         <div className="flex flex-col gap-5">
//           <Link href="/yes">
//             <button className="w-full group relative bg-[#ccff00] hover:bg-[#b3e600] border-b-4 border-r-4 border-pink-600 active:border-0 active:translate-y-1 transition-all py-4 rounded-xl font-black text-xl text-pink-600 shadow-lg overflow-hidden">
//               <span className="relative z-10 flex items-center justify-center gap-2">
//                 🍚 YES <span className="group-hover:animate-spin">💖</span>
//               </span>
//             </button>
//           </Link>

//           <Link href="/menu">
//             <button
//               className={`w-full group bg-[#ff69b4] hover:bg-[#ff1493] border-b-4 border-r-4 border-purple-800 active:border-0 active:translate-y-1 transition-all py-4 rounded-xl font-black text-xl text-white shadow-lg ${
//                 wiggle ? "animate-[wiggle_0.5s_ease-in-out_infinite]" : ""
//               }`}
//             >
//               <span className="flex items-center justify-center gap-2">
//                 🥺 NOT YET
//               </span>
//             </button>
//           </Link>
//         </div>

//         <div className="mt-6 text-xs text-white/80 font-bold tracking-widest">
//           *** LOADING TASTY_FOOD.EXE ***
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [wiggle, setWiggle] = useState(false);
  const [floatingIcons, setFloatingIcons] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setWiggle(true), 2000);
    const stopTimer = setTimeout(() => setWiggle(false), 3500);

    // Create cute floating icons instead of matrix code
    const icons = ["💖", "✨", "🌸", "🎀", "💿", "🦋"];
    const newIcons = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 1.5 + 1, // rem size
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
      icon: icons[Math.floor(Math.random() * icons.length)],
      opacity: Math.random() * 0.4 + 0.1,
    }));
    setFloatingIcons(newIcons);

    return () => {
      clearTimeout(timer);
      clearTimeout(stopTimer);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#ffe6f2] flex items-center justify-center p-5 overflow-hidden font-mono text-sm">
      
      {/* Background Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#ff99cc 1px, transparent 1px), linear-gradient(90deg, #ff99cc 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      ></div>

      {/* Floating Background Icons */}
      <div className="absolute w-full h-full pointer-events-none overflow-hidden">
        {floatingIcons.map((item) => (
          <div
            key={item.id}
            className="absolute animate-float-up select-none"
            style={{
              left: `${item.left}%`,
              top: `${item.top}%`,
              fontSize: `${item.size}rem`,
              opacity: item.opacity,
              animationDelay: `${item.delay}s`,
              animationDuration: `${item.duration}s`,
            }}
          >
            {item.icon}
          </div>
        ))}
      </div>

      {/* --- Main Interface Window --- */}
      <div className="relative z-10 w-full max-w-md bg-[#fff0f5] border-[3px] border-pink-400 shadow-[8px_8px_0px_rgba(255,105,180,0.3)]">
        
        {/* Title Bar */}
        <div className="bg-gradient-to-r from-pink-500 via-pink-400 to-pink-500 text-white p-2 border-b-[3px] border-pink-400 flex items-center justify-between select-none">
          {/* <div className="flex items-center gap-2">
            <span className="text-lg">💗</span>
            <span className="font-bold tracking-widest uppercase text-xs drop-shadow-md">Love_OS.exe</span>
          </div> */}
          <div></div>
          <div className="flex gap-1">
            <button className="w-5 h-5 bg-[#fff0f5] border-2 border-pink-700 hover:bg-white text-pink-700 flex items-center justify-center text-[10px] leading-none font-bold shadow-sm">_</button>
            <button className="w-5 h-5 bg-[#fff0f5] border-2 border-pink-700 hover:bg-white text-pink-700 flex items-center justify-center text-[10px] leading-none font-bold shadow-sm">□</button>
            <button className="w-5 h-5 bg-red-400 border-2 border-red-700 hover:bg-red-300 text-white flex items-center justify-center text-[10px] leading-none font-bold shadow-sm">X</button>
          </div>
        </div>

        {/* Window Content */}
        <div className="p-6 md:p-8 flex flex-col items-center text-center">
          
          {/* User Icon / Avatar area */}
          <div className="mb-6 relative group">
            <div className="w-24 h-24 bg-white border-2 border-dashed border-pink-400 rounded-full flex items-center justify-center text-4xl shadow-inner overflow-hidden">
              👩‍🍳
            </div>
            <div className="absolute -bottom-2 -right-2 bg-green-400 border-2 border-white rounded-full w-6 h-6 animate-pulse" title="Online"></div>
          </div>

          <h1 className="text-2xl font-bold text-pink-600 mb-2 uppercase tracking-tighter">
            New Notification!
          </h1>
          
          <div className="bg-white border-2 border-inset border-pink-200 p-4 w-full mb-6 shadow-inner">
            <p className="text-gray-600 font-bold mb-1 text-xs uppercase text-left border-b border-pink-100 pb-1">Message from: Namuunaa</p>
            <p className="text-pink-900 text-lg py-2 font-bold font-sans">
              "Did you eat yet?" 
            </p>
          </div>

          {/* Buttons Area */}
          <div className="w-full flex flex-col gap-4">
            <Link href="/yes">
              <button className="w-full py-3 bg-pink-400 hover:bg-pink-300 border-b-4 border-r-4 border-pink-700 border-t-2 border-l-2 border-t-pink-200 border-l-pink-200 text-white font-bold tracking-widest uppercase transition-transform active:border-0 active:translate-y-1 active:shadow-none shadow-lg">
                YES! (๑˃ᴗ˂)ﻭ
              </button>
            </Link>

            <Link href="/menu">
              <button
                className={`w-full py-3 bg-white hover:bg-gray-50 border-b-4 border-r-4 border-gray-400 border-t-2 border-l-2 border-t-white border-l-white text-gray-500 font-bold tracking-widest uppercase transition-transform active:border-0 active:translate-y-1 active:shadow-none shadow-lg ${
                  wiggle ? "animate-shake text-red-500 border-red-300" : ""
                }`}
              >
                Not Yet...
              </button>
            </Link>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes float-up {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-20vh) rotate(360deg); opacity: 0; }
        }
        .animate-float-up {
          animation-name: float-up;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px) rotate(-2deg); }
          75% { transform: translateX(4px) rotate(2deg); }
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}