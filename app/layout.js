import "../styles/global.css";
import "../sass/_base.scss";
import "../sass/_layout.scss";

import {Analytics} from "@vercel/analytics/next";
import {Inter} from "next/font/google";
import {config} from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faLinkedin, faGithub} from "@fortawesome/free-brands-svg-icons";

config.autoAddCss = false;

const inter = Inter({subsets: ["latin"], variable: "--font-inter", display: "swap"});

export const metadata = {
	title: "Logan Nochez — Développeur Front-End React.js",
	description: "Portfolio de Logan Nochez, développeur front-end React.js",
};

export default function RootLayout({children}) {
	return (
		<html lang="fr" className={inter.variable}>
			<body>
				<Analytics />
				<div id="root" className="background">
					<header className="header">
						<div className="container header__inner">
							<a href="#root" className="header__logo">
								Logan <span>Nochez</span>
							</a>
							<ul className="header__nav">
								<li>
									<a href="#about">À propos</a>
								</li>
								<li>
									<a href="#skills">Technologies</a>
								</li>
								<li>
									<a href="#services">Services</a>
								</li>
								<li>
									<a href="#projects">Projets</a>
								</li>
								<li>
									<a href="#contact">Contact</a>
								</li>
							</ul>
							<a
								className="btn btn--primary"
								href="https://t.me/logan_ncz"
								target="_blank"
								rel="noopener noreferrer"
							>
								Me contacter
							</a>
						</div>
					</header>
					{children}
					<footer className="footer">
						<div className="container footer__inner">
							<p>© {new Date().getFullYear()} Logan Nochez</p>
							<div className="socials">
								<a
									className="icon-pill icon-pill--sm"
									href="https://github.com/logan-ncz"
									target="_blank"
									rel="noopener noreferrer"
									aria-label="GitHub"
								>
									<FontAwesomeIcon icon={faGithub} />
								</a>
								<a
									className="icon-pill icon-pill--sm"
									href="https://www.linkedin.com/in/logan-ncz/"
									target="_blank"
									rel="noopener noreferrer"
									aria-label="LinkedIn"
								>
									<FontAwesomeIcon icon={faLinkedin} />
								</a>
							</div>
						</div>
					</footer>
				</div>
			</body>
		</html>
	);
}
