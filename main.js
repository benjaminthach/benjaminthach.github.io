
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Benjamin Thach's engineering portfolio.">
<title>Benjamin Thach | Engineering Portfolio</title>

<style>

:root {
    --navy: #173447;
    --blue: #206d8d;
    --muted: #637381;
    --light: #f1f5f7;
    --white: #ffffff;
    --border: #dfe6eb;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
    scroll-padding-top: 100px;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background: var(--white);
    color: var(--navy);
    line-height: 1.7;
}

a {
    color: inherit;
    text-decoration: none;
}

.container {
    width: min(1120px, 88%);
    margin: auto;
}

/* NAVIGATION */

header {
    position: sticky;
    top: 0;
    background: rgba(255,255,255,0.96);
    border-bottom: 1px solid var(--border);
    z-index: 100;
}

nav {
    min-height: 76px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    flex-wrap: wrap;
    padding: 16px 0;
}

.logo {
    font-size: 19px;
    font-weight: 800;
    letter-spacing: -0.5px;
}

.logo span {
    color: var(--blue);
}

.nav-links {
    display: flex;
    gap: 28px;
    flex-wrap: wrap;
    font-size: 14px;
}

.nav-links a {
    transition: color 0.2s;
}

.nav-links a:hover {
    color: var(--blue);
}

/* HOMEPAGE */

.hero {
    min-height: 620px;
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    align-items: center;
    gap: 60px;
    padding: 80px 0;
}

.eyebrow {
    color: var(--blue);
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 18px;
}

h1 {
    font-size: clamp(52px, 7vw, 90px);
    line-height: 1.05;
    letter-spacing: -4px;
    margin-bottom: 20px;
}

.hero h2 {
    font-size: 25px;
    color: var(--blue);
    margin-bottom: 24px;
    font-weight: 500;
}

.hero p {
    color: var(--muted);
    font-size: 18px;
    max-width: 540px;
    margin-bottom: 16px;
}

.buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 30px;
}

.button {
    display: inline-block;
    padding: 13px 23px;
    background: var(--navy);
    color: white;
    border: 1px solid var(--navy);
    border-radius: 5px;
    font-size: 14px;
    transition: all 0.25s;
}

.button:hover {
    background: var(--blue);
    transform: translateY(-3px);
}

.button-outline {
    background: transparent;
    color: var(--navy);
    border-color: var(--border);
}

.button-outline:hover {
    color: white;
}

.portrait {
    aspect-ratio: 4 / 5;
    position: relative;
    background: var(--light);
    border-radius: 12px;
    overflow: hidden;
    display: grid;
    place-items: center;
}

.portrait-placeholder {
    font-size: 100px;
    color: #b5cbd5;
    font-weight: 800;
}

.portrait img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
}

/* FEATURED PROJECTS */

.projects {
    padding: 80px 0 100px;
    border-top: 1px solid var(--border);
}

.section-title {
    font-size: clamp(32px, 5vw, 48px);
    letter-spacing: -2px;
    line-height: 1.2;
    margin-bottom: 18px;
}

.section-description {
    color: var(--muted);
    margin-bottom: 40px;
}

.project-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 28px;
}

.project-card {
    border: 1px solid var(--border);
    border-radius: 10px;
    overflow: hidden;
    transition: transform 0.3s, box-shadow 0.3s;
}

.project-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 15px 35px rgba(23,52,71,0.09);
}

.project-image {
    aspect-ratio: 16 / 9;
    background: #e6eef3;
    position: relative;
    display: grid;
    place-items: center;
    overflow: hidden;
}

.project-image svg {
    width: 70%;
    height: 70%;
    color: var(--blue);
}

.project-image img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s;
}

.project-card:hover img {
    transform: scale(1.04);
}

.project-content {
    padding: 28px;
}

.category {
    color: var(--blue);
    font-size: 11px;
    font-weight: bold;
    letter-spacing: 1.5px;
    text-transform: uppercase;
}

