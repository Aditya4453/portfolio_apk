import { useEffect } from 'react';
import './V5Portfolio.css';
import { startV5Interactions } from './v5Interactions';
import ContactFormOverlay from './ContactFormOverlay';

const art = '/v5/assets/art/';
const resumeHref = '/AM_Resume_Sep.pdf';

function IconSprite() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      <symbol id="asterisk" viewBox="0 0 32 32"><path stroke="currentColor" strokeWidth="5.5" d="M16 0v32M0 16h32M4.7 4.7l22.6 22.6m0-22.6L4.7 27.3" /></symbol>
      <symbol id="arr" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13" /></symbol>
      <symbol id="down" viewBox="0 0 24 24"><path d="M12 3v18m-7-7 7 7 7-7" /></symbol>
      <symbol id="star" viewBox="0 0 40 40"><path fill="currentColor" d="M20 0Q21 18 40 20Q22 21 20 40Q19 22 0 20Q18 19 20 0" /></symbol>
      <symbol id="notes" viewBox="0 0 90 85">
        <g fill="currentColor" transform="rotate(12 35 40)"><ellipse cx="14" cy="61" rx="9" ry="6" transform="rotate(-33 14 61)" /><ellipse cx="41" cy="48" rx="9" ry="6" transform="rotate(-32 41 48)" /><path d="m18 60-2-37L47 9l2 39-4-1-2-27-22 10 1 29z" /></g>
        <path className="stroke" strokeWidth="3.1" d="m72 65-4-26q6 8 16 7" /><ellipse fill="currentColor" cx="66" cy="66" rx="7.5" ry="5.4" transform="rotate(-30 66 66)" />
      </symbol>
      <image id="adi" width="340" height="425" href={`${art}adi-walking.webp`} />
    </defs>
  </svg>;
}

function Brand() {
  return <a href="#home" className="brand" aria-label="AM — Aditya Modani, home">am<svg className="hot" aria-hidden="true"><use href="#asterisk" /></svg></a>;
}

function Wave() {
  return <span className="wave" aria-hidden="true"><b /><b /><b /><b /><b /></span>;
}

function Arrow({ down = false }) {
  return <svg className="i" aria-hidden="true"><use href={down ? '#down' : '#arr'} /></svg>;
}

const projectCards = [
  ['SpeakFlow', 'Record a practice talk and find the filler words you keep missing.'],
  ['TeachNest', 'Teach a skill to a peer and earn credit for what you share.'],
  ['Parivahan Path', 'Describe a vehicle or licence task in plain language and get a step-by-step plan.'],
];

const journeyStops = [
  ['0%', '0%', '2024 – 2028', 'Computer science', 'JK Lakshmipat University', 'I started my B.Tech in Jaipur and began turning ideas from class into small web apps.'],
  ['50%', '0%', '2024 – 2025', 'Club co-chair', 'Technology Club · JKLU', 'I helped run technical workshops where students could try new tools and build things together.'],
  ['100%', '0%', '2025', 'Open source', 'Winter of Code 5.0', 'As a selected contributor, I worked in shared repositories, opened pull requests and responded to feedback.'],
  ['0%', '100%', '2025 – 2026', 'Creative core', 'HackJKLU', 'I worked on visual identity, social media and event coordination for our university hackathon.'],
  ['50%', '100%', '2026', 'ML intern', 'Bowler Academy / Tackit Analytics', 'I annotated cricket footage and tested how well pose estimation could track a bowler’s movements.'],
  ['100%', '100%', '2026 – Present', 'Freelance developer', 'Independent · Remote', 'I work directly with clients to turn their ideas into working software, from the first brief to a usable product.'],
];

