// // "use client";

// // import Link from "next/link";

// // export default function Yes() {
// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-100 to-purple-100 flex items-center justify-center p-5">
// //       <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
// //         <h1 className="text-4xl font-bold mb-4">Don’t forget to save some room for dessert… maybe from me? 🍰</h1>

// //         <Link href="/">
// //           <button className="w-full bg-purple-300 hover:bg-purple-400 transition-all transform hover:scale-105 py-3 rounded-xl font-semibold text-lg shadow-md">
// //             Go back
// //           </button>
// //         </Link>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";

// export default function Yes() {
//   const [wiggle, setWiggle] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => setWiggle(true), 1000);
//     const stopTimer = setTimeout(() => setWiggle(false), 2500);
//     return () => {
//       clearTimeout(timer);
//       clearTimeout(stopTimer);
//     };
//   }, []);

//   return (
//     <div className="relative min-h-screen bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 flex items-center justify-center p-5 overflow-hidden">

//       {/* Floating sparkles */}
//       <div className="absolute w-full h-full pointer-events-none">
//         {[...Array(20)].map((_, i) => (
//           <span
//             key={i}
//             className="absolute bg-white rounded-full opacity-70 animate-float"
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
//         <h1 className="text-4xl font-bold mb-4">Don’t forget to save some room for dessert… maybe from me?</h1>

//         {/* Cute floating cake emoji */}
//         <div className="text-6xl mb-8 animate-bounce">🍰</div>

//         <Link href="/">
//           <button
//             className={`w-full bg-pink-300 hover:bg-pink-400 transition-all transform hover:scale-105 motion-reduce:transform-none py-3 rounded-xl font-semibold text-lg shadow-md shadow-pink-400/50 ${
//               wiggle ? "animate-wiggle" : ""
//             }`}
//           >
//             Go back
//           </button>
//         </Link>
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

//         @keyframes bounce {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-20px); }
//         }
//         .animate-bounce {
//           animation: bounce 1s ease-in-out infinite;
//         }
//       `}</style>
//     </div>
//   );
// }
"use client";

import Link from "next/link";

export default function Yes() {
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

      {/* Tiled Background Marquee (Y2K Style) */}
      <div className="absolute top-10 left-0 w-full overflow-hidden opacity-50 pointer-events-none">
        <div className="whitespace-nowrap animate-marquee text-pink-300 font-bold text-4xl">
          SUGAR_RUSH // DESSERT_MODE // SUGAR_RUSH // DESSERT_MODE // SUGAR_RUSH // DESSERT_MODE //
        </div>
      </div>

      {/* --- Main Alert Window --- */}
      <div className="relative z-10 w-full max-w-md bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black shadow-[15px_15px_0_rgba(0,0,0,0.1)] p-1">
        
        {/* Title Bar */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 p-1 px-2 flex items-center justify-between cursor-default select-none mb-1">
          <div className="flex items-center gap-2 text-white font-bold tracking-wider text-xs">
            <span>⚠️</span>
            <span>CRITICAL_ALERT.exe</span>
          </div>
          <div className="flex gap-1">
             <button className="bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black w-4 h-4 flex items-center justify-center text-[8px] leading-none font-bold">?</button>
             <button className="bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black w-4 h-4 flex items-center justify-center text-[8px] leading-none font-bold">X</button>
          </div>
        </div>

        {/* Window Body */}
        <div className="bg-[#e0e0e0] p-6 flex flex-col items-center text-center border-t border-l border-gray-500 border-b border-r border-white">
          
          {/* Warning Icon & Blinking Text */}
          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl">🧁</div>
            <div className="text-left">
              <h2 className="text-red-600 font-bold text-lg uppercase tracking-widest animate-pulse">
                Warning!
              </h2>
              <p className="text-gray-600 text-xs">Stomach capacity reaching limit.</p>
            </div>
          </div>

          {/* Main Message Box */}
          <div className="bg-white border-2 border-inset border-gray-400 p-4 w-full mb-6 shadow-inner text-lg leading-relaxed">
            <p className="font-bold text-gray-800">
              Since you already ate...
            </p>
            <p className="mt-2 text-pink-600 font-bold font-sans italic text-xl">
              "Save room for dessert maybe from me?"
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 w-full justify-center">
            <Link href="/" className="w-1/2">
              <button className="w-full py-2 bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black text-black font-bold text-xs uppercase active:border-t-black active:border-l-black active:border-b-white active:border-r-white active:bg-gray-400 focus:outline-dotted outline-1">
                Will Do!
              </button>
            </Link>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 10s linear infinite;
        }
      `}</style>
    </div>
  );
}