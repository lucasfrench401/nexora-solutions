import express from "express";

const app = express();
app.set("view engine", "ejs");
const PORT = process.env.PORT || 3000;
app.use((req, res, next) => {
  console.log(
    `[NEXORA REQUEST LOGGER] ${req.method} ${req.path}`);
  next();
});
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// Helper function for personalized confirmation
function escapeHTML(value) {
  return String(value)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#39;");
}

function requestLogger(req, res, next) {
  const time = new Date().toLocaleTimeString();

  console.log(
    `[Nexora] ${time} | ${req.method} ${req.path}`
  );

  next();
}

app.use(requestLogger);

function managementAnnouncement(req, res, next) {
  res.locals.announcement =
    'Blaine: "Our schedule is moving as planned, if we had planned for things to move at all."';

    next();
}

app.use(managementAnnouncement);


const employees = [
    {
        name: "Blaine Sterling",
        title: "Chief Executive Officer",
        description:
            "Providing strategic vision at a level of abstraction that prevents unnecessary details.",
        image: "/images/blaine.jpg"
    },
    {
        name: "Eli Mercer",
        title: "Senior Full-Stack Solutions Architect",
        description:
            "Builds the things management has already announced.",
        image: "/images/eli.jpg"
    },
    {
        name: "Madison Vale",
        title: "VP of People, Culture & Human Optimization",
        description:
            "Helping employees reach their full algorithmically determined potential.",
        image: "/images/madison.jpg"
    },
    {
        name: "Brent Chadwick",
        title: "Director of Strategic Alignment & Synergy",
        description:
            "Aligning strategic outcomes with other strategically aligned outcomes.",
        image: "/images/brent.jpg"
    },
    {
        name: "Justin Time",
        title: "Director of Allocating Efficiency and Punctuality",
        description:
            "Responsible for making sure everything is allocated efficiently and on time.",
        image: "/images/brent.jpg"
    }
];

const services = [
  {
    id: 1,
    name: "AI Strategy",
    category: "Consulting"
  },
  {
    id: 2,
    name: "Digital Transformation",
    category: "Technology"
  },
  {
    id: 3,
    name: "Strategic Alignment",
    category: "Apparently a Service"
  },
  {
    id: 4,
    name: "New Ideas from the Core",
    category: "Brainstorming Machine"
  }
];

const team = [
  {
    id: 1,
    name: "Blaine Sterling",
    title: "Chief Executive Officer",
    department: "Executive",
    status: "Active"
  },
  {
    id: 2,
    name: "Eli Mercer",
    title: "Senior Full-Stack Solutions Architect",
    department: "development",
    status: "Active"
  },
  {
    id: 3,
    name: "Madison Vale",
    title: "Vice President of People, Culture & Human Optimization",
    department: "Human Optimization",
    status: "Active"
  },
  {
    id: 4,
    name: "Brent Chadwick",
    title: "Director of Strategic Alignment & Synergy",
    department: "Strategy",
    status: "Active"
  }
];



