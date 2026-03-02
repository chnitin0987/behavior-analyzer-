let startTime;
let backspaceCount = 0;

const textArea = document.getElementById("textInput");

textArea.addEventListener("focus", () => {
  startTime = new Date().getTime();
});

textArea.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    backspaceCount++;
  }
});

function analyze() {
  const endTime = new Date().getTime();
  const text = textArea.value;

  if (text.length === 0) {
    alert("Please type something first.");
    return;
  }

  const totalTime = (endTime - startTime) / 1000;
  const words = text.trim().split(/\s+/).length;
  const wpm = Math.round((words / totalTime) * 60);

  let confidenceScore = 100;

  if (wpm < 20) confidenceScore -= 20;
  if (backspaceCount > 5) confidenceScore -= 20;
  if (totalTime > 60) confidenceScore -= 10;

  if (confidenceScore < 0) confidenceScore = 0;

  let behavior;

  if (confidenceScore > 75) {
    behavior = "High Confidence";
  } else if (confidenceScore > 50) {
    behavior = "Moderate Confidence";
  } else {
    behavior = "Low Confidence / Nervous Pattern";
  }

  document.getElementById("result").innerHTML = `
    <p><strong>Typing Speed:</strong> ${wpm} WPM</p>
    <p><strong>Backspace Used:</strong> ${backspaceCount} times</p>
    <p><strong>Time Taken:</strong> ${totalTime.toFixed(2)} seconds</p>
    <p><strong>Confidence Score:</strong> ${confidenceScore}%</p>
    <p><strong>Behavior Pattern:</strong> ${behavior}</p>
  `;
}