const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

const rowEl = document.querySelector(".row")

for (let i = 0; i < teamMembers.length; i++) {
  const user = teamMembers[i]
  const { name, role, email, img } = user
  console.log(name, role, email, img);
  // cycles single keys in the object arrays

  const cardCreation = `
  <div class="col col-md-6 col-lg-4 d-flex justify-content-center py-3">
    <div class="card" style="width: 18rem;">
      <img src="./assets/${img}" class="card-img-top" alt="user-pic">
      <div class="card-body">
        <h5 class="card-title">${name}</h5>
        <p class="card-text">
          My role is: ${role} <br>
          And my e-mail is: ${email}
        </p>
      </div>
    </div>
  </div>
  `
// add my card and make it so that it repeats in rowEl
  rowEl.innerHTML += cardCreation
}

