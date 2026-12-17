/**
 * Central content entry. The content lives in the sibling files in this folder:
 * profile.js, hero.js, about.js, projects.js, skills.js, leadership.js, certifications.js, experience.js, education.js, awards.js, volunteer.js, nav.js.
 * Edit those files; this aggregator only keeps the existing `siteData` import working.
 */
import { brand, contact, footer } from './profile';
import { navLinks } from './nav';
import { hero } from './hero';
import { about } from './about';
import { projects, linkOnlyProjects } from './projects';
import { skills, learning, alsoWorkedWith } from './skills';
import { experience } from './experience';
import { education } from './education';
import { awards } from './awards';
import { volunteer } from './volunteer';
import { leadership } from './leadership';
import { certifications } from './certifications';

export const siteData = { brand, navLinks, hero, about, projects, linkOnlyProjects, skills, learning, alsoWorkedWith, leadership, certifications, experience, education, awards, volunteer, footer, contact };
