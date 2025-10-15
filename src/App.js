import React, { useState } from "react";
import Findev from "./pages/evenodd";
import Fact from "./pages/fact";
import Sum from "./pages/sum";
import Prime from "./pages/prime"; // ✅ Corrected import


function App() {
  const [activePage, setActivePage] = useState("");

  return (
    <div align="center">
      <h1>Programs</h1>

      {/* Home Page Buttons */}
      {activePage === "" && (
        <>
          <p>Choose a program to open:</p>
          <button onClick={() => setActivePage("evenodd")}>
            Open Even/Odd Finder
          </button>
          &nbsp;
          <button onClick={() => setActivePage("fact")}>
            Open Factorial Finder
          </button>
          &nbsp;
          <button onClick={() => setActivePage("sum")}>
            Sum Calculator
          </button>
          &nbsp;
          <button onClick={() => setActivePage("prime")}>
            Prime Number Checker
          </button>
        </>
      )}

      {/* Even/Odd Page */}
      {activePage === "evenodd" && (
        <>
          <Findev />
          <br />
          <button onClick={() => setActivePage("")}>🔙 Back to Menu</button>
        </>
      )}

      {/* Factorial Page */}
      {activePage === "fact" && (
        <>
          <Fact />
          <br />
          <button onClick={() => setActivePage("")}>🔙 Back to Menu</button>
        </>
      )}

      {/* Sum Page */}
      {activePage === "sum" && (
        <>
          <Sum />
          <br />
          <button onClick={() => setActivePage("")}>🔙 Back to Menu</button>
        </>
      )}

      {/* Prime Page */}
      {activePage === "prime" && (
        <>
          <Prime />
          <br />
          <button onClick={() => setActivePage("")}>🔙 Back to Menu</button>
        </>
      )}
    </div>
  );
}

export default App;
