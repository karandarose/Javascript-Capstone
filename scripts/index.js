let students = [];
fetch("https://javascript-capstone-backend.onrender.com/users")
  .then((res) => res.json())
  .then((data) => {
    const userNames = document.querySelector(".name-data");
    for (const item of data) {
      h3 = document.createElement("h3");
      h3.innerText = `${item.first_name} ${item.last_name}`;
      h3.classList.add("student-name");
      userNames.appendChild(h3);
      students.push(`${item.first_name} ${item.last_name}`);
    }
    console.log(students);
  });
const randomizeBtn = document.getElementById("randomizeBtn");

function randomizeName() {
  let PATTERN = "";
  let cycleCount = 0;
  const maxCycles = 20;
  const intervalTime = 100;
  // .filter
  const htmlStudents = [...document.getElementsByClassName("student-name")];

  const cycleInterval = setInterval(() => {
    const randomIndex = Math.floor(Math.random() * students.length);
    displayedName.textContent = students[randomIndex];
    cycleCount++;

    if (cycleCount >= maxCycles) {
      clearInterval(cycleInterval);

      const finalRandomIndex = Math.floor(Math.random() * students.length);
      PATTERN = students[finalRandomIndex];
      displayedName.textContent = PATTERN;
      console.log(PATTERN);
      const filtered = htmlStudents.filter((str) =>
        str.innerText.includes(PATTERN)
      );
      console.log(filtered);
      filtered[0].style.backgroundColor = "#e6f2f2";
      setTimeout(() => {
        filtered[0].style.backgroundColor = "inherit";
      }, 3000);
    }
  }, intervalTime);
}

// randomizeBtn.addEventListener("click", randomizeName());
