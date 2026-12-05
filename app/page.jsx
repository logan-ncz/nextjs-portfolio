import "../sass/_projects.scss";
import "../sass/_skills.scss";
import "../sass/_services.scss";

import Image from "next/image";

import ProjectCard from "../components/ProjectCard.js";
import {projects} from "../data/projects.js";
import {skills} from "../data/skills.js";
import {services} from "../data/services.js";

import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faLinkedin, faGithub} from "@fortawesome/free-brands-svg-icons";

export default function Home() {
	return (
		<main className="main">
			<section id="about" className="section hero container">
				<p className="eyebrow reveal">Développeur Front-End React.js</p>
				<h1 className="hero__title reveal reveal--1">
					Logan <span className="gradient-text">Nochez</span>
				</h1>
				<p className="hero__lead reveal reveal--2">
					Passionné de développement web, je suis en quête de découverte quotidienne et d'apprentissage.
				</p>
				<div className="hero__actions reveal reveal--3">
					<a className="btn btn--primary" href="#projects">
						Voir mes projets
					</a>
					<a className="btn btn--ghost" href="#contact">
						Me contacter
					</a>
				</div>
				<div className="socials reveal reveal--4">
					<a
						className="icon-pill"
						href="https://github.com/logan-ncz"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
					>
						<FontAwesomeIcon icon={faGithub} />
					</a>
					<a
						className="icon-pill"
						href="https://www.linkedin.com/in/logan-ncz/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="LinkedIn"
					>
						<FontAwesomeIcon icon={faLinkedin} />
					</a>
				</div>
			</section>

			<section id="skills" className="section container">
				<p className="eyebrow">Compétences</p>
				<h2 className="section__title">Mes technologies</h2>
				<p className="section__lead">Les langages et outils que je maîtrise.</p>
				<ul className="skills-list">
					{skills.map(({name, logo}) => (
						<li className="skills-list__item" key={logo}>
							<Image
								className="skills-list__logo"
								src={require("../assets/logoStack/" + logo + ".svg").default}
								alt=""
								width={48}
								height={48}
							/>
							<span>{name}</span>
						</li>
					))}
				</ul>
			</section>

			<section id="services" className="section container">
				<p className="eyebrow">Services</p>
				<h2 className="section__title">Mes services</h2>
				<p className="section__lead">Ce que je peux vous offrir.</p>

				<ul className="services-slider" tabIndex={0} aria-label="Mes services">
					{services.map(({name, description}) => (
						<li className="service-card" key={name}>
							<h3 className="service-card__title">{name}</h3>
							<p className="service-card__description">{description}</p>
						</li>
					))}
				</ul>
			</section>

			<section id="projects" className="section container">
				<p className="eyebrow">Portfolio</p>
				<h2 className="section__title">Mes projets</h2>
				<p className="section__lead">Une sélection de projets réalisés en React, Redux et JavaScript.</p>
				<div className="projects-list__content">
					{projects.map((project) => (
						<ProjectCard project={project} key={project.id} />
					))}
				</div>
			</section>

			<section id="contact" className="section container">
				<div className="contact-card">
					<p className="eyebrow">Contact</p>
					<h2 className="section__title">Un projet en tête ?</h2>
					<p className="section__lead">
						Vous avez un projet en tête ou souhaitez simplement échanger ? N'hésitez pas à me contacter.
					</p>
					<a
						className="btn btn--primary"
						href="https://t.me/logan_ncz"
						target="_blank"
						rel="noopener noreferrer"
					>
						Me contacter
					</a>
				</div>
			</section>
		</main>
	);
}