.project-content h3 {
    font-size: 24px;
    line-height: 1.3;
    margin: 10px 0;
}

.project-content p {
    color: var(--muted);
    font-size: 15px;
    margin-bottom: 18px;
}

.project-link, summary {
    color: var(--blue);
    font-weight: bold;
    font-size: 14px;
    cursor: pointer;
}

details p {
    margin-top: 15px;
}

/* ABOUT ME */

.about {
    background: var(--navy);
    color: white;
    padding: 100px 0;
}

.about .eyebrow {
    color: #a9d5e7;
}

.about-grid {
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    gap: 70px;
}

.about p {
    color: #d5e1e8;
    margin: 20px 0;
}

.profile-details {
    border-left: 1px solid #557181;
    padding-left: 35px;
}

.profile-details h3 {
    margin: 20px 0 8px;
}

.profile-details p {
    margin: 0 0 20px;
}

.skills {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

.skill {
    font-size: 13px;
    padding: 6px 14px;
    border: 1px solid #557181;
    border-radius: 5px;
}

/* REFLECTION */

.reflection {
    padding: 100px 0;
    background: var(--light);
}

.reflection p {
    max-width: 780px;
    color: var(--muted);
    margin-top: 20px;
}

footer {
    padding: 35px 0;
    font-size: 13px;
    color: var(--muted);
    border-top: 1px solid var(--border);
}

.footer-inner {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 15px;
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 760px) {

    nav {
        justify-content: center;
    }

    .nav-links {
        justify-content: center;
        gap: 18px;
        font-size: 13px;
    }

    .hero {
        grid-template-columns: 1fr;
        gap: 35px;
        padding: 55px 0;
    }

    h1 {
        letter-spacing: -2px;
    }

    .portrait {
        max-width: 400px;
        width: 100%;
        margin: auto;
    }

    .project-grid,
    .about-grid {
        grid-template-columns: 1fr;
        gap: 30px;
    }

    .profile-details {
        padding-left: 0;
        border-left: none;
        border-top: 1px solid #557181;
        padding-top: 20px;
    }

    .projects,
    .about,
    .reflection {
        padding: 65px 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }

    * {
        transition: none !important;
    }
}

</style>
</head>

<body>

<!-- NAVIGATION -->

<header>
    <nav class="container">
        <a class="logo" href="#home">
            Benjamin Thach<span>.</span>
        </a>

        <div class="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#reflection">Reflection</a>
        </div>
    </nav>
</header>

<!-- HOMEPAGE -->

<main>

<section class="hero container" id="home">

    <div>
        <div class="eyebrow">
            Engineering Student · UBC Okanagan
        </div>

        <h1>Hi, I'm Ben.</h1>

        <h2>Aspiring Civil Engineer.</h2>

        <p>
            Driven by a curiosity about how structures
            are designed, built, and made to withstand
            the test of time.
        </p>

        <p>
            Currently interested in bridge engineering,
            structural design, and sustainable infrastructure.
        </p>

        <p>Welcome to my engineering portfolio.</p>

        <div class="buttons">
            <a class="button" href="#projects">
                Explore my work ↗
            </a>

            <a class="button button-outline" href="#about">
                About me
            </a>
        </div>
    </div>

    <div class="portrait">
        <div class="portrait-placeholder">BT</div>

        <img src="headshot.jpg"
             alt="Benjamin Thach"
             onerror="this.hidden=true">
    </div>

</section>

<!-- FEATURED PROJECTS -->

<section class="projects container" id="projects">

    <div class="eyebrow">Selected Work / 2026</div>

    <h2 class="section-title">Featured Projects</h2>

    <p class="section-description">
        Exploring engineering through research,
        design, and hands-on projects.
    </p>

    <div class="project-grid">

        <!-- MODULAR BUS -->

        <article class="project-card">

            <div class="project-image">
                <svg viewBox="0 0 300 150" fill="none"
                     stroke="currentColor" stroke-width="3"
                     aria-hidden="true">
                    <rect x="15" y="35" width="155" height="65" rx="8"/>
                    <rect x="186" y="35" width="98" height="65" rx="8"/>
                    <path d="M170 75H186 M28 47H157 M198 47H272"/>
                    <path d="M60 47V78 M100 47V78 M140 47V78 M233 47V78"/>
                    <circle cx="49" cy="101" r="13" fill="#e6eef3"/>
                    <circle cx="139" cy="101" r="13" fill="#e6eef3"/>
                    <circle cx="255" cy="101" r="13" fill="#e6eef3"/>
                </svg>

                <img src="bus.jpg"
                     alt="Modular electric bus project"
                     onerror="this.hidden=true">
            </div>

            <div class="project-content">
                <div class="category">APSC 169 · Engineering Design</div>

                <h3>Modular Electric Bus System</h3>

                <p>
                    Rethinking public transportation by adapting
                    passenger capacity to demand through a
                    proposed detachable carriage system.
                </p>

                <a class="project-link"
                   href="https://sites.google.com/view/benjamin-thach/project-page">
                    View full project ↗
                </a>
            </div>

        </article>

        <!-- EMERGENCY BRAKING -->

        <article class="project-card">

            <div class="project-image">
                <svg viewBox="0 0 300 150" fill="none"
                     stroke="currentColor" stroke-width="3"
                     aria-hidden="true">
                    <path d="M40 96V78L75 70L98 39H177L208 70L236 78V96Z"/>
                    <circle cx="78" cy="98" r="15" fill="#e6eef3"/>
                    <circle cx="196" cy="98" r="15" fill="#e6eef3"/>
                    <path d="M100 48L85 70H193L171 48Z"/>
                    <path d="M247 57Q274 75 247 93 M258 43Q297 75 258 107"/>
                </svg>

                <img src="braking.jpg"
                     alt="Autonomous emergency braking research"
                     onerror="this.hidden=true">
            </div>

            <div class="project-content">
                <div class="category">APSC 176 · Engineering Research</div>

                <h3>Autonomous Emergency Braking</h3>

                <p>
                    Exploring the limitations of autonomous
                    emergency braking systems in Canadian
                    winter driving conditions.
                </p>

                <details>
                    <summary>About this project</summary>
                    <p>
                        Research into environmental conditions,
                        vehicle sensing, and braking performance
                        in winter weather.
                    </p>
                </details>
            </div>

        </article>

        <!-- FIREFIGHTING -->

        <article class="project-card">

            <div class="project-image">
                <svg viewBox="0 0 300 150" fill="none"
                     stroke="currentColor" stroke-width="3"
                     aria-hidden="true">
                    <rect x="119" y="60" width="62" height="30" rx="9"/>
                    <path d="M120 67L65 39 M180 67L235 39 M120 83L65 111 M180 83L235 111"/>
                    <ellipse cx="65" cy="39" rx="34" ry="8"/>
                    <ellipse cx="235" cy="39" rx="34" ry="8"/>
                    <ellipse cx="65" cy="111" rx="34" ry="8"/>
                    <ellipse cx="235" cy="111" rx="34" ry="8"/>
                    <path d="M140 90V105H160V90"/>
                </svg>

                <img src="firefighting.jpg"
                     alt="Autonomous firefighting concept"
                     onerror="this.hidden=true">
            </div>

            <div class="project-content">
                <div class="category">Concept Design</div>

                <h3>Autonomous Firefighting</h3>

                <p>
                    Exploring a future wildfire response system
                    using autonomous drones and intelligent
                    detection technologies.
                </p>

                <details>
                    <summary>About this project</summary>
                    <p>
                        A speculative engineering concept exploring
                        automated wildfire response in the Okanagan.
                    </p>
                </details>
            </div>

        </article>

        <!-- BRIDGE -->

        <article class="project-card">

            <div class="project-image">
                <svg viewBox="0 0 300 150" fill="none"
                     stroke="currentColor" stroke-width="2.5"
                     aria-hidden="true">
                    <path d="M10 112H290 M95 112V15 M205 112V15"/>
                    <path d="M88 112V15 M212 112V15"/>
                    <path d="M95 20L15 112 M95 40L35 112
                             M95 60L55 112 M95 80L75 112
                             M95 20L150 112 M95 45L135 112
                             M95 70L115 112
                             M205 20L285 112 M205 40L265 112
                             M205 60L245 112 M205 80L225 112
                             M205 20L150 112 M205 45L165 112
                             M205 70L185 112"/>
                    <path d="M10 118H290"/>
                </svg>

                <img src="bridge.jpg"
                     alt="Grade 12 cable-stayed bridge model"
                     onerror="this.hidden=true">
            </div>

            <div class="project-content">
                <div class="category">Grade 12 Capstone · Structural Design</div>

                <h3>Cable-Stayed Bridge</h3>

                <p>
                    Designing and constructing a physical bridge
                    model to explore tension, compression,
                    and structural load distribution.
                </p>

                <details>
                    <summary>About this project</summary>
                    <p>
                        My bridge model successfully supported
                        three ten-pound weights. This project
                        helped strengthen my interest in
                        structural and civil engineering.
                    </p>
                </details>
            </div>

        </article>

    </div>
</section>

<!-- ABOUT ME -->

<section class="about" id="about">

    <div class="container about-grid">

        <div>
            <div class="eyebrow">Get to know me</div>

            <h2 class="section-title">A Little About Me.</h2>

            <p>
                Growing up in Surrey, BC, my family frequently
                drove across the Port Mann Bridge to get to
                other cities in the Lower Mainland. I remember
                sitting in my little car seat, staring out the
                window at the massive steel cables, wondering
                how they somehow held me and all the other
                cars above the Fraser River.
            </p>

            <p>
                Years later, I decided to build a bridge of my
                own for my Grade 12 capstone project. Seeing
                my calculations come to life strengthened my
                interest in civil engineering.
            </p>

            <p>
                Outside of engineering, you'll probably find
                me hiking, at the gym, or playing badminton
                and volleyball.
            </p>
        </div>

        <div class="profile-details">

            <h3>Education</h3>

            <p>
                University of British Columbia<br>
                Okanagan Campus<br>
                Bachelor of Applied Science<br>
                2026 – Present
            </p>

            <h3>Engineering Interests</h3>

            <p>
                Civil Engineering<br>
                Structural Design<br>
                Bridge Engineering<br>
                Sustainable Infrastructure
            </p>

            <h3>Technical Skills</h3>

            <div class="skills">
                <span class="skill">GeoGebra</span>
                <span class="skill">SolidWorks</span>
                <span class="skill">CAD</span>
                <span class="skill">Excel</span>
                <span class="skill">Mathematical Modelling</span>
            </div>

        </div>

    </div>

</section>

<!-- REFLECTION -->

<section class="reflection" id="reflection">

    <div class="container">

        <div class="eyebrow">Learning & Development</div>

        <h2 class="section-title">Project Reflection.</h2>

        <p>
            Engineering is about more than coming up with
            a design and figuring out how to make it work.
            Through my first-year design project, I've had
            the opportunity to learn from different perspectives,
            work collaboratively, and develop my understanding
            of the engineering design process.
        </p>

        <p>
            I'm looking forward to building on these experiences
            throughout my time at UBC Okanagan.
        </p>

        <!-- Add your reflection video here later -->

    </div>

</section>

</main>

<!-- FOOTER -->

<footer>
    <div class="container footer-inner">
        <span>© 2026 Benjamin Thach</span>
        <span>Engineering Portfolio · UBC Okanagan</span>
        <a href="#home">Back to top ↑</a>
    </div>
</footer>

</body>
</html>
