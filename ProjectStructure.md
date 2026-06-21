JustiCore/

│
├── index.html          ← Home page
├── tasks.html          ← Tasks page
├── about.html          ← About page
├── contact.html        ← Contact page
├── analytics.html      ← Analytics dashboard
│
├── css/
│   └── style.css       ← All custom styles
│
├── js/
│   ├── main.js         ← Shared JS (dark mode)
│   ├── tasks.js        ← Task management 
│   ├── contact.js      ← Contact form validation
│   └── analytics.js    ← Chart.js charts
│
└── assets/
└── images/         ← Logo, team photos, background images

A web-based task management application built for a fictional law firm.
Users can assign legal tasks to attorneys, track deadlines, manage priorities,
and visualise workload data through an analytics dashboard.


What was implements in the project?

Bootstrap beacuse it is a CSS framework that gives ready made components like navbar, cards, buttons and a grid system and it makes the site responsive automatically without writing a lot of CSS from scratch.

Grid system because it devides every row into 12 columns so when it is written col-lg-6 that means that it takes up half the screen on large screens and in mobile automatically stacks everything.

Also used (Hamburger menu) Bootsrap's navbar toggler button and pointed it at the nav links with dat-bs-target. When the screen is small bootsrap hides the links and shows the button without writing any javascript for it.

Carousel component was used for the users testimonies. Gave it also a wrapper div with the id and each testimonial is a slide inside it and the first one has class active so Boostrap knows where to start. Also implemented arrows that use data-bs-slide to forward and backwards and data-bs-ride makes it rotate automatically.

Also Api thats shows quotes and modified it to use certain quotes based on if they have a specific word in side it such as law justice etc.

Also used alot of Jquery to make things shorter and easier to write instead of writing long lines to select elements and add events I just used  $() and .on() which made it bit easier for me.

Also used defer which means the scripts downloads in the background while the HTML loads and runs after the page is fully ready.(Which was also reccomended by my professor)

Dark Mode

When the user clicks on the toggle button, main.js adds the dark-mode class to the body and saves the choise into the localstorage. Every page loads main.js so every page checks the LocalStorage when it loads and applies dark mode automatically. That is the reason why switching pages never resets it.

How does task work

The user fills the form and clicks Add Task. jQuery listens for the submit event and e.preventDefault() stops the page from reloading. Then validateForm() checks every field and if everything passes a task object is created with Date.now() as a unique ID, pushed into the array, saved to localStorage with saveTasks() and the table rebuilds with renderTasks().

The delete, edit and complete buttons are created dynamically by JavaScript so they do not exist when the page first loads. If I try to attach a click listener directly to them jQuery cannot find them because they are not there yet.

So instead I attach one listener to the parent table which always exists. When a button inside it gets clicked the parent catches it. That is called event delegation.

How does the quotes API work

I used jQuery's $.ajax() to make a GET request to the DummyJSON API. When the response comes back the success callback updates the quote text on the page using jQuery's .text() and fades it in with .fadeIn(). If the request fails the error callback shows a quote from my own local array instead so the page never looks broken.

How do the charts get their data

analytics.js reads the tasks from localStorage using the same key as tasks.js. Then I use JavaScript's .filter() to count completed, pending, high medium and low priority tasks and how many tasks each lawyer has. These numbers get passed to Chart.js which draws them onto canvas elements in the HTML.

How does the carousel work

I used Bootstrap's carousel component. I gave it a wrapper div with an id, each testimonial is a slide inside it and the first one has class active so Bootstrap knows where to start. The arrows use data-bs-slide to go forward or back and data-bs-ride makes it rotate automatically without me writing any extra JavaScript for it.
