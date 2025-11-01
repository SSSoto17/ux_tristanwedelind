const navBar = document.querySelectorAll("body > nav > ul li");
const homePage = document.querySelector("#home");

window.addEventListener("load", displayCredits);

let loadedTourDates = false;
let loadedBooks = false;
let loadedContacts = false;

// NAVIGATION
navBar.forEach((link) => {
  link.addEventListener("mousedown", async (e) => {
    const currentlyActive = document.querySelector(".active");
    currentlyActive.classList.remove("active");

    const sectionName = e.target.innerText.replace(" ", "").toLowerCase();
    const section = document.getElementById(sectionName);

    section.classList.add("active");

    if (section.id == "ontour" && !loadedTourDates) {
      await displayTourDates();
    }

    if (section.id == "books" && !loadedBooks) {
      await displayBooks();
    }

    if (section.id == "contact" && !loadedContacts) {
      await displayContact();
    }
  });
});

async function displayTourDates() {
  const eventList = document.querySelector("#tourEvents");
  const eventData = await fetch("../assets/data/tourdates.json").then((res) =>
    res.json()
  );

  eventData.map(({ date, title, role, city, location }) => {
    const tourCard = `
        <li>
            <article class="flow-space">
              <header>
                <img src="./assets/img/microphone.png" alt="Microphone icon" />
                <h2>${date}</h2>
              </header>
                <h3>${title}</h3>
                ${role ? `<p class="role">${role}</p>` : ""}
                <p class="location">${city} (${location})</p>
            </article>
        </li>
    `;

    eventList.insertAdjacentHTML("beforeend", tourCard);
    loadedTourDates = true;
  });
}

async function displayBooks() {
  const bookList = document.querySelector("#bookList");
  const booksData = await fetch("../assets/data/books.json").then((res) =>
    res.json()
  );

  booksData.map(({ title, subtitle, src, published, blurb }) => {
    const bookCard = `
            <li>
            <img src="./assets/img/${src}" alt=${title} />
            <article class="flow-space">
            <header>
            <h2>${title}</h2>
            <h3>${subtitle} <span>(${published})</span></h3>
            </header>
              <p>${blurb}</p>
            </article>
            </li>
    `;

    bookList.insertAdjacentHTML("beforeend", bookCard);
    loadedBooks = true;
  });
}

async function displayContact() {
  const contactSection = document.querySelector("#contact");
  const contactData = await fetch("../assets/data/contact.json").then((res) =>
    res.json()
  );

  contactData.map(({ title, name, role, email, phone, src }) => {
    const contactCard = `
        <article>
            <img src=${`./assets/img/${src}`} alt=${name} />
            <header>
              <h2>${title}</h2>
            </header>
            <p>${name} (${role})</p>
            <a href=${`mailto:${email}`}>${email}</a>
            <p>Phone: <a href=${`tel:${phone.replace(
              " ",
              ""
            )}`}>${phone}</a></p>
        </article>
      `;

    contactSection.insertAdjacentHTML("afterbegin", contactCard);
    loadedContacts = true;
  });
}

async function displayCredits() {
  const creditList = document.querySelector("#credits");
  const creditData = await fetch("../assets/data/credit.json").then((res) =>
    res.json()
  );

  creditData.map(({ content, label, url }) => {
    const creditItem = `
    <li>
      <p class="highlight">${content}</p>
      <a href=${url}>${label}</a>
    </li>
    `;

    creditList.insertAdjacentHTML("beforeend", creditItem);
  });
}
