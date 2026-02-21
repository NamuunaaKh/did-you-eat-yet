// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function MenuPage() {
//   const router = useRouter();
//   const [selectedItems, setSelectedItems] = useState([]);

//   const foodMenu = [
//     {
//       name: "Krazy Kimchijigae",
//       ingredients: "Kimchi, tofu, pork, mischief",
//       price: "10 kisses",
//       img: "/images/kimchijigae.png",
//     },
//     {
//       name: "Fancy Fettuccine",
//       ingredients: "Fettuccine, parmesan, mischievous sauce",
//       price: "1 smooch",
//       img: "/images/pasta.png",
//     },
//     {
//       name: "Comforting Katsudon",
//       ingredients: "Crispy pork cutlet, egg, rice, cozy sauce",
//       price: "3 pecks",
//       img: "/images/katsudon.png",
//     },
//     {
//       name: "Bubbly Buuz",
//       ingredients: "Steamed dumplings, juicy secrets",
//       price: "10 kisses",
//       img: "/images/buuz.png",
//     },
//   ];

//   const drinksMenu = [
//     {
//       name: "Sparkling Lemonade",
//       ingredients: "Lemon, sugar, fizz",
//       price: "5 winks",
//       img: "/images/lemonade.png",
//     },
//     {
//       name: "Flirty Fizz",
//       ingredients: "Sparkling wine, raspberry essence",
//       price: "1 peck",
//       img: "/images/wine.png",
//     },
//   ];

//   const dessertMenu = [
//     {
//       name: "Charming Cheesecake",
//       ingredients: "Creamy, rich, sweet tease",
//       price: "1 smooch",
//       img: "/images/cheesecake.png",
//     },
//     {
//       name: "Icy Indulgence",
//       ingredients: "Vanilla, chocolate drizzle, sprinkles of love",
//       price: "1 little dance",
//       img: "/images/icecream.png",
//     },
//   ];

//   const allDrinksDesserts = drinksMenu.concat(dessertMenu);

//   const toggleItem = (item) => {
//     const exists = selectedItems.find((i) => i.name === item.name);

//     if (exists) {
//       setSelectedItems(selectedItems.filter((i) => i.name !== item.name));
//     } else {
//       setSelectedItems([...selectedItems, item]);
//     }
//   };

//   const isSelected = (item) =>
//     selectedItems.some((i) => i.name === item.name);

//   const placeOrder = () => {
//     if (selectedItems.length > 0) {
//       router.push("/order-placed");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-orange-100 p-6 flex flex-col items-center">

//       {/* Title */}
//       <h1 className="text-3xl md:text-4xl font-bold text-center mb-10">
//         🍽️ Welcome to <span className="text-pink-600">Namuunaa’s</span><br />
//         kitchen
//       </h1>

//       {/* Menu Card */}
//       <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full p-8 flex flex-col md:flex-row gap-10">

//         {/* Left Page — Food */}
//         <div className="flex-1">
//           <h2 className="text-2xl font-bold text-center mb-6">🍲 Food</h2>

//           {foodMenu.map((item, idx) => (
//             <div
//               key={idx}
//               onClick={() => toggleItem(item)}
//               className={`flex gap-4 mb-5 p-4 rounded-2xl cursor-pointer transition-all duration-200
//                 ${
//                   isSelected(item)
//                     ? "bg-pink-100 shadow-md scale-[1.03]"
//                     : "hover:bg-yellow-100"
//                 }`}
//             >
//               <img
//                 src={item.img}
//                 alt={item.name}
//                 className="w-24 h-20 rounded-xl object-cover"
//               />

//               <div className="flex-1">
//                 <div className="flex justify-between font-semibold">
//                   <span>{item.name}</span>
//                   <span className="text-pink-600">{item.price}</span>
//                 </div>
//                 <p className="text-sm text-gray-600 italic">
//                   {item.ingredients}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Right Page — Drinks & Desserts */}
//         <div className="flex-1">
//           <h2 className="text-2xl font-bold text-center mb-6">
//             🍹 Drinks & Desserts
//           </h2>

//           {allDrinksDesserts.map((item, idx) => (
//             <div
//               key={idx}
//               onClick={() => toggleItem(item)}
//               className={`flex gap-4 mb-5 p-4 rounded-2xl cursor-pointer transition-all duration-200
//                 ${
//                   isSelected(item)
//                     ? "bg-pink-100 shadow-md scale-[1.03]"
//                     : "hover:bg-yellow-100"
//                 }`}
//             >
//               <img
//                 src={item.img}
//                 alt={item.name}
//                 className="w-24 h-20 rounded-xl object-cover"
//               />

