// import React, { useEffect, useState } from "react";

// function App() {
//   const [salesData, setSalesData] = useState(null);
//   const [stockResult, setStockResult] = useState(null);
//   const [loadingStock, setLoadingStock] = useState(false);

//   // Fetch sales analysis automatically
//   useEffect(() => {
//     fetch("http://127.0.0.1:5000/analyze")
//       .then((res) => res.json())
//       .then(setSalesData)
//       .catch(console.error);
//   }, []);

//   // Fetch stock analysis on button click
//   const runStockAnalysis = async () => {
//     setLoadingStock(true);
//     try {
//       const response = await fetch("http://127.0.0.1:5000/stock-analysis");
//       const data = await response.json();
//       setStockResult(data);
//     } catch (error) {
//       console.error("Error fetching stock analysis:", error);
//     } finally {
//       setLoadingStock(false);
//     }
//   };

//   return (
//     <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 p-6 gap-6 font-sans">
//       {/* Left: Sales Analysis */}
//       <div className="flex-1 bg-white rounded-2xl shadow p-6 overflow-y-auto">
//         <h1 className="text-2xl font-bold mb-4 text-blue-600">Sales Analysis</h1>

//         {!salesData ? (
//           <p>Loading sales data...</p>
//         ) : (
//           salesData.images &&
//           salesData.images.map((img, idx) => (
//             <div key={idx} className="mb-4">
//               <img
//                 src={img}
//                 alt={`Chart ${idx + 1}`}
//                 className="rounded-lg shadow-md w-full max-w-xl mx-auto"
//               />
//             </div>
//           ))
//         )}
//       </div>

//       {/* Right: Stock Replenishment Analysis */}
//       <div className="flex-1 bg-white rounded-2xl shadow p-6 overflow-y-auto">
//         <h1 className="text-2xl font-bold mb-4 text-green-600">
//           Stock Replenishment Analysis
//         </h1>

//         <button
//           onClick={runStockAnalysis}
//           disabled={loadingStock}
//           className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg"
//         >
//           {loadingStock ? "Running..." : "Run Analysis"}
//         </button>

//         {stockResult && (
//           <div className="mt-4">
//             <h2 className="text-lg font-semibold mb-2">Result:</h2>
//             <pre className="bg-gray-100 p-3 rounded-lg overflow-auto max-h-[400px]">
//               {JSON.stringify(stockResult, null, 2)}
//             </pre>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;

import React, { useEffect, useState } from "react";

function Stocks() {
  const [salesData, setSalesData] = useState(null);
  const [stockData, setStockData] = useState(null);
  const [salesImages, setSalesImages] = useState([]);
  const [stockImages, setStockImages] = useState([]);
  const [error, setError] = useState(null);

  // Load both analyses automatically
  useEffect(() => {
    async function loadAll() {
      try {
        // ---- 1) Load sales analysis ----
        const salesRes = await fetch("http://127.0.0.1:5000/analyze");
        const salesJson = await salesRes.json();
        setSalesData(salesJson);

        if (Array.isArray(salesJson.images)) {
          setSalesImages(salesJson.images); // first 2 images
        }

        // ---- 2) Load stock analysis ----
        const stockRes = await fetch("http://127.0.0.1:5000/stock-analysis");
        const stockJson = await stockRes.json();
        setStockData(stockJson);

        if (Array.isArray(stockJson.images)) {
          setStockImages(stockJson.images); // last 3 images
        }

      } catch (err) {
        setError("Failed to load analysis data");
        console.error(err);
      }
    }

    loadAll();
  }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 p-6 gap-6 font-sans">
      
      {/* LEFT PANEL — IMAGE GALLERY */}
      <div className="flex-1 bg-white rounded-2xl shadow p-6 overflow-y-auto">

        {/* SALES SECTION */}
        <h1 className="text-2xl font-bold mb-4 text-blue-600">Sales Analysis</h1>

        {salesImages.length === 0 ? (
          <p>Loading Sales Analysis...</p>
        ) : (
          salesImages.map((img, i) => (
            <div key={i} className="mb-6">
              <img
                src={img}
                alt={`Sales Chart ${i + 1}`}
                className="rounded-lg shadow-lg w-full max-w-3xl mx-auto"
              />
            </div>
          ))
        )}

        {/* STOCK SECTION */}
        <h1 className="text-2xl font-bold mt-10 mb-4 text-green-600">
          Stock Replenishment Analysis
        </h1>

        {stockImages.length === 0 ? (
          <p>Loading Stock Replenishment Analysis...</p>
        ) : (
          stockImages.map((img, i) => (
            <div key={i} className="mb-6">
              <img
                src={img}
                alt={`Stock Chart ${i + 1}`}
                className="rounded-lg shadow-lg w-full max-w-3xl mx-auto"
              />
            </div>
          ))
        )}
      </div>

      {/* RIGHT PANEL — RAW STOCK JSON */}
      {/* <div className="flex-1 bg-white rounded-2xl shadow p-6 overflow-y-auto">
        
      </div> */}
    </div>
  );
}

export default Stocks;
