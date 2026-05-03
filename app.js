const recommendations = [
  {
    id: "distance",
    name: "Distance",
    formula: "d = v × t",
    hint: "Speed over time becomes distance.",
    color: "#1d72e8",
    labels: {
      d: ["Distance", "How much ground is covered."],
      v: ["Speed", "How quickly something moves."],
      t: ["Time", "How long the motion continues."]
    },
    ranges: {
      v: { min: 10, max: 100, value: 48, step: 1, unit: "km/h" },
      t: { min: 0.5, max: 5, value: 2.5, step: 0.5, unit: "h" }
    },
    unit: "km"
  },
  {
    id: "force",
    name: "Force",
    formula: "F = m × a",
    hint: "Mass times acceleration becomes push.",
    color: "#d64045",
    labels: {
      F: ["Force", "The size of the push or pull."],
      m: ["Mass", "How much matter has to be moved."],
      a: ["Acceleration", "How sharply speed changes."]
    },
    ranges: {
      m: { min: 5, max: 80, value: 28, step: 1, unit: "kg" },
      a: { min: 0.5, max: 8, value: 3, step: 0.5, unit: "m/s²" }
    },
    unit: "N"
  },
  {
    id: "area",
    name: "Circle Area",
    formula: "A = πr²",
    hint: "Radius squared makes area grow fast.",
    color: "#008f83",
    labels: {
      A: ["Area", "The flat space inside the circle."],
      r: ["Radius", "Distance from the center to the edge."]
    },
    ranges: {
      r: { min: 1, max: 9, value: 5, step: 0.5, unit: "cm" }
    },
    unit: "cm²"
  },
  {
    id: "energy",
    name: "Kinetic Energy",
    formula: "E = 0.5 × m × v²",
    hint: "Speed has a squared effect on energy.",
    color: "#c17900",
    labels: {
      E: ["Energy", "How much work the moving object can do."],
      m: ["Mass", "The amount of moving material."],
      v: ["Speed", "How fast the object is moving."]
    },
    ranges: {
      m: { min: 1, max: 20, value: 8, step: 1, unit: "kg" },
      v: { min: 2, max: 30, value: 14, step: 1, unit: "m/s" }
    },
    unit: "J"
  },
  {
    id: "power",
    name: "Power",
    formula: "P = W / t",
    hint: "How fast work is done.",
    color: "#d05a25",
    labels: {
      P: ["Power", "How quickly work is done."],
      p: ["Power", "How quickly work is done."],
      W: ["Work done", "Energy transferred by doing a task."],
      w: ["Work done", "Energy transferred by doing a task."],
      t: ["Time taken", "How long the task takes."]
    },
    ranges: {
      W: { min: 50, max: 1000, value: 500, step: 50, unit: "J" },
      w: { min: 50, max: 1000, value: 500, step: 50, unit: "J" },
      t: { min: 1, max: 20, value: 5, step: 1, unit: "s" }
    },
    unit: "W"
  },
  {
    id: "line",
    name: "Straight Line",
    formula: "y = m × x + b",
    hint: "Slope and starting value shape a line.",
    color: "#2c8a3d",
    labels: {
      y: ["Output", "The result after the line rule is applied."],
      m: ["Slope", "How steeply the line rises."],
      x: ["Input", "The value being transformed."],
      b: ["Start", "Where the line begins when input is zero."]
    },
    ranges: {
      m: { min: -5, max: 5, value: 2, step: 0.5, unit: "" },
      x: { min: -10, max: 10, value: 4, step: 1, unit: "" },
      b: { min: -10, max: 10, value: 1, step: 1, unit: "" }
    },
    unit: ""
  },
  {
    id: "quadratic",
    name: "Quadratic Formula",
    formula: "x = (-b + root(b² - 4ac)) / (2a)",
    hint: "Finds where a parabola touches the x-axis.",
    color: "#7446b8",
    labels: {
      x: ["Root", "One x-value where the curve crosses the x-axis."],
      a: ["Curve strength", "Controls how wide and which way the parabola opens."],
      b: ["Tilt", "Shifts the curve and changes the roots."],
      c: ["Height offset", "Moves the parabola up or down."]
    },
    ranges: {
      a: { min: -5, max: 5, value: 1, step: 0.5, unit: "" },
      b: { min: -12, max: 12, value: -5, step: 0.5, unit: "" },
      c: { min: -12, max: 12, value: 6, step: 0.5, unit: "" }
    },
    unit: ""
  },
  {
    id: "ohm",
    name: "Ohm's Law",
    formula: "V = I × R",
    hint: "Voltage is current pushed through resistance.",
    color: "#2f6f95",
    labels: {
      V: ["Voltage", "Electrical push across a component."],
      I: ["Current", "Flow of electric charge."],
      R: ["Resistance", "How strongly the component resists current."]
    },
    ranges: {
      I: { min: 0.1, max: 10, value: 2, step: 0.1, unit: "A" },
      R: { min: 1, max: 100, value: 12, step: 1, unit: "Ω" }
    },
    unit: "V"
  },
  {
    id: "pressure",
    name: "Pressure",
    formula: "p = F / A",
    hint: "Force spread over area becomes pressure.",
    color: "#8f3d6b",
    labels: {
      p: ["Pressure", "Force applied on each unit of area."],
      F: ["Force", "Push or pull applied to the surface."],
      A: ["Area", "Surface over which the force is spread."]
    },
    ranges: {
      F: { min: 10, max: 1000, value: 300, step: 10, unit: "N" },
      A: { min: 0.5, max: 20, value: 5, step: 0.5, unit: "m²" }
    },
    unit: "Pa"
  },
  {
    id: "density",
    name: "Density",
    formula: "D = m / V",
    hint: "Mass packed into volume gives density.",
    color: "#58712f",
    labels: {
      D: ["Density", "How much mass is packed into each volume."],
      m: ["Mass", "Amount of matter."],
      V: ["Volume", "Space occupied by the object."]
    },
    ranges: {
      m: { min: 1, max: 100, value: 40, step: 1, unit: "kg" },
      V: { min: 1, max: 50, value: 8, step: 1, unit: "m³" }
    },
    unit: "kg/m³"
  },
  {
    id: "acceleration",
    name: "Acceleration",
    formula: "a = (v - u) / t",
    hint: "Change in velocity divided by time.",
    color: "#5f6ec7",
    labels: {
      a: ["Acceleration", "How quickly velocity changes."],
      v: ["Final velocity", "Velocity after the change."],
      u: ["Initial velocity", "Velocity before the change."],
      t: ["Time", "How long the change takes."]
    },
    ranges: {
      v: { min: 0, max: 80, value: 30, step: 1, unit: "m/s" },
      u: { min: 0, max: 80, value: 10, step: 1, unit: "m/s" },
      t: { min: 1, max: 20, value: 5, step: 1, unit: "s" }
    },
    unit: "m/s²"
  },
  {
    id: "momentum",
    name: "Momentum",
    formula: "p = m × v",
    hint: "Moving mass carries momentum.",
    color: "#485a6f",
    labels: {
      p: ["Momentum", "Quantity of motion."],
      m: ["Mass", "Amount of moving matter."],
      v: ["Velocity", "Speed with direction."]
    },
    ranges: {
      m: { min: 1, max: 80, value: 12, step: 1, unit: "kg" },
      v: { min: 1, max: 50, value: 9, step: 1, unit: "m/s" }
    },
    unit: "kg m/s"
  },
  {
    id: "simple-interest",
    name: "Simple Interest",
    formula: "SI = P × R × t / 100",
    hint: "Interest grows with principal, rate, and time.",
    color: "#0f8b6f",
    labels: {
      SI: ["Simple interest", "Extra money earned or paid."],
      P: ["Principal", "Starting amount of money."],
      R: ["Rate", "Percent interest per year."],
      t: ["Time", "Number of years."]
    },
    ranges: {
      P: { min: 1000, max: 100000, value: 10000, step: 1000, unit: "" },
      R: { min: 1, max: 20, value: 8, step: 0.5, unit: "%" },
      t: { min: 1, max: 10, value: 3, step: 1, unit: "yr" }
    },
    unit: ""
  }
];