export default function V5Portfolio() {
  useEffect(() => startV5Interactions(), []);

  return <>
    <a className="skip" href="#work">Skip to selected work</a>
    <IconSprite />
    <main>
      <div id="home">
        <svg className="thread" id="shoestring" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" />
        <header className="wrap">
          <Brand />
          <nav aria-label="Main"><a href="#work">Work</a><a className="journey-nav" href="#journey">Journey</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
          <div className="utility row">
            <a href="#room" className="listen" aria-label="Listen in the music room"><Wave /><span>Listen</span></a>
            <button className="circle" id="theme" aria-label="Switch to dark mode"><svg className="i moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.9 14.2A9.4 9.4 0 0 1 9.8 3.1a9.2 9.2 0 1 0 11.1 11.1Z" /></svg><svg className="i sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.3 4.3 6 6m12 12 1.7 1.7M4.3 19.7 6 18m12-12 1.7-1.7" /></svg></button>
          </div>
        </header>
        <div className="center">
          <h1 className="sr">Aditya Modani</h1>
          <div className="hero-art" aria-hidden="true">
            <svg className="wide" viewBox="0 0 1440 510" xmlns="http://www.w3.org/2000/svg">
              <g className="pen" transform="translate(162 94) rotate(-8)"><text>Better every day.</text><path className="stroke hot" strokeWidth="2.6" d="M3 13Q96 4 165 15M28 18q42-5 79-3" /></g>
              <g transform="translate(1150 416) rotate(7)" className="pen"><text>One step at a time.</text><path className="stroke" strokeWidth="2.1" d="M-15 0C-78 36-131 38-125 14C-119-11-84 17-120 29Q-163 42-218 24m12-8-15 8 12 14" /></g>
              <use href="#notes" x="774" y="36" width="76" height="76" transform="rotate(9 812 75)" /><use href="#star" x="1262" y="94" width="36" height="36" className="hot" /><use href="#star" x="1301" y="83" width="17" height="17" />
              <g className="headline"><text x="72" y="351" textLength="558" lengthAdjust="spacingAndGlyphs">ADITYA</text><text x="762" y="351" textLength="608" lengthAdjust="spacingAndGlyphs">MODANI</text></g>
              <path pathLength="1" className="stroke hot" strokeWidth="4" d="M-4 391C99 385 136 449 248 408C336 374 289 328 261 362C231 401 318 441 437 382S600 324 590 212Q581 98 681 85" />
              <ellipse cx="708" cy="455" rx="152" ry="5" fill="currentColor" opacity=".09" /><path d="M543 450q28-4 68 1m-46 5 110-1m72-3q90-4 118 1m-90 6 47-1" strokeWidth="2.6" className="stroke" /><use href="#adi" x="548" y="29" />
            </svg>
            <svg className="phone" viewBox="0 0 390 433" xmlns="http://www.w3.org/2000/svg">
              <g className="pen" transform="translate(36 48) rotate(-8)"><text style={{ fontSize: 23 }}>Better every day.</text><path className="stroke hot" strokeWidth="2.2" d="M3 11Q72 2 140 12M20 15l60-4" /></g><use href="#star" x="337" y="23" width="24" height="24" className="hot" />
              <g className="headline" style={{ fontSize: 146, letterSpacing: -3 }}><text x="15" y="202" textLength="251" lengthAdjust="spacingAndGlyphs">ADITYA</text><text x="15" y="339" textLength="243" lengthAdjust="spacingAndGlyphs">MODANI</text></g><use href="#notes" x="305" y="105" width="50" height="50" />
              <path pathLength="1" className="stroke hot" strokeWidth="3" d="M-4 375C81 330 165 421 188 370C204 335 155 341 160 366C173 418 242 359 240 300Q235 228 282 211" /><g transform="translate(215 183) scale(.49)"><ellipse cx="170" cy="426" rx="143" ry="6" fill="currentColor" opacity=".1" /><path d="M15 423h112m80-1 117 1m-77 6h48" className="stroke" strokeWidth="3" /><use href="#adi" /></g>
            </svg>
          </div>
          <div className="intro"><p>Full-stack developer &amp; creative technologist</p><a className="action" href="#work">View my work <Arrow down /></a></div>
        </div>
        <div className="base wrap row between tiny"><span className="row"><svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.7" /></svg> Jaipur, India <time id="clock" aria-label="Local time in Jaipur" /></span><a className="row line-link" href="#contact"><span className="dot" />Available for work</a></div>
      </div>

      <section className="wrap block" id="work" aria-labelledby="work-title">
        <svg className="thread" id="work-cable" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" /><div className="section-top row between"><h2 id="work-title">Selected work<span className="hot">.</span></h2><a className="line-link" href="https://github.com/Aditya4453">More on GitHub <Arrow /></a></div>
        <div className="projects">{projectCards.map(([name, description], index) => <article key={name}><button className="project" aria-haspopup="dialog" data-project={index}><span className="print"><span className="art" style={{ '--pos': `${index * 50}%` }} /></span><span><span className="row between"><span className="project-title">{name}</span><span className="circle"><Arrow /></span></span><span className="desc">{description}</span></span></button></article>)}</div><div className="cord" aria-hidden="true" />
      </section>

      <section id="journey" aria-labelledby="journey-name"><div className="pin"><svg className="thread" id="journey-cable" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" /><div className="wrap"><div className="journey-top"><div><h2 id="journey-name">Along the way<span className="hot">.</span></h2></div><div className="row travel"><span id="range" className="tiny" role="status" /><button className="circle" id="backstop" aria-label="Previous career stop" aria-controls="route"><svg className="i" aria-hidden="true" style={{ transform: 'rotate(90deg)' }}><use href="#down" /></svg></button><button className="circle" id="nextstop" aria-label="Next career stop" aria-controls="route"><svg className="i" aria-hidden="true" style={{ transform: 'rotate(-90deg)' }}><use href="#down" /></svg></button></div></div>
        <p className="sr" id="guide">Six career stops. Scroll down, swipe, drag, or use the arrow keys to follow the route. Home and End jump to either end.</p>
        <div className="route" id="route" tabIndex="0" role="region" aria-label="Career timeline" aria-describedby="guide"><ol className="stops">{journeyStops.map(([x, y, date, title, organisation, copy]) => <li key={title}><div className="stop-inner"><div className="window" style={{ '--x': x, '--y': y }} /><div className="dates tiny">{date}</div><h3>{title}</h3><strong>{organisation}</strong><p>{copy}</p></div></li>)}</ol></div>
        <div className="route-bottom row between"><span className="row pace"><svg className="i" aria-hidden="true"><use href="#down" /></svg><span id="hint">Follow the line</span></span><a className="line-link" href={resumeHref}>Full résumé <Arrow /></a></div>
      </div></div></section>

      <section className="wrap block" id="about" aria-labelledby="about-heading"><svg className="thread" id="about-cable" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" /><figure className="frame"><div className="room" role="img" aria-label="Illustration of Adi editing video at a lamp-lit desk overlooking Jaipur at sunset" /><figcaption className="hand">Jaipur, after the walk.</figcaption></figure><div><h2 id="about-heading">Behind the<br />headphones<span className="hot">.</span></h2><p>I’m Aditya Modani, a computer science student at JK Lakshmipat University in Jaipur. You can call me Adi.</p><p>At Bowler Academy, I worked on tracking a cricketer’s movement with computer vision. Away from code, I edit videos, from everyday moments and personal vlogs to creative projects and client work.</p><p>Both make me pay attention to timing. Sometimes the best edit is taking a few frames out. I try to do the same with the interfaces I build.</p><div className="links"><a className="line-link" href={resumeHref}>Résumé (PDF) <Arrow /></a><a href="#contact" className="line-link">Get in touch <Arrow down /></a></div></div></section>

      <section className="wrap block" id="contact" aria-labelledby="contact-title"><svg className="thread" id="contact-cable" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" /><h2 id="contact-title" className="talk">Let’s talk<span className="hot">.</span></h2><p className="offer">I’m open to joining a startup team or helping with a project, from full-stack engineering, data and AI to motion design and video editing.</p><div className="email row"><a id="email" className="line-link" href="mailto:modaniaditya06@gmail.com">modaniaditya06@gmail.com</a><button id="copy" className="circle" aria-label="Copy email address"><svg className="i" aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1" /></svg><span id="copied" role="status" /></button></div><div className="links"><a className="line-link" href="https://www.linkedin.com/in/aditya-modani/">LinkedIn <Arrow /></a><a className="line-link" href="https://github.com/Aditya4453">GitHub <Arrow /></a><ContactFormOverlay /></div></section>

      <section id="room" aria-label="Listening room"><svg className="thread" id="room-cable" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" /><p className="hand aside">Headphones on.</p><h2>Rest your feet<span className="hot">.</span></h2><div className="room-layout">
        <aside className="margin leftprint" aria-label="A thought for the evening"><p className="smallwish hand"><svg viewBox="0 0 48 45" aria-hidden="true"><path className="stroke" strokeWidth="2" d="M22 5C9 9 6 30 21 36Q34 42 41 27C25 33 16 17 22 5Z" /><use href="#star" x="30" y="0" width="13" height="13" /><use href="#star" x="25" y="16" width="6" height="6" /></svg>You can leave<br />tomorrow for<br />tomorrow.</p><figure className="snapshot"><div className="room printsky" aria-hidden="true" /><blockquote>“It’s a leap of faith.”</blockquote><figcaption>Peter B. Parker</figcaption></figure></aside>
        <div id="studio" aria-label="Jaipur at night" role="group"><div className="bedroom" id="bedroom" role="group" aria-label="Interactive bedroom. Select the lamp, window, laptop or bookshelf."><div className="night interior" /><div className="night light" /><div className="quiet" /><div className="glow" /><div className="weather" aria-hidden="true"><canvas id="drops" width="1000" height="500" /></div><button className="spot" style={{ '--left': '22.5%', '--top': '49%' }} id="lamp" aria-label="Desk lamp" aria-pressed="true"><span aria-hidden="true">Dim lamp</span></button><button className="spot" style={{ '--left': '43%', '--top': '29%' }} id="rain" aria-label="Window rain and rain sounds" aria-pressed="false"><span aria-hidden="true">Add rain</span></button><button className="spot" style={{ '--left': '49%', '--top': '58%' }} id="laptop" aria-label="Laptop music" aria-pressed="false"><span aria-hidden="true">Play music</span></button><button className="spot" style={{ '--left': '87%', '--top': '20%' }} id="shelf" aria-label="Read the notebook on the bookshelf" aria-haspopup="dialog"><span aria-hidden="true">Read notes</span></button></div>
          <div className="room-tools"><button id="lamp-control" aria-pressed="true"><svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l4 11H3L7 3Zm5 11v7m-5 0h10m0-7v3" /></svg>Lamp</button><button id="rain-control" aria-pressed="false"><svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 14a4 4 0 0 1 .2-8 6.5 6.5 0 0 1 12.2 1A3.5 3.5 0 0 1 19 14M9 13l-2 5m7-5-3 8m7-6-2 5" /></svg>Rain</button><button id="shelf-control" aria-haspopup="dialog"><svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15" /></svg>Notes</button><button id="expand" aria-pressed="false"><svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" /></svg><span>Expand</span></button></div>
          <div className="player"><div className="sleeve" aria-hidden="true"><div className="vinyl" /><div className="room" /></div><div className="deck"><div className="row between"><h3 id="song" aria-live="polite">Jaipur at Dusk</h3><Wave /></div><p id="track">Lo-fi instrumental · 01 / 02</p><input aria-label="Seek through track" id="seek" min="0" max="64" defaultValue="0" step="0.1" type="range" /><div className="elapsed"><span id="elapsed">0:00</span><span id="length">1:04</span></div><div className="controls"><button id="prev" aria-label="Previous track"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h3v16H4zm16 0L8 12l12 8Z" /></svg></button><button id="play" aria-label="Play music"><svg viewBox="0 0 24 24" aria-hidden="true"><path className="play-mark" d="M6 3v18l15-9Z" /><path className="pause-mark" d="M5 4h5v16H5zm9 0h5v16h-5Z" /></svg></button><button id="next" aria-label="Next track"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4h-3v16h3zM4 4l12 8-12 8Z" /></svg></button></div><p role="status" id="audioError" /></div></div><p className="hand quiet-msg" id="quiet-msg">Stay for another song, if you like.</p></div>
        <aside className="margin rightprint" aria-label="Company for a quiet moment"><figure className="snapshot last"><div className="night printsky" aria-hidden="true" /><blockquote>“When you help someone, you help everyone.”</blockquote><figcaption>In memory of May Parker</figcaption></figure><p className="smallwish hand">I’ll sit here<br />with you.<svg viewBox="0 0 66 29" aria-hidden="true"><path className="stroke" strokeWidth="2.1" d="M2 20Q28 11 49 16M14 24q18-4 27-3M56 16C39 1 53 0 56 8 65-5 67 9 56 16Z" /></svg></p></aside>
      </div></section>
      <dialog id="notebook" aria-labelledby="note-title"><div className="row between"><span className="tiny">From the bookshelf</span><button id="shut" className="circle" aria-label="Close notebook" autoFocus><svg className="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5" /></svg></button></div><div aria-live="polite"><h2 id="note-title" /><p className="hand" id="note-copy" /></div><div className="book-nav row between"><span className="tiny" id="note-number" /><button id="page-next" className="line-link">Next page <svg className="i" style={{ transform: 'rotate(-90deg)' }} aria-hidden="true"><use href="#down" /></svg></button></div></dialog>
    </main>
    <footer><svg className="thread" id="last-cable" aria-hidden="true" /><div className="farewell"><img width="510" height="510" className="little-adi" alt="Adi sitting cross-legged and waving goodbye" src={`${art}adi-goodbye.webp`} /><p>Thanks for walking with me.</p></div><div className="wrap signoff"><div className="signed row"><Brand /><span>© 2026 Aditya Modani</span></div><div className="row shortcuts"><a className="line-link" href="#work">Work</a><a className="line-link" href="#journey">Journey</a><a className="line-link" href="#contact">Contact</a></div><a href="#home" className="line-link restart">Back to top <svg className="i" style={{ transform: 'rotate(180deg)' }} aria-hidden="true"><use href="#down" /></svg></a></div></footer>
    <dialog aria-labelledby="project-name" id="project-dialog"><div className="row between"><span id="category" className="tiny" /><button id="close" aria-label="Close project" className="circle" autoFocus><svg className="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19" /></svg></button></div><h2 id="project-name" /><p id="problem" /><p id="approach" /><p className="tech" id="tools" /><div className="links"><a id="demo" className="action">Open demo <Arrow /></a><a className="line-link" id="source">View code <Arrow /></a></div></dialog>
  </>;
}
