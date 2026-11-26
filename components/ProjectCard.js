"use client";

import "../sass/_projectCard.scss";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import NewLogoStack from "./NewLogoStack";

/**
 * Component used to render a card for a project
 *
 * @param {Project} Project
 * @returns
 */
export default function ProjectCard({ project }) {
	const { title, thumbnail, githubRepository, githubpages, stack } = project;

	return (
		<article className="project-card" id={title}>
			<div className="project-card__media">
				<Image
					className="project-card__img"
					src={require("../assets/projectThumbnails/" + thumbnail + ".jpg")}
					alt={`Aperçu du projet ${title}`}
					sizes="(max-width: 737px) 100vw, 380px"
				/>
			</div>
			<div className="project-card__body">
				<h3 className="project-card__title">{title}</h3>
				<ul className="project-card__stack" aria-label="Technologies">
					{stack.map((logo) => (
						<li key={title + logo} className="icon-pill icon-pill--sm" title={logo}>
							<NewLogoStack logo={logo} />
						</li>
					))}
				</ul>
				<div className="project-card__links">
					<a href={githubRepository} target="_blank" rel="noopener noreferrer">
						<FontAwesomeIcon icon={faGithub} /> Code
					</a>
					{githubpages && (
						<a href={githubpages} target="_blank" rel="noopener noreferrer">
							<FontAwesomeIcon icon={faArrowUpRightFromSquare} /> Démo
						</a>
					)}
				</div>
			</div>
		</article>
	);
}