const aliasRules = [
  ["simpleinterest", "SI"],
  ["compoundinterest", "CI"],
  ["interest", "SI"],
  ["principal", "P"],
  ["rate", "R"],
  ["amount", "A"],
  ["voltage", "V"],
  ["potential", "V"],
  ["potentialdifference", "V"],
  ["current", "I"],
  ["resistance", "R"],
  ["density", "D"],
  ["volume", "V"],
  ["pressure", "p"],
  ["power", "P"],
  ["workdone", "W"],
  ["work", "W"],
  ["timetaken", "t"],
  ["time", "t"],
  ["period", "T"],
  ["frequency", "f"],
  ["wavelength", "L"],
  ["planckconstant", "h"],
  ["charge", "q"],
  ["quantityofcharge", "q"],
  ["heat", "Q"],
  ["specificheatcapacity", "c"],
  ["specificheat", "c"],
  ["temperaturechange", "T"],
  ["changeintemperature", "T"],
  ["moles", "n"],
  ["mole", "n"],
  ["molecularmass", "M"],
  ["molarmass", "M"],
  ["molarity", "C"],
  ["concentration", "C"],
  ["gravity", "g"],
  ["gravitationalfieldstrength", "g"],
  ["weight", "W"],
  ["distance", "d"],
  ["displacement", "s"],
  ["speed", "v"],
  ["velocity", "v"],
  ["finalvelocity", "v"],
  ["initialvelocity", "u"],
  ["acceleration", "a"],
  ["force", "F"],
  ["mass", "m"],
  ["momentum", "p"],
  ["energy", "E"],
  ["area", "A"],
  ["radius", "r"],
  ["height", "h"],
  ["length", "l"],
  ["breadth", "b"],
  ["width", "w"],
  ["temperature", "T"]
];

recommendations.push(
  {
    id: "speed",
    name: "Speed",
    formula: "v = d / t",
    hint: "Distance covered per unit time.",
    color: "#1d72e8",
    labels: {
      v: ["Speed", "How fast something moves."],
      d: ["Distance", "Ground covered."],
      t: ["Time", "How long motion takes."]
    },
    ranges: {
      d: { min: 10, max: 500, value: 120, step: 10, unit: "m" },
      t: { min: 1, max: 60, value: 12, step: 1, unit: "s" }
    },
    unit: "m/s"
  },
  {
    id: "work",
    name: "Work Done",
    formula: "W = F × d",
    hint: "Force through distance transfers energy.",
    color: "#d05a25",
    labels: {
      W: ["Work done", "Energy transferred by a force."],
      F: ["Force", "Push or pull applied."],
      d: ["Distance", "Distance moved in the force direction."]
    },
    ranges: {
      F: { min: 10, max: 500, value: 80, step: 10, unit: "N" },
      d: { min: 1, max: 30, value: 6, step: 1, unit: "m" }
    },
    unit: "J"
  },
  {
    id: "weight",
    name: "Weight",
    formula: "W = m × g",
    hint: "Mass in a gravitational field has weight.",
    color: "#6c7059",
    labels: {
      W: ["Weight", "Force due to gravity."],
      m: ["Mass", "Amount of matter."],
      g: ["Gravity", "Gravitational field strength."]
    },
    ranges: {
      m: { min: 1, max: 100, value: 20, step: 1, unit: "kg" },
      g: { min: 1, max: 15, value: 9.8, step: 0.1, unit: "m/s²" }
    },
    unit: "N"
  },
  {
    id: "heat",
    name: "Heat Energy",
    formula: "Q = m × c × T",
    hint: "Heat depends on mass, specific heat, and temperature change.",
    color: "#b84d3a",
    labels: {
      Q: ["Heat energy", "Thermal energy transferred."],
      m: ["Mass", "Amount of substance heated."],
      c: ["Specific heat", "Energy needed per kilogram per degree."],
      T: ["Temperature change", "Rise or fall in temperature."]
    },
    ranges: {
      m: { min: 0.1, max: 10, value: 2, step: 0.1, unit: "kg" },
      c: { min: 100, max: 5000, value: 4200, step: 100, unit: "J/kg°C" },
      T: { min: 1, max: 100, value: 20, step: 1, unit: "°C" }
    },
    unit: "J"
  },
  {
    id: "frequency",
    name: "Wave Speed",
    formula: "v = f × L",
    hint: "Wave speed is frequency times wavelength.",
    color: "#237b8e",
    labels: {
      v: ["Wave speed", "How fast the wave travels."],
      f: ["Frequency", "Oscillations per second."],
      L: ["Wavelength", "Length of one wave."]
    },
    ranges: {
      f: { min: 1, max: 100, value: 20, step: 1, unit: "Hz" },
      L: { min: 0.1, max: 10, value: 2, step: 0.1, unit: "m" }
    },
    unit: "m/s"
  },
  {
    id: "moles",
    name: "Moles",
    formula: "n = m / M",
    hint: "Mass divided by molar mass gives moles.",
    color: "#3f7b52",
    labels: {
      n: ["Moles", "Amount of substance."],
      m: ["Mass", "Given mass of the sample."],
      M: ["Molar mass", "Mass of one mole."]
    },
    ranges: {
      m: { min: 1, max: 500, value: 36, step: 1, unit: "g" },
      M: { min: 1, max: 200, value: 18, step: 1, unit: "g/mol" }
    },
    unit: "mol"
  },
  {
    id: "molarity",
    name: "Molarity",
    formula: "C = n / V",
    hint: "Moles per volume gives concentration.",
    color: "#437a9b",
    labels: {
      C: ["Concentration", "Moles per litre."],
      n: ["Moles", "Amount of solute."],
      V: ["Volume", "Volume of solution."]
    },
    ranges: {
      n: { min: 0.1, max: 5, value: 1, step: 0.1, unit: "mol" },
      V: { min: 0.1, max: 5, value: 2, step: 0.1, unit: "L" }
    },
    unit: "mol/L"
  }
);

const nodes = {
  form: document.getElementById("formulaForm"),
  input: document.getElementById("formulaInput"),
  status: document.getElementById("formulaStatus"),
  list: document.getElementById("formulaList"),
  controls: document.getElementById("controls"),
  equation: document.getElementById("equation"),
  meaning: document.getElementById("meaning"),
  play: document.getElementById("playButton"),
  canvas: document.getElementById("canvas"),
  legend: document.getElementById("legend"),
  metricLabel: document.getElementById("metricLabel"),
  metricValue: document.getElementById("metricValue"),
  story: document.getElementById("story"),
  exampleIntro: document.getElementById("exampleIntro"),
  exampleSteps: document.getElementById("exampleSteps"),
  variables: document.getElementById("variables")
};

const ctx = nodes.canvas.getContext("2d");
const state = {
  model: null,
  values: {},
  startedAt: performance.now()
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function canonicalizeFormula(input) {
  let formula = input;
  aliasRules
    .slice()
    .sort((a, b) => b[0].length - a[0].length)
    .forEach(([alias, symbol]) => {
      const spaced = alias.split("").join("\\s*");
      formula = formula.replace(new RegExp(`\\b${spaced}\\b`, "gi"), symbol);
    });
  return formula;
}

function normalizeFormula(input) {
  return canonicalizeFormula(input)
    .trim()
    .replace(/−/g, "-")
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/\broot\b/gi, "sqrt")
    .replace(/π(?=[a-zA-Z])/g, "pi*")
    .replace(/π/g, "pi")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/\s+/g, " ");
}

function displayFormula(input) {
  return input
    .trim()
    .replace(/\*/g, " × ")
    .replace(/\bsqrt\b/gi, "root")
    .replace(/\bpi\b/gi, "π")
    .replace(/\^2/g, "²")
    .replace(/\^3/g, "³")
    .replace(/\s+/g, " ");
}

function findRecommendation(formula) {
  const compact = normalizeFormula(formula).replace(/\s+/g, "").toLowerCase();
  return recommendations.find((item) => normalizeFormula(item.formula).replace(/\s+/g, "").toLowerCase() === compact);
}

function extractVariables(expression) {
  const parsed = addImplicitMultiplication(splitAdjacentVariables(normalizeFormula(expression)));
  const names = parsed.match(/\b[a-zA-Z]\w*\b/g) || [];
  return [...new Set(names.filter((name) => !["pi", "e", "sin", "cos", "tan", "sqrt", "abs", "log", "min", "max", "pow"].includes(name.toLowerCase())))];
}

function toJavaScriptExpression(expression) {
  let js = normalizeFormula(expression);
  js = splitAdjacentVariables(js);
  js = addImplicitMultiplication(js);
  js = js.replace(/\^/g, "**");
  js = js.replace(/\bpi\b/gi, "Math.PI").replace(/\be\b/g, "Math.E");
  ["sin", "cos", "tan", "sqrt", "abs", "log", "min", "max", "pow"].forEach((fn) => {
    js = js.replace(new RegExp(`\\b${fn}\\b`, "g"), `Math.${fn}`);
  });
  if (!/^[0-9a-zA-Z_+\-*/().,\s*]+$/.test(js)) {
    throw new Error("Unsupported characters");
  }
  return js;
}

