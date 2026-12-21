// Header: mark the section being read. Subpages have no in-page links, so this finds nothing there.
const links = [...document.querySelectorAll('.strip a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));

function follow() {
	let current = -1;
	sections.forEach((section, i) => {
		if (section.getBoundingClientRect().top < innerHeight * 0.4) current = i;
	});
	const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
	if (scrollY > 0 && atBottom) current = sections.length - 1;

	links.forEach((link, i) => {
		link.classList.toggle('past', i < current);
		if (i === current) link.setAttribute('aria-current', 'true');
		else link.removeAttribute('aria-current');
	});
}

if (links.length) {
	addEventListener('scroll', follow, { passive: true });
	addEventListener('resize', follow);
	follow();
}

// Hero map: one train per line on load; the key replays it. No motion when the visitor asked for less.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function runTrain(line) {
	if (reducedMotion.matches) return;
	document.querySelectorAll(`.train[data-l="${line}"]`).forEach(train => train.firstElementChild.beginElement());
}

// A replay ends the current run first, so visibility follows the animation's own events.
document.querySelectorAll('.train').forEach(train => {
	const motion = train.firstElementChild;
	motion.addEventListener('beginEvent', () => { train.style.opacity = 1; });
	motion.addEventListener('endEvent', () => { train.style.opacity = 0; });
});

document.querySelectorAll('.key button').forEach(button => {
	button.addEventListener('click', () => runTrain(button.dataset.l));
});
addEventListener('load', () => ['d', 'v', 'c'].forEach(runTrain));

// Years diagram: positions come from the dates, so "Present" and the last year move with the calendar.
// The inline styles in index.html are the fallback without JavaScript.
const years = document.querySelector('.years');

if (years) {
	const FIRST = 2022, LEFT = 4.6, RIGHT = 96.9; // first labelled year; axis ends in % of the width
	const now = new Date();
	const last = now.getFullYear() + 1;
	const position = year => LEFT + (year - FIRST) * (RIGHT - LEFT) / (last - FIRST);
	const toYear = date => {
		if (!date) return now.getFullYear() + now.getMonth() / 12;
		const [year, month] = date.split('-').map(Number);
		return year + (month - 1) / 12;
	};

	years.classList.toggle('dense', last - FIRST > 6); // phones then label every other year
	years.querySelectorAll('.yr').forEach(mark => mark.remove());
	for (let year = last; year >= FIRST; year--) {
		const mark = document.createElement('div');
		mark.className = 'yr';
		mark.style.left = `${position(year)}%`;
		mark.append(document.createElement('span'));
		mark.firstChild.textContent = year;
		years.prepend(mark);
	}
	years.querySelectorAll('.seg').forEach(segment => {
		const from = position(toYear(segment.dataset.from));
		segment.style.left = `${from}%`;
		segment.style.width = `${position(toYear(segment.dataset.to)) - from}%`;
	});
}

// Visit counter. Every page load counts as a visit. The footer line stays hidden if the API fails.
const API_URL = 'https://kmpi2trxuy4mbiqx3ggq2uyeym0ockch.lambda-url.eu-west-3.on.aws/';

async function showViews() {
	try {
		const response = await fetch(API_URL);
		if (!response.ok) throw new Error(`status ${response.status}`);
		const { visits } = await response.json();
		if (!Number.isFinite(visits)) throw new Error('no visit count in the response');
		const views = document.querySelector('.views');
		views.querySelector('strong').textContent = `Views: ${visits.toLocaleString('en-US')}`;
		views.hidden = false;
	} catch (error) {
		console.error('Could not read the visit count:', error);
	}
}

showViews();