// Casey finished the home route before the staffing "realignment."
app.get("/", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">

    <h1>Welcome to Nexora Solutions</h1>

    <h2>Innovating Tomorrow. Today.</h2>

    <p>
      Nexora Solutions delivers forward-thinking technology
      solutions for organizations preparing for whatever
      management has decided the future looks like this week.
      </p>

      <h2>What we do</h2>

      <ul>
        <li>Digital transformation</li>
        <li>AI-powered innovation</li>
        <li>Strategic optimization</li>
        <li>Cross-functional synergy</li>
      </ul>
  `);
});

app.get("/api/team", (req, res) => {
  res.json(team);
});

app.get("/api/services", (req, res) => {
  res.json(services);
});

// About page route with EJS rendering
app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "About Nexora",
        companyMessage:
            "Empowering innovation through strategic synergy.",
        
        activePage: "about"
    });
});

// Services: Management Defined.
app.get("/services", (req, res) => {
  res.send("We deliver scalable, AI-powered solutions that transform tomorrow's challenges"
    + " into today's strategic opportunities.");
  });

// ask-blaine: User defined route for the "ask-blaine" page.
app.get("/ask-blaine", (req, res) => {
  res.send("Ask Blaine is our AI-powered assistant for asking questions about Nexora Solutions, our services, company goals, "
    + " or cut-throat policies for growth.");
});

// innovation route.
app.get("/innovation", (req, res) => {
  res.send(`
    <link rel="stylesheet" href="/css/styles.css">
    <h1>Innovation at Nexora</h1>
    <section>
      <h2>AI-Powered Innovation</h2>
      
      <p>
        Innovation at Nexora is achieved thru the use of personnel utilizing AI in ways so far unheard-of in the industry.
        Our team of experts is constantly thinking of new ways, without much forethought, to apply AI to solve the problems
        other companies have yet to realize they have.
      </p>
    </section>
  `);
});

// human optimization route.
app.get("/careers", (req, res) => {
  res.send("Join Nexora and become part of a future-focused culture where human potential and intelligent systems"
     + " grow together.");
});

//Brents synergy route.
app.get("/synergy", (req, res) => {
  res.send("Synergy happens when aligned stakeholders leverage cross-functional momentum toward shared strategic"
     + " outcomes.");
});

// fixed code. it Was missing closing parenthesis and semicolon.
app.get("/leadership", (req, res) => {
    res.send("Meet the leadership team at Nexora Solutions.");
});

// AI-Strategy route.
app.get("/ai-strategy", (req, res) => {
  res.send("Our AI strategy is to apply artificial intelligence to solve complex business challenges and create "
    + "innovative solutions.");
});

function teamPageTracker(req, res, next) {
  console.log(
    "[Brent} Leadership directory engagement detected."
  );

  next();
}

app.use("/team", teamPageTracker);

app.get("/team", (req, res) => {
  res.render("team", {
    pageTitle: "Meet the Nexora Leadership Team",
    departmentMessage:
      "Innovation is our strategy. Alignment is our passion.",
    
    managementName: "Madison Vale",
    managementMessage:
      "Utilizing Ai to promote workplace happiness without gathering input from the workforce is the key to human optimization.",

    employees,

    activePage: "team"


    });
});

//The application form page
app.get("/request", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport"
        content="width=device-width, initial-scale=1.0">
      <title>Contact Nexora</title>
      <link rel="stylesheet" href="/css/styles.css">
    </head>
    <body>
      <main>
        <section>
          <h1>Strategic Service Experience Optimization Request</h1>

          <p>
            Tell Nexora how we can help
            you achieve your strategic objectives.
          </p>

          <form action="/request" method="POST">
          <p>
            <label for="name">Your Name</label><br>
            <input type="text"
              id="name"
              name="name"
              required>
          </p>

          <p>
            <label for="category"
              Request Category
            </label><br>

            <select id="category"
                name="category"
                required>
              <option value="">
                Select a category
              </option>
              <option value="General Question">
                General Question
              </option>
              <option value="Service Request">
                Service Request
              </option>
              <option value="Strategic Alignment">
                Strategic Alignment
              </option>
              <option value="AI Involvement">
                AI Involvement
              </option>
            </select>
          </p>

          <p>
            <label for="message">
              Your Message
            </label><br>
            
            <textarea id="message"
                name="message"
                rows="5"
                required></textarea>
          </p>

          <button type="submit">
            Submit Request
          </button>
        </form>
      </section>
    </main>
  </body>
  </html>
  `);
});

//The Post Route for the application form
app.post("/request", (req, res) => {
  const name = req.body.name;
  const category = req.body.category;
  const message = req.body.message;

  if (
    typeof name !== "string" ||
    typeof category !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !category.trim() ||
    !message.trim()
  ) {
    return res.status(400).send(
      "Please complete all required fields."
    );
  }

  console.log("Name:", name);
  console.log("Category:", category);
  console.log("Message:", message);

  res.send( `
    <h1>Request Received</h1>

    <p>Thank you, ${escapeHTML(name)}!</p>

    <p>
      Your ${escapeHTML(category)}
      request has been received.
    </p>

    <p>
      A member of our strategic engagement team
      will review your request.
    </p>

    <a href="/request">Submit another request</a>
  `);
});

/*app.get("/test-error", (res, req, next) => {
  next(new Error("Nexora test incident"));
}); */

app.use((req, res) => {
  res.status(404).render("404", {
    pageTitle: "Page not Found"
  })
});

app.use((err, req, res, next) => {
  console.error("[Nexora Error]", err);

  if (res.headersSent) {
    return next(err);
  }
  res.status(500).render("500", {
    pageTitle: "Something Went Wrong"
  });
});



// Listen on the specified port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
