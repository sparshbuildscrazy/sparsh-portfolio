// Small helper: make an element with some text and a class
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

// Skills
skills.forEach(skill => {
  const card = el("li", "", "card glass");
  card.append(el("h3", skill.name), el("span", skill.level, "tag " + skill.level.toLowerCase()));
  document.getElementById("skill-list").append(card);
});

// Projects
projects.forEach(project => {
  const card = el("article", "", "card glass");
  const tech = el("ul", "", "chips");
  project.tech.forEach(name => tech.append(el("li", name)));

  let button;
  if (project.url) {
    button = el("a", "View Project", "btn");
    button.href = project.url;
  } else {
    button = el("button", "View Project (coming soon)", "btn");
    button.disabled = true;
  }
  card.append(el("span", project.status, "tag"), el("h3", project.title), el("p", project.text), tech, button);
  document.getElementById("project-list").append(card);
});

// Contact links (in the contact section and the footer)
const labels = { email: "Email", linkedin: "LinkedIn", github: "GitHub" };
document.querySelectorAll(".socials").forEach(list => {
  Object.keys(labels).forEach(key => {
    const item = el("li");
    if (contact[key]) {
      const link = el("a", labels[key]);
      link.href = key === "email" ? "mailto:" + contact[key] : contact[key];
      item.append(link);
    } else {
      item.append(el("span", labels[key] + ": coming soon", "soon"));
    }
    list.append(item);
  });
});

// Mobile menu
const menu = document.querySelector(".menu");
const links = document.getElementById("links");
function setMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => setMenu(!links.classList.contains("open")));
links.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && links.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});

// Slide sections in as they scroll into view
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(section => observer.observe(section));
}

document.getElementById("year").textContent = new Date().getFullYear();
