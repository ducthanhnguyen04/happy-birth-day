  const text = "HAPPY BIRTHDAY";
  const colors = [
    "#ff6f61", "#f7dc6f", "#58d68d",
    "#5dade2", "#af7ac5", "#f1948a"
  ];

  const container = document.getElementById("balloons");

  text.split("").forEach((char, index) => {
    if (char === " ") return;

    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.textContent = char;
    balloon.style.background = colors[index % colors.length];

    balloon.style.animationDelay = `${Math.random() * 2}s`;
    balloon.style.animationDuration = `${3 + Math.random() * 2}s`;

    container.appendChild(balloon);
  });