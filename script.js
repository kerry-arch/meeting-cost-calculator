// Meeting Cost Calculator
// Reads three inputs, recalculates on every keystroke, and updates the outputs + verdict.

// The dollar amount above which a meeting is officially "too expensive."
const COST_THRESHOLD = 1000;

// Grab the elements once so we're not searching the page on every keystroke.
const attendeesInput = document.getElementById("attendees");
const rateInput = document.getElementById("rate");
const minutesInput = document.getElementById("minutes");
const prepPeopleInput = document.getElementById("prepPeople");
const prepMinutesInput = document.getElementById("prepMinutes");

const totalCostEl = document.getElementById("totalCost");
const costPerMinuteEl = document.getElementById("costPerMinute");
const verdictEl = document.getElementById("verdict");

// Formats a number as US dollars, e.g. 1250 -> "$1,250.00".
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// Reads an input safely. Blank or invalid values become 0 so we never show NaN.
function readNumber(input) {
  const value = parseFloat(input.value);
  return Number.isFinite(value) && value > 0 ? value : 0;
}

function recalculate() {
  const attendees = readNumber(attendeesInput);
  const hourlyRate = readNumber(rateInput);
  const minutes = readNumber(minutesInput);
  const prepPeople = readNumber(prepPeopleInput);
  const prepMinutes = readNumber(prepMinutesInput);

  // Cost of the meeting itself: people × hourly rate × the fraction of an hour it runs.
  const meetingCost = attendees * hourlyRate * (minutes / 60);

  // Cost of preparing for it: each prep person, valued at the same hourly rate,
  // spends the prep time entered.
  const prepCost = prepPeople * hourlyRate * (prepMinutes / 60);

  const totalCost = meetingCost + prepCost;

  // Guard against divide-by-zero when minutes is blank or 0.
  const costPerMinute = minutes > 0 ? totalCost / minutes : 0;

  totalCostEl.textContent = usd.format(totalCost);
  costPerMinuteEl.textContent = usd.format(costPerMinute);

  updateVerdict(totalCost);
}

function updateVerdict(totalCost) {
  if (totalCost === 0) {
    verdictEl.textContent = "Enter some numbers to see the cost.";
    verdictEl.classList.remove("over-budget");
    return;
  }

  if (totalCost > COST_THRESHOLD) {
    verdictEl.textContent = "Is this really worth it? That's a pricey meeting.";
    verdictEl.classList.add("over-budget");
  } else {
    verdictEl.textContent = "Reasonable — this meeting earns its keep.";
    verdictEl.classList.remove("over-budget");
  }
}

// Recalculate whenever any input changes.
[
  attendeesInput,
  rateInput,
  minutesInput,
  prepPeopleInput,
  prepMinutesInput,
].forEach((input) => {
  input.addEventListener("input", recalculate);
});

// Run once on load so the page shows real numbers from the default values.
recalculate();
