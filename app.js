
const apiUrl = "http://localhost:3000/programme";

const container = document.getElementById("programmesContainer");
const form = document.getElementById("programmeForm");

function loadProgrammes() {
  axios.get(apiUrl)
    .then(response => {
      container.innerHTML = "";
      response.data.forEach(prog => {
        const card = document.createElement("div");
        card.classList.add("programme-card");
        card.innerHTML = `
          <h3>${prog.title}</h3>
          <p>${prog.description}</p>
          <p><strong>Durée :</strong> ${prog.duration}</p>
          <div class="skills">
            ${prog.skills.map(skill => <span class="skill-tag">${skill}</span>).join("")}
          </div>
        `;
        container.appendChild(card);
      });
    })
    .catch(error => console.error(error));
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const newProg = {
    title: document.getElementById("title").value.trim(),
    description: document.getElementById("description").value.trim(),
    duration: document.getElementById("duration").value.trim(),
    skills: document.getElementById("skills").value.split(",").map(s => s.trim())
  };
  axios.post(apiUrl, newProg)
    .then(() => {
      form.reset();
      loadProgrammes();
    })
    .catch(error => console.error(error));
});

loadProgrammes();