"use strict";

const { useEffect, useMemo, useState } = React;
const { DEFAULT_STATE, normalizeState, updateState, getProgress } = SuvTracker;
const STORAGE_KEY = "suv-nazorati-state-v1";

function loadState() {
  try {
    return normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function App() {
  const [state, setState] = useState(loadState);
  const [customAmount, setCustomAmount] = useState(250);
  const [message, setMessage] = useState("");
  const progress = useMemo(() => getProgress(state), [state]);

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(state)), [state]);

  function apply(action) {
    try {
      setState((current) => updateState(current, action));
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return React.createElement("main", { className: "card" },
    React.createElement("p", { className: "eyebrow" }, "KUNLIK ODAT"),
    React.createElement("h1", null, "Suv nazorati"),
    React.createElement("p", { className: "subtitle" }, "Bugungi suv miqdorini belgilang va maqsadga yaqinlashing."),
    React.createElement("section", { className: "summary", "aria-live": "polite" },
      React.createElement("div", null,
        React.createElement("strong", null, `${state.consumed} ml`),
        React.createElement("span", null, ` / ${state.goal} ml`)
      ),
      React.createElement("span", { className: "percent" }, `${progress.percent}%`)
    ),
    React.createElement("div", { className: "progress", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": progress.displayPercent },
      React.createElement("div", { style: { width: `${progress.displayPercent}%` } })
    ),
    React.createElement("p", { className: progress.completed ? "status done" : "status" },
      progress.completed ? "Ajoyib! Bugungi maqsad bajarildi." : `Yana ${progress.remaining} ml qoldi.`
    ),
    React.createElement("div", { className: "quick-actions" },
      [200, 250, 500].map((amount) => React.createElement("button", { key: amount, onClick: () => apply({ type: "add", amount }) }, `+${amount} ml`))
    ),
    React.createElement("form", { onSubmit: (event) => { event.preventDefault(); apply({ type: "add", amount: customAmount }); } },
      React.createElement("label", { htmlFor: "amount" }, "Boshqa miqdor"),
      React.createElement("div", { className: "field-row" },
        React.createElement("input", { id: "amount", type: "number", min: 1, max: 5000, value: customAmount, onChange: (event) => setCustomAmount(event.target.value), "aria-describedby": "error" }),
        React.createElement("button", { type: "submit", className: "primary" }, "Qo‘shish")
      )
    ),
    React.createElement("form", { onSubmit: (event) => { event.preventDefault(); apply({ type: "goal", goal: event.currentTarget.goal.value }); } },
      React.createElement("label", { htmlFor: "goal" }, "Kunlik maqsad (ml)"),
      React.createElement("div", { className: "field-row" },
        React.createElement("input", { id: "goal", name: "goal", type: "number", min: 250, max: 10000, defaultValue: state.goal }),
        React.createElement("button", { type: "submit" }, "Saqlash")
      )
    ),
    message && React.createElement("p", { id: "error", className: "error" }, message),
    React.createElement("button", { className: "reset", onClick: () => apply({ type: "reset" }) }, "Bugungi hisobni tozalash")
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
