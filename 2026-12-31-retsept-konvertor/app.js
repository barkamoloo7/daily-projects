"use strict";

const { useMemo, useState } = React;
const { scaleIngredients, formatAmount } = Retsept;

const DEFAULT_LINES = ["2 tuxum", "200 g un", "150 ml sut", "1 choy qoshiq tuz"];

function App() {
  const [from, setFrom] = useState(2);
  const [to, setTo] = useState(4);
  const [lines, setLines] = useState(DEFAULT_LINES);
  const [draft, setDraft] = useState("");
  const converted = useMemo(() => scaleIngredients(lines, from, to), [lines, from, to]);

  function addIngredient(event) {
    event.preventDefault();
    if (draft.trim()) { setLines((current) => [...current, draft.trim()]); setDraft(""); }
  }

  return React.createElement("main", { className: "card" },
    React.createElement("p", { className: "eyebrow" }, "OSON PISHIRING"),
    React.createElement("h1", null, "Retsept konvertori"),
    React.createElement("p", { className: "subtitle" }, "Retsept miqdorlarini kerakli porsiyaga bir zumda moslang."),
    React.createElement("section", { className: "servings" },
      React.createElement("label", null, "Asl porsiya", React.createElement("input", { type: "number", min: 1, value: from, onChange: (e) => setFrom(e.target.value) })),
      React.createElement("span", { className: "arrow" }, "→"),
      React.createElement("label", null, "Kerakli porsiya", React.createElement("input", { type: "number", min: 1, value: to, onChange: (e) => setTo(e.target.value) }))
    ),
    React.createElement("h2", null, "Ingredientlar"),
    React.createElement("ul", { className: "ingredients" }, converted.map((ingredient, index) => React.createElement("li", { key: `${ingredient.item}-${index}` },
      React.createElement("span", { className: "amount" }, formatAmount(ingredient.amount)),
      React.createElement("span", null, ingredient.item)
    ))),
    React.createElement("form", { onSubmit: addIngredient, className: "add-form" },
      React.createElement("label", { htmlFor: "ingredient" }, "Yangi ingredient"),
      React.createElement("div", { className: "field-row" },
        React.createElement("input", { id: "ingredient", value: draft, onChange: (e) => setDraft(e.target.value), placeholder: "masalan: 50 g shakar" }),
        React.createElement("button", { className: "primary", type: "submit" }, "Qo‘shish")
      )
    ),
    React.createElement("button", { className: "reset", onClick: () => setLines(DEFAULT_LINES) }, "Namunaviy retseptni tiklash")
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