function splitAdjacentVariables(expression) {
  const reserved = new Set(["pi", "e", "sin", "cos", "tan", "sqrt", "abs", "log", "min", "max", "pow"]);
  return expression.replace(/[a-zA-Z]{2,}/g, (word) => {
    if (reserved.has(word.toLowerCase())) return word;
    return word.split("").join("*");
  });
}

function addImplicitMultiplication(expression) {
  return expression
    .replace(/\b(pi|e)\s+(?=[a-zA-Z_(])/gi, "$1*")
    .replace(/\b([a-zA-Z])\s+(?=[a-zA-Z]\b|\()/g, "$1*")
    .replace(/(\d|\))(?=Math\.)/g, "$1*")
    .replace(/(\d|\))(?=[a-zA-Z_(])/g, "$1*")
    .replace(/\)(?=\()/g, ")*")
    .replace(/(Math\.[a-z]+)\*/g, "$1");
}

function compileFormula(rawInput) {
  const canonicalInput = canonicalizeFormula(rawInput);
  const normalized = normalizeFormula(canonicalInput);
  const parts = normalized.split("=");
  const output = parts.length > 1 ? parts[0].trim() : "result";
  const expression = parts.length > 1 ? parts.slice(1).join("=").trim() : normalized;
  if (!expression) throw new Error("Enter the right side of the formula.");

  const recommendation = findRecommendation(canonicalInput);
  const variables = extractVariables(expression);
  const jsExpression = toJavaScriptExpression(expression);
  const evaluator = new Function("vars", `with (vars) { return ${jsExpression}; }`);
  const color = recommendation?.color || pickColor(expression);

  return {
    id: recommendation?.id || "custom",
    output,
    expression,
    formula: displayFormula(canonicalInput),
    color,
    recommendation,
    variables,
    evaluator,
    unit: recommendation?.unit || "",
    labels: recommendation?.labels || {},
    ranges: recommendation?.ranges || {}
  };
}

function pickColor(expression) {
  if (expression.includes("^2") || expression.includes("²")) return "#008f83";
  if (expression.includes("+") || expression.includes("-")) return "#2c8a3d";
  if (expression.includes("/") || expression.includes("sqrt")) return "#7446b8";
  return "#1d72e8";
}

function defaultRange(variable, index) {
  return { min: -10, max: 20, value: index === 0 ? 5 : index + 2, step: 0.5, unit: "" };
}

function applyFormula(input) {
  try {
    const model = compileFormula(input);
    state.model = model;
    state.values = Object.fromEntries(model.variables.map((variable, index) => [variable, model.ranges[variable]?.value ?? defaultRange(variable, index).value]));
    state.startedAt = performance.now();
    nodes.input.value = model.formula;
    setStatus(`Visualized ${model.output} from ${model.variables.length || "no"} variable${model.variables.length === 1 ? "" : "s"}.`);
    render();
  } catch (error) {
    nodes.metricLabel.textContent = "Formula needs a small fix";
    nodes.metricValue.textContent = "Try y = m × x + b";
    nodes.meaning.textContent = error.message;
    setStatus(error.message, true);
  }
}

function setStatus(message, isError = false) {
  nodes.status.textContent = message;
  nodes.status.classList.toggle("is-error", isError);
}

function render() {
  const model = state.model;
  nodes.list.innerHTML = recommendations
    .map(
      (item) => `
        <button class="formula-tab" type="button" aria-selected="${item.id === model.id}" data-formula="${escapeHtml(item.formula)}">
          <span><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.hint)}</span></span>
          <span class="formula-chip" style="color:${item.color}; background:${tintColor(item.color)}">${escapeHtml(displayFormula(item.formula))}</span>
        </button>
      `
    )
    .join("");

  nodes.equation.textContent = model.formula;
  nodes.metricLabel.textContent = `${model.output} value`;
  nodes.meaning.textContent = buildMeaning(model);
  nodes.story.textContent = buildStory(model);
  nodes.controls.innerHTML = model.variables.length ? model.variables.map(renderControl).join("") : `<p class="subtitle">This formula has no adjustable variables.</p>`;
  nodes.variables.innerHTML = renderVariables(model);
  renderLegend();
  updateMetric();
  renderSolvedExample();
}

function tintColor(hex) {
  const clean = hex.replace("#", "");
  const red = parseInt(clean.slice(0, 2), 16);
  const green = parseInt(clean.slice(2, 4), 16);
  const blue = parseInt(clean.slice(4, 6), 16);
  const mix = (channel) => Math.round(channel + (255 - channel) * 0.86);
  return `rgb(${mix(red)}, ${mix(green)}, ${mix(blue)})`;
}

function renderControl(variable, index) {
  const range = state.model.ranges[variable] || defaultRange(variable, index);
  const value = state.values[variable];
  return `
    <div class="control">
      <label for="var-${escapeHtml(variable)}">
        <span>${escapeHtml(labelFor(variable)[0])}</span>
        <output id="${escapeHtml(variable)}Out">${formatValue(value, range.unit)}</output>
      </label>
      <input id="var-${escapeHtml(variable)}" data-key="${escapeHtml(variable)}" type="range" min="${range.min}" max="${range.max}" step="${range.step || 1}" value="${value}" />
    </div>
  `;
}

function renderVariables(model) {
  const outputLabel = labelFor(model.output);
  const rows = [[model.output, outputLabel[0], outputLabel[1] || "The value produced by the formula."], ...model.variables.map((variable) => [variable, labelFor(variable)[0], labelFor(variable)[1]])];
  return rows
    .map(
      ([symbol, name, copy]) => `
        <div class="variable">
          <div class="symbol" style="background:${model.color}">${escapeHtml(symbol)}</div>
          <div><strong>${escapeHtml(name)}</strong><span>${escapeHtml(copy)}</span></div>
        </div>
      `
    )
    .join("");
}

function labelFor(variable) {
  if (state.model?.labels[variable]) return state.model.labels[variable];
  if (state.model?.labels[variable.toUpperCase()]) return state.model.labels[variable.toUpperCase()];
  if (state.model?.labels[variable.toLowerCase()]) return state.model.labels[variable.toLowerCase()];
  const names = {
    P: ["Power", "How quickly work is done."],
    W: ["Work done", "Energy transferred by doing a task."],
    V: ["Voltage or volume", "Electrical potential, or space occupied depending on the formula."],
    I: ["Current", "Flow of electric charge."],
    R: ["Resistance or rate", "Opposition to current, or percent rate in interest formulas."],
    D: ["Density", "Mass packed into each unit volume."],
    Q: ["Heat or charge", "Thermal energy, or electric charge depending on the formula."],
    C: ["Concentration", "Amount of solute per volume."],
    M: ["Molar mass", "Mass of one mole."],
    L: ["Wavelength", "Length of one complete wave."],
    f: ["Frequency", "Repeats or oscillations per second."],
    g: ["Gravity", "Gravitational field strength."],
    n: ["Moles", "Amount of substance."],
    q: ["Charge", "Quantity of electric charge."],
    x: ["Input", "The value you feed into the formula."],
    y: ["Output", "The result that comes out."],
    a: ["Curve strength", "Often controls the main curve or acceleration."],
    c: ["Height offset", "A fixed amount that shifts the result."],
    r: ["Radius", "A distance from a center point."],
    h: ["Height", "A vertical measure."],
    w: ["Work or width", "The amount of work done, or a horizontal measure in geometry."],
    l: ["Length", "How long something is."],
    t: ["Time", "How long something continues."],
    v: ["Speed", "How fast something changes position."],
    a: ["Acceleration", "How quickly speed changes."],
    m: ["Mass or slope", "A multiplier that strongly changes the result."],
    b: ["Starting value", "A fixed amount added after scaling."]
  };
  return names[variable] || [variable, "Move this slider to see how it changes the result."];
}

function buildMeaning(model) {
  if (model.recommendation) return model.recommendation.hint;
  if (model.expression.includes("^2") || model.expression.includes("²")) return "One value is being squared, so small changes can make the answer grow quickly.";
  if (model.expression.includes("/")) return "This is a rate formula: the answer tells how much happens for each one unit of the bottom value.";
  if (model.expression.includes("*")) return "The answer grows when any multiplied value grows.";
  if (model.expression.includes("+")) return "The answer is made by adding parts together.";
  return "Change the sliders to see how each value changes the answer.";
}

function buildStory(model) {
  if (model.recommendation?.id === "distance") return "If you move faster or move for longer, you travel farther.";
  if (model.recommendation?.id === "force") return "A heavier object, or an object speeding up faster, needs a bigger push.";
  if (model.recommendation?.id === "area") return "A bigger radius makes the circle cover much more space.";
  if (model.recommendation?.id === "energy") return "A faster or heavier moving object has more energy.";
  if (model.recommendation?.id === "power") return "Power means how fast work is done. Doing the same work in less time means more power.";
  if (model.recommendation?.id === "quadratic") return "This finds where a curved graph crosses the x-axis.";
  if (model.recommendation?.id === "ohm") return "More current or more resistance gives more voltage.";
  if (model.recommendation?.id === "pressure") return "The same force on a smaller area gives more pressure.";
  if (model.recommendation?.id === "density") return "Density tells how tightly mass is packed into space.";
  if (model.recommendation?.id === "acceleration") return "Acceleration tells how quickly velocity changes.";
  if (model.recommendation?.id === "momentum") return "A heavier or faster object has more momentum.";
  if (model.recommendation?.id === "heat") return "More mass, more specific heat, or a bigger temperature change needs more heat energy.";
  if (model.recommendation?.id === "frequency") return "A wave moves faster when each wave is longer or when more waves pass each second.";
  if (model.recommendation?.id === "moles") return "Moles tell how many chemical packets are present in a sample.";
  if (model.recommendation?.id === "molarity") return "Molarity tells how concentrated a solution is.";
  if (model.recommendation?.id === "speed") return "Speed tells distance covered each second.";
  if (model.recommendation?.id === "work") return "Work is done when a force moves something through a distance.";
  if (model.recommendation?.id === "weight") return "Weight is the downward force caused by gravity.";
  if (model.recommendation?.id === "simple-interest") return "Interest grows when principal, rate, or time grows.";
  return `Each slider is one value in the formula. Move a slider and watch the answer change.`;
}

function formatValue(value, unit = "") {
  const safe = Number.isFinite(value) ? value : 0;
  const rounded = Math.abs(safe) >= 100 ? safe.toFixed(0) : Number.isInteger(safe) ? safe : safe.toFixed(1);
  return `${rounded}${unit ? ` ${unit}` : ""}`;
}

function calculate() {
  try {
    const value = Number(state.model.evaluator(state.values));
    return Number.isFinite(value) ? value : NaN;
  } catch {
    return NaN;
  }
}

function updateMetric() {
  const result = calculate();
  nodes.metricValue.textContent = Number.isFinite(result) ? formatValue(result, state.model.unit) : "Not a number";
  renderSolvedExample();
}

function renderSolvedExample() {
  if (!state.model || !nodes.exampleIntro || !nodes.exampleSteps) return;
  const model = state.model;
  const result = calculate();
  const values = model.variables.map((variable, index) => {
    const range = model.ranges[variable] || defaultRange(variable, index);
    return {
      symbol: variable,
      name: labelFor(variable)[0],
      value: state.values[variable],
      unit: range.unit || ""
    };
  });

  nodes.exampleIntro.textContent = buildExampleIntro(model, values);
  nodes.exampleSteps.innerHTML = [
    ...values.map(
      (item) => `
        <div class="example-step">
          <strong>${escapeHtml(item.symbol)} = ${escapeHtml(formatValue(item.value, item.unit))}</strong>
          means ${escapeHtml(item.name.toLowerCase())}.
        </div>
      `
    ),
    `<div class="example-step"><strong>Substitute:</strong> ${escapeHtml(buildSubstitution(model, values))}</div>`,
    `<div class="example-step"><strong>Answer:</strong> ${escapeHtml(model.output)} = ${escapeHtml(Number.isFinite(result) ? formatValue(result, model.unit) : "not a real number with these values")}</div>`
  ].join("");
}

function buildExampleIntro(model, values) {
  if (!values.length) return "This formula does not need any input values.";
  if (model.recommendation?.id === "power") return "Example: a machine does some work in a certain time. Find its power.";
  if (model.recommendation?.id === "distance") return "Example: an object moves at a steady speed for some time. Find the distance.";
  if (model.recommendation?.id === "force") return "Example: an object has mass and acceleration. Find the force needed.";
  if (model.recommendation?.id === "area") return "Example: a circle has a radius. Find the area inside it.";
  if (model.recommendation?.id === "ohm") return "Example: current flows through a resistor. Find the voltage.";
  if (model.recommendation?.id === "pressure") return "Example: a force acts on a surface. Find the pressure.";
  if (model.recommendation?.id === "density") return "Example: an object has mass and volume. Find its density.";
  return "Example using the current slider values:";
}

function buildSubstitution(model, values) {
  const expression = formatExampleMath(displayFormula(model.expression));
  const replacements = values.reduce((text, item) => {
    return text.replace(new RegExp(`\\b${item.symbol}\\b`, "g"), formatValue(item.value, item.unit));
  }, expression);
  return `${formatExampleMath(model.formula)}; ${model.output} = ${replacements}`;
}

function formatExampleMath(text) {
  return text
    .replace(/\s*=\s*/g, " = ")
    .replace(/\s*\/\s*/g, " / ")
    .replace(/\s*\+\s*/g, " + ")
    .replace(/\s*-\s*/g, " - ")
    .replace(/\s+/g, " ")
    .trim();
}

function renderLegend() {
  const entries = {
    distance: ["blue path: output distance", "moving dot: changing value", "ticks: time"],
    force: ["red arrow: output force", "block: mass", "blur: acceleration"],
    area: ["green disk: output area", "white line: radius", "rings: squared growth"],
    energy: ["amber trail: output energy", "ball size: mass", "spacing: speed effect"],
    power: ["orange flow: work done", "time gate: seconds taken", "meter: power output"],
    speed: ["track: distance", "timer: time taken", "runner: speed"],
    work: ["arrow: force", "crate path: distance", "filled bar: work done"],
    weight: ["down arrow: gravity", "block: mass", "scale: weight"],
    ohm: ["wire loop: circuit", "moving dots: current", "resistor: resistance"],
    pressure: ["press plate: force", "surface: area", "gauge: pressure"],
    density: ["container: volume", "dots: mass", "packing: density"],
    acceleration: ["start marker: initial velocity", "end marker: final velocity", "ticks: time"],
    momentum: ["moving block: mass", "trail: velocity", "impact bar: momentum"],
    heat: ["flame: heat transfer", "liquid: mass", "thermometer: temperature change"],
    frequency: ["wave: wavelength", "crests: frequency", "motion: wave speed"],
    moles: ["sample pile: mass", "molar packet: molar mass", "counter: moles"],
    molarity: ["beaker: solution volume", "solute dots: moles", "shade: concentration"],
    "simple-interest": ["money stack: principal", "rate meter: interest rate", "calendar: time"],
    line: ["green line: formula output", "dot: current input", "grid: coordinate plane"],
    quadratic: ["purple curve: parabola", "root marker: solution x", "axis crossing: real-life zero point"],
    custom: ["nodes: formula parts", "bars: variable size", "pulse: calculated output"]
  }[state.model.id] || ["nodes: formula parts", "bars: variable size", "pulse: calculated output"];

  nodes.legend.innerHTML = entries.map((entry) => `<span><b>${escapeHtml(entry.split(":")[0])}:</b>${escapeHtml(entry.split(":")[1])}</span>`).join("");
}

function resizeCanvas() {
  const rect = nodes.canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  nodes.canvas.width = Math.floor(rect.width * ratio);
  nodes.canvas.height = Math.floor(rect.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawGrid(width, height) {
  ctx.fillStyle = "#f9fbff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#e5eaf2";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
  ctx.stroke();
}

function drawLabel(text, x, y, color = "#1a1d24") {
  ctx.font = "700 15px Inter, system-ui, sans-serif";
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

function animate(now) {
  const rect = nodes.canvas.getBoundingClientRect();
  const width = rect.width;
  const height = rect.height;
  drawGrid(width, height);

  const elapsed = (now - state.startedAt) / 1000;
  const progress = Math.min(1, elapsed / 2.5);
  const loop = (elapsed % 3) / 3;

  if (state.model.id === "distance") drawDistance(width, height, progress);
  else if (state.model.id === "force") drawForce(width, height, progress);
  else if (state.model.id === "area") drawArea(width, height, progress);
  else if (state.model.id === "energy") drawEnergy(width, height, progress);
  else if (state.model.id === "power") drawPower(width, height, progress);
  else if (state.model.id === "speed") drawSpeed(width, height, progress);
  else if (state.model.id === "work") drawWork(width, height, progress);
  else if (state.model.id === "weight") drawWeight(width, height, progress);
  else if (state.model.id === "ohm") drawOhm(width, height, progress, loop);
  else if (state.model.id === "pressure") drawPressure(width, height, progress);
  else if (state.model.id === "density") drawDensity(width, height, progress);
  else if (state.model.id === "acceleration") drawAcceleration(width, height, progress);
  else if (state.model.id === "momentum") drawMomentum(width, height, progress);
  else if (state.model.id === "heat") drawHeat(width, height, progress, loop);
  else if (state.model.id === "frequency") drawWaveSpeed(width, height, progress, loop);
  else if (state.model.id === "moles") drawMoles(width, height, progress);
  else if (state.model.id === "molarity") drawMolarity(width, height, progress);
  else if (state.model.id === "simple-interest") drawSimpleInterest(width, height, progress);
  else if (state.model.id === "line") drawLine(width, height, progress);
  else if (state.model.id === "quadratic") drawQuadratic(width, height, progress);
  else drawCustom(width, height, progress, loop);

  requestAnimationFrame(animate);
}

function drawDistance(width, height, progress) {
  const v = state.values.v || 0;
  const t = state.values.t || 0;
  const distance = calculate();
  const start = 58;
  const end = width - 58;
  const roadY = height * 0.62;
  const road = Math.min(end - start, 120 + Math.abs(distance) * 2.2);
  const carX = start + road * progress;

  ctx.strokeStyle = "#202632";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(start, roadY);
  ctx.lineTo(end, roadY);
  ctx.stroke();

  ctx.strokeStyle = "#b8c2d2";
  ctx.lineWidth = 2;
  for (let i = 0; i <= Math.max(t, 1); i += 0.5) {
    const x = start + (road * i) / Math.max(t, 1);
    ctx.beginPath();
    ctx.moveTo(x, roadY - 28);
    ctx.lineTo(x, roadY + 28);
    ctx.stroke();
  }

  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(start, roadY - 42);
  ctx.lineTo(carX, roadY - 42);
  ctx.stroke();

  ctx.fillStyle = state.model.color;
  roundRect(carX - 28, roadY - 86, 56, 30, 8);
  ctx.fillStyle = "#0f1725";
  ctx.beginPath();
  ctx.arc(carX - 17, roadY - 50, 7, 0, Math.PI * 2);
  ctx.arc(carX + 17, roadY - 50, 7, 0, Math.PI * 2);
  ctx.fill();

  drawLabel(`v = ${v}`, start, roadY - 120, state.model.color);
  drawLabel(`t = ${t}`, start, roadY + 76);
  drawLabel(`${state.model.output} = ${formatValue(distance, state.model.unit)}`, Math.max(start, carX - 74), roadY - 100);
}

function drawForce(width, height, progress) {
  const m = state.values.m || 0;
  const a = state.values.a || 0;
  const force = calculate();
  const baseY = height * 0.65;
  const blockW = 70 + Math.max(0, m) * 2.4;
  const blockH = 78;
  const x = 96 + progress * Math.min(width * 0.26, Math.abs(a) * 22);

  ctx.fillStyle = "#f1f4f9";
  ctx.strokeStyle = "#d1d8e4";
  roundRect(x, baseY - blockH, blockW, blockH, 8);

  ctx.fillStyle = "rgba(214, 64, 69, 0.16)";
  for (let i = 0; i < 5; i++) roundRect(x - 18 - i * Math.abs(a) * 2, baseY - blockH + 10, 10, blockH - 20, 4);

  ctx.strokeStyle = state.model.color;
  ctx.fillStyle = state.model.color;
  ctx.lineWidth = 10;
  const arrowStart = x - 82;
  const arrowEnd = x - 12;
  ctx.beginPath();
  ctx.moveTo(arrowStart, baseY - blockH / 2);
  ctx.lineTo(arrowEnd, baseY - blockH / 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(arrowEnd, baseY - blockH / 2);
  ctx.lineTo(arrowEnd - 18, baseY - blockH / 2 - 14);
  ctx.lineTo(arrowEnd - 18, baseY - blockH / 2 + 14);
  ctx.closePath();
  ctx.fill();

  drawLabel(`m = ${m}`, x + 18, baseY - 35);
  drawLabel(`a = ${a}`, x, baseY + 42, state.model.color);
  drawLabel(`${state.model.output} = ${formatValue(force, state.model.unit)}`, arrowStart, baseY - blockH / 2 - 28, state.model.color);
}

function drawArea(width, height, progress) {
  const r = state.values.r || 0;
  const cx = width / 2;
  const cy = height * 0.5;
  const maxRadius = Math.min(width, height) * 0.34;
  const radius = (maxRadius * Math.abs(r)) / 9;
  const animatedRadius = radius * progress;

  ctx.fillStyle = "rgba(0, 143, 131, 0.18)";
  ctx.beginPath();
  ctx.arc(cx, cy, animatedRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, animatedRadius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(0, 143, 131, 0.34)";
  ctx.lineWidth = 2;
  for (let i = 1; i <= 4; i++) {
    ctx.beginPath();
    ctx.arc(cx, cy, (animatedRadius * i) / 4, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + animatedRadius, cy);
  ctx.stroke();

  drawLabel(`r = ${r}`, cx + animatedRadius / 2 - 24, cy - 14, state.model.color);
  drawLabel(`${state.model.output} = ${formatValue(calculate(), state.model.unit)}`, cx - 58, cy + animatedRadius + 38);
}

function drawEnergy(width, height, progress) {
  const m = state.values.m || 0;
  const v = state.values.v || 0;
  const start = 70;
  const travel = Math.min(width - 150, 180 + Math.abs(v) * 12);
  const x = start + travel * progress;
  const y = height * 0.56;
  const ball = 18 + Math.max(0, m) * 1.5;

  ctx.strokeStyle = "#1f2631";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(45, y + ball + 8);
  ctx.lineTo(width - 45, y + ball + 8);
  ctx.stroke();

  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = `rgba(193, 121, 0, ${Math.max(0, 0.18 - i * 0.018)})`;
    ctx.beginPath();
    ctx.arc(x - i * Math.abs(v) * 0.9, y, ball, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = state.model.color;
  ctx.beginPath();
  ctx.arc(x, y, ball, 0, Math.PI * 2);
  ctx.fill();

  drawLabel(`m = ${m}`, 62, y - ball - 42);
  drawLabel(`v = ${v}`, 62, y - ball - 18, state.model.color);
  drawLabel(`${state.model.output} = ${formatValue(calculate(), state.model.unit)}`, Math.min(x + ball + 16, width - 150), y + 5, state.model.color);
}

function drawPower(width, height, progress) {
  const work = state.values.W ?? state.values.w ?? 0;
  const time = state.values.t || 1;
  const power = calculate();
  const startX = 70;
  const endX = width - 92;
  const trackY = height * 0.52;
  const workWidth = Math.min(endX - startX, 90 + work * 0.45);
  const gateX = startX + Math.min(workWidth, (workWidth * progress));
  const meter = Math.min(1, Math.abs(power) / 220);

  ctx.strokeStyle = "#202632";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(startX, trackY);
  ctx.lineTo(endX, trackY);
  ctx.stroke();

  ctx.fillStyle = "rgba(208, 90, 37, 0.16)";
  ctx.strokeStyle = "rgba(208, 90, 37, 0.45)";
  roundRect(startX, trackY - 42, workWidth * progress, 84, 8);

  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(gateX, trackY - 58);
  ctx.lineTo(gateX, trackY + 58);
  ctx.stroke();

  const meterX = width * 0.68;
  const meterY = height * 0.27;
  ctx.strokeStyle = "#d1d8e4";
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.arc(meterX, meterY, 54, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = state.model.color;
  ctx.beginPath();
  ctx.arc(meterX, meterY, 54, Math.PI, Math.PI + Math.PI * meter * progress);
  ctx.stroke();

  ctx.fillStyle = state.model.color;
  ctx.beginPath();
  ctx.arc(meterX, meterY, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(meterX, meterY);
  ctx.lineTo(meterX + Math.cos(Math.PI + Math.PI * meter * progress) * 48, meterY + Math.sin(Math.PI + Math.PI * meter * progress) * 48);
  ctx.stroke();

  drawLabel(`work = ${formatValue(work, "J")}`, startX, trackY - 78, state.model.color);
  drawLabel(`time = ${formatValue(time, "s")}`, gateX - 34, trackY + 84);
  drawLabel(`${state.model.output} = ${formatValue(power, state.model.unit)}`, meterX - 48, meterY + 34, state.model.color);
}

function drawSpeed(width, height, progress) {
  const d = state.values.d || 0;
  const t = state.values.t || 1;
  const speed = calculate();
  const start = 62;
  const end = width - 62;
  const y = height * 0.58;
  const track = Math.min(end - start, 120 + d * 1.2);
  const runnerX = start + track * progress;

  ctx.strokeStyle = "#202632";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(start, y);
  ctx.lineTo(end, y);
  ctx.stroke();

  ctx.strokeStyle = "#aeb8c8";
  ctx.lineWidth = 2;
  for (let i = 0; i <= t; i++) {
    const x = start + (track * i) / Math.max(t, 1);
    ctx.beginPath();
    ctx.moveTo(x, y - 22);
    ctx.lineTo(x, y + 22);
    ctx.stroke();
  }

  ctx.fillStyle = state.model.color;
  ctx.beginPath();
  ctx.arc(runnerX, y - 32, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(runnerX, y - 18);
  ctx.lineTo(runnerX - 12, y + 12);
  ctx.moveTo(runnerX, y - 18);
  ctx.lineTo(runnerX + 18, y + 12);
  ctx.moveTo(runnerX - 7, y - 2);
  ctx.lineTo(runnerX + 18, y - 20);
  ctx.stroke();

  drawLabel(`distance = ${formatValue(d, "m")}`, start, y - 76, state.model.color);
  drawLabel(`time = ${formatValue(t, "s")}`, start, y + 62);
  drawLabel(`speed = ${formatValue(speed, state.model.unit)}`, Math.min(runnerX + 18, width - 180), y - 22, state.model.color);
}

function drawWork(width, height, progress) {
  const force = state.values.F || 0;
  const distance = state.values.d || 0;
  const work = calculate();
  const y = height * 0.62;
  const x = 80 + Math.min(width * 0.42, distance * 12) * progress;
  const crateW = 84;

  ctx.strokeStyle = "#202632";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(54, y + 42);
  ctx.lineTo(width - 54, y + 42);
  ctx.stroke();

  ctx.fillStyle = "#f7efe9";
  ctx.strokeStyle = "#c9b4a4";
  roundRect(x, y - 32, crateW, 72, 8);
  drawLabel("crate", x + 22, y + 10);

  ctx.strokeStyle = state.model.color;
  ctx.fillStyle = state.model.color;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x - 74, y + 4);
  ctx.lineTo(x - 10, y + 4);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 4);
  ctx.lineTo(x - 28, y - 10);
  ctx.lineTo(x - 28, y + 18);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(208, 90, 37, 0.18)";
  ctx.fillRect(80, y + 56, Math.min(width - 160, Math.abs(work) * 0.15) * progress, 18);
  drawLabel(`force = ${formatValue(force, "N")}`, 64, y - 74, state.model.color);
  drawLabel(`distance = ${formatValue(distance, "m")}`, 64, y + 104);
  drawLabel(`work = ${formatValue(work, state.model.unit)}`, width * 0.58, y - 60, state.model.color);
}

function drawWeight(width, height, progress) {
  const m = state.values.m || 0;
  const g = state.values.g || 0;
  const weight = calculate();
  const cx = width / 2;
  const top = height * 0.2;
  const blockW = 80 + m * 1.1;
  const blockH = 66;

  ctx.strokeStyle = "#202632";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - 130, top);
  ctx.lineTo(cx + 130, top);
  ctx.moveTo(cx, top);
  ctx.lineTo(cx, top + 70);
  ctx.stroke();

  ctx.fillStyle = "#f1f4f9";
  ctx.strokeStyle = "#c6cfdd";
  roundRect(cx - blockW / 2, top + 70, blockW, blockH, 8);

  ctx.strokeStyle = state.model.color;
  ctx.fillStyle = state.model.color;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(cx, top + 70 + blockH);
  ctx.lineTo(cx, top + 70 + blockH + 96 * progress);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, top + 70 + blockH + 96 * progress);
  ctx.lineTo(cx - 14, top + 70 + blockH + 74 * progress);
  ctx.lineTo(cx + 14, top + 70 + blockH + 74 * progress);
  ctx.closePath();
  ctx.fill();

  drawLabel(`mass = ${formatValue(m, "kg")}`, cx - 52, top + 110);
  drawLabel(`gravity = ${formatValue(g, "m/s²")}`, 64, height - 72);
  drawLabel(`weight = ${formatValue(weight, state.model.unit)}`, cx + 28, top + 198, state.model.color);
}

function drawOhm(width, height, progress, loop) {
  const current = state.values.I || 0;
  const resistance = state.values.R || 0;
  const voltage = calculate();
  const left = width * 0.18;
  const right = width * 0.82;
  const top = height * 0.28;
  const bottom = height * 0.68;
  const dots = Math.max(3, Math.min(14, Math.round(current * 1.4)));

  ctx.strokeStyle = "#202632";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(right, top);
  ctx.lineTo(right, bottom);
  ctx.lineTo(left, bottom);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = state.model.color;
  roundRect(width * 0.43, top - 22, width * 0.16 + resistance * 0.5, 44, 6);
  drawLabel("R", width * 0.5, top + 5, state.model.color);

  for (let i = 0; i < dots; i++) {
    const pos = (loop + i / dots) % 1;
    const perimeter = 2 * (right - left) + 2 * (bottom - top);
    let dist = pos * perimeter;
    let x = left;
    let y = top;
    if (dist < right - left) x = left + dist;
    else if ((dist -= right - left) < bottom - top) {
      x = right;
      y = top + dist;
    } else if ((dist -= bottom - top) < right - left) {
      x = right - dist;
      y = bottom;
    } else {
      dist -= right - left;
      y = bottom - dist;
    }
    ctx.fillStyle = state.model.color;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  drawLabel(`current = ${formatValue(current, "A")}`, left, bottom + 48, state.model.color);
  drawLabel(`resistance = ${formatValue(resistance, "Ω")}`, width * 0.42, top - 38);
  drawLabel(`voltage = ${formatValue(voltage, state.model.unit)}`, left, top - 58, state.model.color);
}

function drawPressure(width, height, progress) {
  const force = state.values.F || 0;
  const area = state.values.A || 1;
  const pressure = calculate();
  const cx = width / 2;
  const surfaceY = height * 0.67;
  const surfaceW = 100 + area * 10;

  ctx.fillStyle = "#eef2f7";
  ctx.strokeStyle = "#c6cfdd";
  roundRect(cx - surfaceW / 2, surfaceY, surfaceW, 34, 8);

  ctx.strokeStyle = state.model.color;
  ctx.fillStyle = state.model.color;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(cx, surfaceY - 160 * progress);
  ctx.lineTo(cx, surfaceY - 16);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx, surfaceY - 16);
  ctx.lineTo(cx - 16, surfaceY - 42);
  ctx.lineTo(cx + 16, surfaceY - 42);
  ctx.closePath();
  ctx.fill();

  const gauge = Math.min(1, Math.abs(pressure) / 160);
  ctx.strokeStyle = "#d1d8e4";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(110, 110, 48, Math.PI, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = state.model.color;
  ctx.beginPath();
  ctx.arc(110, 110, 48, Math.PI, Math.PI + Math.PI * gauge * progress);
  ctx.stroke();

  drawLabel(`force = ${formatValue(force, "N")}`, cx + 22, surfaceY - 96, state.model.color);
  drawLabel(`area = ${formatValue(area, "m²")}`, cx - 54, surfaceY + 68);
  drawLabel(`pressure = ${formatValue(pressure, state.model.unit)}`, 68, 150, state.model.color);
}

function drawDensity(width, height, progress) {
  const mass = state.values.m || 0;
  const volume = state.values.V || 1;
  const density = calculate();
  const boxW = 150 + volume * 4;
  const boxH = 190;
  const x = width / 2 - boxW / 2;
  const y = height * 0.23;
  const particles = Math.min(80, Math.max(6, Math.round(mass)));

  ctx.fillStyle = "#f8fbff";
  ctx.strokeStyle = "#9fb0c6";
  roundRect(x, y, boxW, boxH, 8);

  ctx.fillStyle = state.model.color;
  for (let i = 0; i < particles * progress; i++) {
    const px = x + 18 + ((i * 37) % Math.max(30, boxW - 36));
    const py = y + 18 + ((i * 53) % (boxH - 36));
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  drawLabel(`mass = ${formatValue(mass, "kg")}`, x, y - 32, state.model.color);
  drawLabel(`volume = ${formatValue(volume, "m³")}`, x, y + boxH + 34);
  drawLabel(`density = ${formatValue(density, state.model.unit)}`, x + boxW + 24, y + 74, state.model.color);
}

function drawAcceleration(width, height, progress) {
  const v = state.values.v || 0;
  const u = state.values.u || 0;
  const t = state.values.t || 1;
  const acceleration = calculate();
  const start = 62;
  const end = width - 62;
  const y = height * 0.58;
  const x = start + (end - start) * progress;

  ctx.strokeStyle = "#202632";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(start, y);
  ctx.lineTo(end, y);
  ctx.stroke();

  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 3;
  for (let i = 0; i < 7; i++) {
    const gap = 20 + i * Math.max(2, Math.abs(acceleration));
    const tx = start + i * gap * progress;
    if (tx > end) break;
    ctx.beginPath();
    ctx.moveTo(tx, y - 28);
    ctx.lineTo(tx, y + 28);
    ctx.stroke();
  }

  ctx.fillStyle = state.model.color;
  roundRect(x - 28, y - 58, 56, 30, 8);
  drawLabel(`u = ${formatValue(u, "m/s")}`, start, y - 88);
  drawLabel(`v = ${formatValue(v, "m/s")}`, end - 112, y - 88, state.model.color);
  drawLabel(`time = ${formatValue(t, "s")}`, start, y + 70);
  drawLabel(`a = ${formatValue(acceleration, state.model.unit)}`, x - 34, y - 76, state.model.color);
}

function drawMomentum(width, height, progress) {
  const mass = state.values.m || 0;
  const velocity = state.values.v || 0;
  const momentum = calculate();
  const y = height * 0.58;
  const x = 70 + Math.min(width - 180, velocity * 12) * progress;
  const block = 42 + mass * 1.4;

  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = `rgba(72, 90, 111, ${0.16 - i * 0.015})`;
    ctx.fillRect(x - i * velocity * 0.7, y - block / 2, block, block);
  }
  ctx.fillStyle = state.model.color;
  ctx.strokeStyle = "#334155";
  roundRect(x, y - block / 2, block, block, 8);

  ctx.fillStyle = "rgba(72, 90, 111, 0.2)";
  ctx.fillRect(width - 90, y - 70, 18, 140);
  drawLabel(`mass = ${formatValue(mass, "kg")}`, 64, y - 104);
  drawLabel(`velocity = ${formatValue(velocity, "m/s")}`, 64, y - 78, state.model.color);
  drawLabel(`momentum = ${formatValue(momentum, state.model.unit)}`, Math.min(x + block + 18, width - 230), y + 7, state.model.color);
}

function drawHeat(width, height, progress, loop) {
  const mass = state.values.m || 0;
  const specific = state.values.c || 0;
  const temp = state.values.T || 0;
  const heat = calculate();
  const beakerX = width * 0.34;
  const beakerY = height * 0.24;
  const beakerW = 160;
  const beakerH = 220;
  const liquidH = Math.min(beakerH - 26, 40 + mass * 18);

  ctx.strokeStyle = "#8ea1b8";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(beakerX, beakerY);
  ctx.lineTo(beakerX + 18, beakerY + beakerH);
  ctx.lineTo(beakerX + beakerW - 18, beakerY + beakerH);
  ctx.lineTo(beakerX + beakerW, beakerY);
  ctx.stroke();

  ctx.fillStyle = "rgba(184, 77, 58, 0.22)";
  ctx.fillRect(beakerX + 22, beakerY + beakerH - liquidH * progress, beakerW - 44, liquidH * progress);

  ctx.fillStyle = "#d05a25";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    const fx = beakerX + 46 + i * 34;
    const fy = beakerY + beakerH + 38;
    ctx.moveTo(fx, fy);
    ctx.quadraticCurveTo(fx - 20, fy - 28 - Math.sin(loop * Math.PI * 2 + i) * 10, fx, fy - 58);
    ctx.quadraticCurveTo(fx + 18, fy - 24, fx, fy);
    ctx.fill();
  }

  const thermX = beakerX + beakerW + 72;
  ctx.strokeStyle = "#b8c2d2";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(thermX, beakerY + 18);
  ctx.lineTo(thermX, beakerY + beakerH - 8);
  ctx.stroke();
  ctx.strokeStyle = state.model.color;
  ctx.beginPath();
  ctx.moveTo(thermX, beakerY + beakerH - 8);
  ctx.lineTo(thermX, beakerY + beakerH - 8 - Math.min(170, temp * 1.7) * progress);
  ctx.stroke();

  drawLabel(`m = ${formatValue(mass, "kg")}`, beakerX - 10, beakerY - 28);
  drawLabel(`c = ${formatValue(specific, "J/kg°C")}`, beakerX - 10, beakerY - 4);
  drawLabel(`ΔT = ${formatValue(temp, "°C")}`, thermX + 18, beakerY + 80, state.model.color);
  drawLabel(`Q = ${formatValue(heat, state.model.unit)}`, beakerX + 10, beakerY + beakerH + 88, state.model.color);
}

function drawWaveSpeed(width, height, progress, loop) {
  const frequency = state.values.f || 0;
  const wavelength = state.values.L || 0;
  const speed = calculate();
  const mid = height * 0.5;
  const start = 50;
  const end = width - 50;
  const amp = 42;
  const lambdaPx = Math.max(45, wavelength * 42);

  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let x = start; x <= end; x += 5) {
    const y = mid + Math.sin((x / lambdaPx + loop * frequency * 0.08) * Math.PI * 2) * amp * progress;
    if (x === start) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.strokeStyle = "#202632";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(start, mid + 86);
  ctx.lineTo(start + lambdaPx, mid + 86);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(start, mid + 76);
  ctx.lineTo(start, mid + 96);
  ctx.moveTo(start + lambdaPx, mid + 76);
  ctx.lineTo(start + lambdaPx, mid + 96);
  ctx.stroke();

  drawLabel(`wavelength = ${formatValue(wavelength, "m")}`, start, mid + 120);
  drawLabel(`frequency = ${formatValue(frequency, "Hz")}`, start, mid - 100, state.model.color);
  drawLabel(`wave speed = ${formatValue(speed, state.model.unit)}`, width * 0.56, mid - 100, state.model.color);
}

function drawMoles(width, height, progress) {
  const mass = state.values.m || 0;
  const molarMass = state.values.M || 1;
  const moles = calculate();
  const baseY = height * 0.68;
  const leftX = width * 0.22;
  const rightX = width * 0.62;
  const pile = Math.min(42, Math.round(mass / 5));

  ctx.fillStyle = "#f3eadf";
  ctx.strokeStyle = "#cdb79d";
  roundRect(leftX - 70, baseY - 70, 140, 96, 8);
  ctx.fillStyle = state.model.color;
  for (let i = 0; i < pile * progress; i++) {
    ctx.beginPath();
    ctx.arc(leftX - 50 + (i % 7) * 16, baseY - 48 + Math.floor(i / 7) * 14, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "#202632";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(width * 0.42, baseY - 22);
  ctx.lineTo(width * 0.54, baseY - 22);
  ctx.stroke();
  drawLabel("divide by", width * 0.43, baseY - 42);

  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = state.model.color;
  roundRect(rightX - 50, baseY - 78, 100, 112, 8);
  drawLabel("1 mol", rightX - 22, baseY - 24, state.model.color);
  drawLabel(formatValue(molarMass, "g/mol"), rightX - 38, baseY + 4);

  drawLabel(`sample mass = ${formatValue(mass, "g")}`, leftX - 84, baseY + 64);
  drawLabel(`moles = ${formatValue(moles, state.model.unit)}`, width * 0.52, baseY + 82, state.model.color);
}

function drawMolarity(width, height, progress) {
  const moles = state.values.n || 0;
  const volume = state.values.V || 1;
  const molarity = calculate();
  const x = width * 0.35;
  const y = height * 0.2;
  const w = 180;
  const h = 250;
  const liquidH = Math.min(h - 30, 45 + volume * 38);
  const particles = Math.min(70, Math.round(moles * 18));

  ctx.strokeStyle = "#8ea1b8";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 18, y + h);
  ctx.lineTo(x + w - 18, y + h);
  ctx.lineTo(x + w, y);
  ctx.stroke();

  ctx.fillStyle = "rgba(67, 122, 155, 0.22)";
  ctx.fillRect(x + 22, y + h - liquidH * progress, w - 44, liquidH * progress);

  ctx.fillStyle = state.model.color;
  for (let i = 0; i < particles * progress; i++) {
    const px = x + 35 + ((i * 29) % (w - 70));
    const py = y + h - liquidH + 16 + ((i * 41) % Math.max(20, liquidH - 24));
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  drawLabel(`solute = ${formatValue(moles, "mol")}`, x - 10, y - 28, state.model.color);
  drawLabel(`solution volume = ${formatValue(volume, "L")}`, x - 10, y + h + 34);
  drawLabel(`concentration = ${formatValue(molarity, state.model.unit)}`, x + w + 24, y + 120, state.model.color);
}

function drawSimpleInterest(width, height, progress) {
  const principal = state.values.P || 0;
  const rate = state.values.R || 0;
  const time = state.values.t || 0;
  const interest = calculate();
  const baseX = 70;
  const baseY = height * 0.66;
  const stack = Math.min(8, Math.round(principal / 10000));

  for (let i = 0; i < stack; i++) {
    ctx.fillStyle = "#e9fff8";
    ctx.strokeStyle = "#98c9b8";
    roundRect(baseX + i * 10, baseY - i * 12, 130, 42, 8);
    drawLabel("P", baseX + 56 + i * 10, baseY + 26 - i * 12, state.model.color);
  }

  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(width * 0.42, baseY - 40);
  ctx.lineTo(width * 0.66, baseY - 40);
  ctx.stroke();
  ctx.fillStyle = state.model.color;
  ctx.beginPath();
  ctx.moveTo(width * 0.66, baseY - 40);
  ctx.lineTo(width * 0.62, baseY - 58);
  ctx.lineTo(width * 0.62, baseY - 22);
  ctx.closePath();
  ctx.fill();

  const bars = Math.min(10, time);
  ctx.fillStyle = "rgba(15, 139, 111, 0.18)";
  for (let i = 0; i < bars * progress; i++) {
    ctx.fillRect(width * 0.48 + i * 18, baseY + 18, 12, 44);
  }

  drawLabel(`principal = ${formatValue(principal)}`, baseX, baseY - 92);
  drawLabel(`rate = ${formatValue(rate, "%")}`, width * 0.43, baseY - 78, state.model.color);
  drawLabel(`time = ${formatValue(time, "yr")}`, width * 0.48, baseY + 88);
  drawLabel(`interest = ${formatValue(interest, state.model.unit)}`, width * 0.68, baseY - 22, state.model.color);
}

function drawLine(width, height, progress) {
  const m = state.values.m || 0;
  const xValue = state.values.x || 0;
  const b = state.values.b || 0;
  const cx = width / 2;
  const cy = height / 2;
  const scale = Math.min(width, height) / 28;

  ctx.strokeStyle = "#b8c2d2";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(40, cy);
  ctx.lineTo(width - 40, cy);
  ctx.moveTo(cx, 40);
  ctx.lineTo(cx, height - 40);
  ctx.stroke();

  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let px = -12; px <= 12; px += 0.5) {
    const py = m * px + b;
    const sx = cx + px * scale;
    const sy = cy - py * scale * progress;
    if (px === -12) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.stroke();

  const yValue = calculate();
  ctx.fillStyle = state.model.color;
  ctx.beginPath();
  ctx.arc(cx + xValue * scale, cy - yValue * scale, 10, 0, Math.PI * 2);
  ctx.fill();

  drawLabel(`x = ${xValue}`, cx + xValue * scale + 14, cy - yValue * scale - 10);
  drawLabel(`${state.model.output} = ${formatValue(yValue)}`, 58, 70, state.model.color);
}

function drawQuadratic(width, height, progress) {
  const a = state.values.a || 1;
  const b = state.values.b || 0;
  const c = state.values.c || 0;
  const root = calculate();
  const cx = width / 2;
  const cy = height * 0.56;
  const scaleX = Math.min(width, height) / 26;
  const scaleY = Math.min(width, height) / 90;
  const disc = b * b - 4 * a * c;

  ctx.strokeStyle = "#b8c2d2";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(42, cy);
  ctx.lineTo(width - 42, cy);
  ctx.moveTo(cx, 42);
  ctx.lineTo(cx, height - 64);
  ctx.stroke();

  ctx.strokeStyle = state.model.color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  let started = false;
  for (let px = -12; px <= 12; px += 0.18) {
    const py = a * px * px + b * px + c;
    const sx = cx + px * scaleX;
    const sy = cy - py * scaleY * progress;
    if (!started) {
      ctx.moveTo(sx, sy);
      started = true;
    } else {
      ctx.lineTo(sx, sy);
    }
  }
  ctx.stroke();

  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  ctx.fillStyle = "rgba(116, 70, 184, 0.18)";
  ctx.beginPath();
  ctx.arc(cx + vertexX * scaleX, cy - vertexY * scaleY * progress, 15, 0, Math.PI * 2);
  ctx.fill();

  if (Number.isFinite(root)) {
    const rootX = cx + root * scaleX;
    ctx.fillStyle = state.model.color;
    ctx.beginPath();
    ctx.arc(rootX, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    drawLabel(`x = ${formatValue(root)}`, rootX + 14, cy - 14, state.model.color);
  } else {
    drawLabel("No real root for this discriminant", 58, 78, state.model.color);
  }

  drawLabel(`b² - 4ac = ${formatValue(disc)}`, 58, 70, state.model.color);
  drawLabel(`y = ${formatValue(a)}x² + ${formatValue(b)}x + ${formatValue(c)}`, 58, height - 44);
}

function drawCustom(width, height, progress, loop) {
  const model = state.model;
  const result = calculate();
  const centerX = width * 0.68;
  const centerY = height * 0.48;
  const radius = 42 + Math.min(96, Math.abs(Number.isFinite(result) ? result : 0) * 4);

  ctx.strokeStyle = model.color;
  ctx.fillStyle = `${model.color}22`;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * (0.75 + progress * 0.25), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  drawLabel(`${model.output} = ${formatValue(result, model.unit)}`, centerX - 58, centerY + 5, model.color);

  const startX = 70;
  const gap = Math.max(60, (height - 160) / Math.max(model.variables.length, 1));
  model.variables.forEach((variable, index) => {
    const y = 88 + index * gap;
    const value = state.values[variable];
    const bar = Math.min(width * 0.32, 35 + Math.abs(value) * 10);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = "#d1d8e4";
    roundRect(startX, y, width * 0.28, 32, 7);
    ctx.fillStyle = model.color;
    ctx.fillRect(startX, y, bar * progress, 32);
    ctx.strokeStyle = `${model.color}99`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(startX + bar, y + 16);
    ctx.lineTo(centerX - radius + Math.sin(loop * Math.PI * 2) * 8, centerY);
    ctx.stroke();
    drawLabel(`${variable} = ${formatValue(value)}`, startX, y - 11);
  });
}

nodes.form.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFormula(nodes.input.value);
});

let inputTimer;

nodes.input.addEventListener("input", () => {
  clearTimeout(inputTimer);
  setStatus("Reading formula...");
  inputTimer = setTimeout(() => applyFormula(nodes.input.value), 350);
});

nodes.input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    clearTimeout(inputTimer);
    applyFormula(nodes.input.value);
  }
});

nodes.list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-formula]");
  if (!button) return;
  applyFormula(button.dataset.formula);
});

nodes.controls.addEventListener("input", (event) => {
  const input = event.target.closest("input[type='range']");
  if (!input) return;
  const key = input.dataset.key;
  const range = state.model.ranges[key] || defaultRange(key, state.model.variables.indexOf(key));
  state.values[key] = Number(input.value);
  document.getElementById(`${key}Out`).textContent = formatValue(Number(input.value), range.unit);
  updateMetric();
});

nodes.play.addEventListener("click", () => {
  state.startedAt = performance.now();
});

window.addEventListener("resize", resizeCanvas);

applyFormula(nodes.input.value);
resizeCanvas();
requestAnimationFrame(animate);
