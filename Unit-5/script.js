fetch("student.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("education").textContent = data.education;
    data.skills.forEach(skill => {
      const item = document.createElement("li");
      item.textContent = skill;
      document.getElementById("skills").appendChild(item);
    });
  });
