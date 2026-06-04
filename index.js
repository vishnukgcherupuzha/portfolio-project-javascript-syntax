const subjects = [
  "The dark pool",
  "A mysterious whale",
  "Your portfolio's beta",
  "The 200-day moving average",
  "Some guy on r/wallstreetbets",
];

const predictions = [
  "is about to print a green candle",
  "will rotate into small caps",
  "is quietly accumulating shares",
  "just triggered a golden cross",
  "is fading every retail buy order",
];

const conditions = [
  "right before market close.",
  "unless the algos disagree.",
  "but only on a full moon.",
  "according to absolutely no one credible.",
  "so don't quote me on that.",
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateMessage() {
  return `${pick(subjects)} ${pick(predictions)} ${pick(conditions)}`;
}

console.log(generateMessage());