// "use client";

// export default function OrderPlacedPage() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 flex flex-col items-center justify-center text-center p-6">

//       {/* Heart Container */}
//       <div className="w-96 h-96 mb-10 animate-bounceHeart">
//         <svg
//           viewBox="0 0 24 24"
//           xmlns="http://www.w3.org/2000/svg"
//           className="w-full h-full"
//         >
//           <defs>
//             <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//               <stop offset="0%" stopColor="#ff9acb" />
//               <stop offset="50%" stopColor="#ff5fa2" />
//               <stop offset="100%" stopColor="#ff2f7d" />
//             </linearGradient>
//           </defs>

//           {/* Heart Path with Neon Glow */}
//           <path
//             d="M12 21.35
//                l-1.45-1.32
//                C5.4 15.36 2 12.28 2 8.5
//                C2 5.42 4.42 3 7.5 3
//                C9.6 3 11.2 5.5 12 8
//                C12.8 5.5 14.4 3 16.5 3
//                C19.58 3 22 5.42 22 8.5
//                C22 12.28 18.6 15.36 13.45 20.04
//                L12 21.35Z"
//             fill="url(#heartGradient)"
//             className="drop-shadow-[0_0_10px_#ff9acb] drop-shadow-[0_0_20px_#ff5fa2] drop-shadow-[0_0_30px_#ff2f7d]"
//           />
//         </svg>
//       </div>

//       {/* Message */}
//       <h1 className="text-3xl md:text-4xl font-bold mb-4">
//         Order placed 💌
//       </h1>

//       <p className="text-lg md:text-xl text-gray-700 max-w-md">
//         Chef will contact you soon 😉🍳
//         <br />
//         Please stay cute and hungry.
//       </p>

//       {/* Bounce Animation */}
//       <style jsx>{`
//         @keyframes bounceHeart {
//           0%, 100% { transform: translateY(0); }
//           25% { transform: translateY(-8px); }
//           50% { transform: translateY(-12px); }
//           75% { transform: translateY(-8px); }
//         }
//         .animate-bounceHeart {
//           animation: bounceHeart 1.2s ease-in-out infinite;
//           transform-origin: center bottom;
//         }
//       `}</style>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";

export default function OrderPlacedPage() {
  const [displayTitle, setDisplayTitle] = useState("");

  const fullTitle = "Order placed 💌";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayTitle(fullTitle.slice(0, i + 1));
      i++;
      if (i === fullTitle.length) clearInterval(interval);
    }, 120); // typewriter effect
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-200 via-rose-200 to-red-200 flex flex-col items-center justify-center overflow-hidden p-6">

      {/* Floating sparkles / mini hearts */}
      {Array.from({ length: 20 }).map((_, idx) => (
        <div
          key={idx}
          className={`absolute bg-white rounded-full opacity-70 animate-float`}
          style={{
            width: `${Math.random() * 8 + 4}px`,
            height: `${Math.random() * 8 + 4}px`,
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 6 + 4}s`,
            top: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Heart */}
      <div className="w-96 h-96 mb-10 relative animate-bounceHeart">
        <svg
          viewBox="0 0 24 24"
          className="w-full h-full drop-shadow-[0_0_15px_#ff9acb] drop-shadow-[0_0_30px_#ff5fa2] drop-shadow-[0_0_45px_#ff2f7d]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff9acb" />
              <stop offset="50%" stopColor="#ff5fa2" />
              <stop offset="100%" stopColor="#ff2f7d" />
            </linearGradient>
          </defs>
          <path
            d="M12 21.35
               l-1.45-1.32
               C5.4 15.36 2 12.28 2 8.5
               C2 5.42 4.42 3 7.5 3
               C9.6 3 11.2 5.5 12 8
               C12.8 5.5 14.4 3 16.5 3
               C19.58 3 22 5.42 22 8.5
               C22 12.28 18.6 15.36 13.45 20.04
               L12 21.35Z"
            fill="url(#heartGradient)"
          />
        </svg>
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-500 to-red-600">
        {displayTitle}
      </h1>

      {/* Message */}
      <p className="text-lg md:text-xl text-gray-700 max-w-md">
        Chef will contact you soon 😉🍳
        <br />
        Please stay cute and hungry.
      </p>

      {/* Animations */}
      <style jsx>{`
        @keyframes bounceHeart {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-bounceHeart {
          animation: bounceHeart 1.2s ease-in-out infinite;
          transform-origin: center bottom;
        }

        @keyframes float {
          0% { transform: translateY(0) translateX(0); opacity: 0.7; }
          50% { opacity: 1; }
          100% { transform: translateY(-150px) translateX(20px); opacity: 0; }
        }
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </div>
  );
}