const workoutForm = document.getElementById("workout-form");
const dateWorkout = document.getElementById("date");
const exerciseWorkout = document.getElementById("exercise");
const weightWorkout = document.getElementById("weight");
const seriesWorkout = document.getElementById("series");
const repsWorkout = document.getElementById("reps");
const workoutList = document.getElementById("workout-list");

workoutForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = dateWorkout.value;
  const esercizio = exerciseWorkout.value;
  const peso = weightWorkout.value;
  const serie = seriesWorkout.value;
  const reps = repsWorkout.value;

  if (workoutList.querySelector(".empty-msg")) {
    workoutList.innerHTML = "";
  }

  const card = document.createElement("div");
  card.classList.add("workout-card");
  card.innerHTML = `
    <strong>${esercizio}</strong> — ${data}<br>
    <span>Peso: ${peso} kg | Serie: ${serie} | Ripetizioni: ${reps}</span>
    <button type="button" class="delete-btn">Elimina</button>
  `;

  const cancella = card.querySelector(".delete-btn");

  cancella.addEventListener("click", function () {
    card.remove();
  });

  workoutList.appendChild(card);
  workoutForm.reset();

  console.log({ data, esercizio, peso, serie, reps });
});