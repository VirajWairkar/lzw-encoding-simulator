import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState([]);
  const [steps, setSteps] = useState([]);

  const lzwEncode = (text) => {
    if (!text) {
      alert("Please enter some text");
      return;
    }

    let dict = {};
    let data = text.split("");
    let out = [];
    let stepLog = [];
    let dictSize = 256;

    for (let i = 0; i < 256; i++) {
      dict[String.fromCharCode(i)] = i;
    }

    let w = "";

    data.forEach((c) => {
      const wc = w + c;

      if (Object.prototype.hasOwnProperty.call(dict, wc)) {
        w = wc;
      } else {
        out.push(dict[w]);

        stepLog.push({
          step: out.length,      
          current: wc,
          output: dict[w],
          added: wc,
          code: dictSize,
        });

        dict[wc] = dictSize++;
        w = c;
      }
    });

    if (w !== "") {
      out.push(dict[w]);
      stepLog.push({
        step: out.length,      
        current: w,
        output: dict[w],
        added: "-",              
        code: "-",               
      });
    }

    setOutput(out);
    setSteps(stepLog);
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <h1 className="app-title">LZW Encoding Simulator</h1>
        <p className="app-subtitle">
          Type a string, hit Encode, and watch the dictionary grow step by step.
        </p>
      </header>

      <div className="app-grid">
        <div className="app-left">
          <section className="card">
            <h2 className="card-title">Input</h2>
            <label className="input-label">Text to encode</label>
            <input
              type="text"
              placeholder="e.g. BABAABAAA"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="text-input"
            />

            <div className="button-row">
              <button
                onClick={() => lzwEncode(input)}
                className="btn btn-primary"
              >
                Encode
              </button>
              <button
                onClick={() => {
                  setInput("");
                  setOutput([]);
                  setSteps([]);
                }}
                className="btn btn-outline"
              >
                Clear
              </button>
            </div>
            <p className="hint">
              Tip: Try patterns like <code>ABABABA</code> to see dictionary
              growth.
            </p>
          </section>

          <section className="card">
            <h2 className="card-title">Initial Dictionary</h2>
            <p className="card-caption">
              Codes <span className="accent-blue">0–255</span> are reserved.
              Showing <span className="accent-blue">0–127</span> below:
            </p>

            <div className="dict-scroll">
              {Array.from({ length: 128 }, (_, i) => i).map((code) => {
                const str = String.fromCharCode(code);
                const display =
                  str >= " " && str !== "\u007f" ? `"${str}"` : `[${code}]`;
                return (
                  <span key={code} className="dict-item">
                    {display} → <span className="dict-code">{code}</span>
                  </span>
                );
              })}
              <div className="dict-footer">
                … codes 128–255 continue as single-byte entries.
              </div>
            </div>
          </section>
        </div>

        <div className="app-right">
          <section className="card">
            <h2 className="card-title">Output Codes</h2>
            {output.length > 0 ? (
              <div className="output-badge">{output.join(", ")}</div>
            ) : (
              <p className="empty-text">No output yet.</p>
            )}
          </section>

          <section className="card card-steps">
            <h2 className="card-title">Encoding Steps</h2>
            {steps.length > 0 ? (
              <div className="steps-scroll">
                <table className="steps-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Current (wc)</th>
                      <th>Output</th>
                      <th>New Entry</th>
                      <th>Code</th>
                    </tr>
                  </thead>
                  <tbody>
                    {steps.map((s, i) => (
                      <tr key={i}>
                        <td>{s.step}</td>
                        <td>{s.current}</td>
                        <td className="steps-output">{s.output}</td>
                        <td className="steps-added">{s.added}</td>
                        <td className="steps-code">{s.code}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="steps-empty">
                No steps yet. Each row will show dictionary growth.
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;