//               <div className="flex-1">
//                 <div className="flex justify-between font-semibold">
//                   <span>{item.name}</span>
//                   <span className="text-pink-600">{item.price}</span>
//                 </div>
//                 <p className="text-sm text-gray-600 italic">
//                   {item.ingredients}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Place Order Button */}
//       {selectedItems.length > 0 && (
//         <button
//           onClick={placeOrder}
//           className="mt-10 bg-pink-400 hover:bg-pink-500 text-white font-semibold py-3 px-12 rounded-2xl shadow-lg transition-all"
//         >
//           Place Order 💌
//         </button>
//       )}
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MenuPage() {
  const router = useRouter();
  const [selectedItems, setSelectedItems] = useState([]);

  const foodMenu = [
    {
      name: "Krazy Kimchijigae",
      ingredients: "Kimchi, tofu, pork, mischief",
      price: "10 kisses",
      img: "/images/kimchijigae.png",
    },
    {
      name: "Fancy Fettuccine",
      ingredients: "Fettuccine, parmesan, mischievous sauce",
      price: "1 smooch",
      img: "/images/pasta.png",
    },
    {
      name: "Comforting Katsudon",
      ingredients: "Crispy pork cutlet, egg, rice, cozy sauce",
      price: "3 pecks",
      img: "/images/katsudon.png",
    },
    {
      name: "Bubbly Buuz",
      ingredients: "Steamed dumplings, juicy secrets",
      price: "10 kisses",
      img: "/images/buuz.png",
    },
  ];

  const drinksMenu = [
    {
      name: "Sparkling Lemonade",
      ingredients: "Lemon, sugar, fizz",
      price: "5 winks",
      img: "/images/lemonade.png",
    },
    {
      name: "Flirty Fizz",
      ingredients: "Sparkling wine, raspberry essence",
      price: "1 peck",
      img: "/images/wine.png",
    },
  ];

  const dessertMenu = [
    {
      name: "Charming Cheesecake",
      ingredients: "Creamy, rich, sweet tease",
      price: "1 smooch",
      img: "/images/cheesecake.png",
    },
    {
      name: "Icy Indulgence",
      ingredients: "Vanilla, chocolate drizzle, sprinkles of love",
      price: "1 little dance",
      img: "/images/icecream.png",
    },
  ];

  const allDrinksDesserts = drinksMenu.concat(dessertMenu);

  const toggleItem = (item) => {
    const exists = selectedItems.find((i) => i.name === item.name);
    if (exists) {
      setSelectedItems(selectedItems.filter((i) => i.name !== item.name));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const isSelected = (item) => selectedItems.some((i) => i.name === item.name);

  const placeOrder = () => {
    if (selectedItems.length > 0) {
      router.push("/order-placed");
    }
  };

  return (
    <div className="min-h-screen bg-[#ffe6f2] p-4 flex items-center justify-center font-mono text-sm">
      
      {/* Background Grid */}
      <div 
        className="fixed inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#ff99cc 1px, transparent 1px), linear-gradient(90deg, #ff99cc 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      ></div>

      {/* --- Main Application Window --- */}
      <div className="relative z-10 w-full max-w-5xl h-[90vh] flex flex-col bg-[#c0c0c0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-black shadow-[10px_10px_0_rgba(0,0,0,0.2)]">
        
        {/* Title Bar */}
        <div className="bg-gradient-to-r from-pink-700 to-purple-800 p-1 px-2 flex items-center justify-between shrink-0 select-none">
          <div className="flex items-center gap-2 text-white font-bold tracking-widest text-xs uppercase">
            <span>🍳</span>
            <span>Namuunaa's_Kitchen</span>
          </div>
          <div className="flex gap-1">
             <button className="bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black w-4 h-4 flex items-center justify-center text-[8px] leading-none font-bold">_</button>
             <button className="bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black w-4 h-4 flex items-center justify-center text-[8px] leading-none font-bold">□</button>
             <button className="bg-[#c0c0c0] border-t border-l border-white border-b border-r border-black w-4 h-4 flex items-center justify-center text-[8px] leading-none font-bold">X</button>
          </div>
        </div>

        {/* Toolbar (Fake Menu) */}
        <div className="flex gap-4 px-2 py-1 border-b border-gray-400 text-xs">
          <span className="underline cursor-pointer">F</span>ile
          <span className="underline cursor-pointer">E</span>dit
          <span className="underline cursor-pointer">V</span>iew
          <span className="underline cursor-pointer">H</span>elp
        </div>

        {/* Main Content Area (Split View) */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden p-2 gap-2">
          
          {/* LEFT: Menu Items (Scrollable) */}
          <div className="flex-1 bg-white border-2 border-gray-600 border-b-white border-r-white overflow-y-auto custom-scrollbar p-4 shadow-inner">
            
            {/* Header: Food */}
            <div className="flex items-center gap-2 mb-4 border-b-2 border-pink-200 pb-1">
              <span className="text-2xl">🍲</span>
              <h2 className="text-xl font-bold text-pink-600 uppercase tracking-tighter">Main_Dishes</h2>
            </div>

            <div className="grid grid-cols-1 gap-3 mb-8">
              {foodMenu.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => toggleItem(item)}
                  className={`group relative flex items-center gap-4 p-2 border-2 cursor-pointer transition-all select-none
                    ${isSelected(item) 
                      ? "bg-pink-100 border-pink-500 border-b-pink-700 border-r-pink-700 border-t-pink-300 border-l-pink-300" 
                      : "bg-gray-50 hover:bg-gray-100 border-transparent hover:border-gray-300"
                    }`}
                >
                  {/* Selection Checkbox visual */}
                  <div className={`w-4 h-4 border-2 flex items-center justify-center text-[10px] bg-white
                    ${isSelected(item) ? "border-pink-600 text-pink-600" : "border-gray-400 text-transparent"}`}>
                    X
                  </div>

                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-16 h-16 object-cover border-2 border-gray-300"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className={`font-bold uppercase ${isSelected(item) ? "text-pink-600" : "text-gray-800"}`}>
                        {item.name}
                      </span>
                      <span className="bg-yellow-200 px-1 text-xs border border-yellow-500 shadow-sm text-black">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{item.ingredients}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Header: Drinks & Dessert */}
            <div className="flex items-center gap-2 mb-4 border-b-2 border-blue-200 pb-1">
              <span className="text-2xl">🍹</span>
              <h2 className="text-xl font-bold text-blue-500 uppercase tracking-tighter">Sweets_&_Sips</h2>
            </div>

            <div className="grid grid-cols-1 gap-3 pb-4">
              {allDrinksDesserts.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => toggleItem(item)}
                  className={`group relative flex items-center gap-4 p-2 border-2 cursor-pointer transition-all select-none
                    ${isSelected(item) 
                      ? "bg-blue-50 border-blue-500 border-b-blue-700 border-r-blue-700 border-t-blue-300 border-l-blue-300" 
                      : "bg-gray-50 hover:bg-gray-100 border-transparent hover:border-gray-300"
                    }`}
                >
                  <div className={`w-4 h-4 border-2 flex items-center justify-center text-[10px] bg-white
                    ${isSelected(item) ? "border-blue-600 text-blue-600" : "border-gray-400 text-transparent"}`}>
                    X
                  </div>

                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-16 h-16 object-cover border-2 border-gray-300"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className={`font-bold uppercase ${isSelected(item) ? "text-blue-600" : "text-gray-800"}`}>
                        {item.name}
                      </span>
                      <span className="bg-yellow-200 px-1 text-xs border border-yellow-500 shadow-sm text-black">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{item.ingredients}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* RIGHT: Status / Cart (Desktop only, or bottom on mobile) */}
          <div className="md:w-64 shrink-0 flex flex-col gap-2">
            
            {/* User Profile Box */}
            <div className="bg-[#e0e0e0] border-t-2 border-l-2 border-white border-b-2 border-r-2 border-gray-600 p-2">
              <div className="bg-white border-2 border-gray-400 p-2 text-center mb-2">
                <div className="w-16 h-16 mx-auto bg-pink-100 border border-pink-300 rounded-full flex items-center justify-center text-2xl mb-1">
                   👩‍🍳
                </div>
                <div className="font-bold text-xs uppercase">Chef Namuunaa</div>
                <div className="text-[10px] text-green-600 animate-pulse">● Online</div>
              </div>
            </div>

            {/* Cart Summary Box */}
            <div className="flex-1 bg-black border-2 border-gray-500 p-4 text-green-400 font-mono text-xs overflow-y-auto custom-scrollbar flex flex-col">
              <div className="border-b border-green-600 pb-2 mb-2 uppercase tracking-widest text-center">
                System_Order_Log
              </div>
              
              {selectedItems.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-gray-500 italic">
                  Waiting for input...
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {selectedItems.map((item, i) => (
                    <div key={i} className="flex justify-between hover:bg-green-900/30 p-1">
                      <span>{item.name}</span>
                      <span className="text-yellow-200">OK</span>
                    </div>
                  ))}
                  <div className="mt-4 border-t border-dashed border-green-600 pt-2">
                    Total Items: {selectedItems.length}
                  </div>
                </div>
              )}
            </div>

            {/* Action Button */}
            <button
              onClick={placeOrder}
              disabled={selectedItems.length === 0}
              className={`py-4 border-t-2 border-l-2 border-b-2 border-r-2 uppercase font-bold tracking-widest transition-all
                ${selectedItems.length > 0 
                  ? "bg-pink-500 border-t-pink-300 border-l-pink-300 border-b-pink-800 border-r-pink-800 text-white hover:bg-pink-400 active:border-t-pink-800 active:border-l-pink-800 active:border-b-pink-300 active:border-r-pink-300"
                  : "bg-gray-300 border-t-gray-100 border-l-gray-100 border-b-gray-500 border-r-gray-500 text-gray-500 cursor-not-allowed"
                }`}
            >
              {selectedItems.length > 0 ? "Submit Order" : "Select Food"}
            </button>

          </div>
        </div>

        {/* Footer Status Bar */}
        <div className="bg-[#c0c0c0] border-t border-gray-400 p-1 px-2 text-[10px] flex justify-between uppercase text-gray-600">
           <span>Ready</span>
           <span>Mem: 64MB</span>
        </div>

      </div>

      <style jsx global>{`
        /* Custom Retro Scrollbar */
        .custom-scrollbar::-webkit-scrollbar {
          width: 12px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #e0e0e0; 
          border-left: 1px solid #fff;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #c0c0c0; 
          border: 2px solid;
          border-color: #fff #808080 #808080 #fff;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:active {
           background: #a0a0a0;
        }
      `}</style>
    </div>
  );
}
