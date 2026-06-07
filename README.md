# Meeting Cost Calculator

A tiny static web tool that shows what a meeting actually costs — total dollars and cost per minute — with a verdict line that turns red when the meeting blows past $1,000.

## Setup

No setup, no dependencies, no build step. It's plain HTML, CSS, and JavaScript.

## Run

Either:

- **Double-click `index.html`** to open it in your browser, or
- Serve it locally (handy if you want a real URL):

  ```bash
  python3 -m http.server
  ```

  Then visit http://localhost:8000

## Notes

- Inputs: number of attendees, average hourly rate ($), meeting length (minutes).
- Outputs: total cost and cost per minute, recalculated as you type.
- The verdict turns red once total cost exceeds $1,000 (see `COST_THRESHOLD` in `script.js`).
- Blank or invalid inputs are treated as 0, so the display never shows `NaN`.
