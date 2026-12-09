import catalogue from "./catalogue.jpg";

const potentials = [
  ["Comforting", "Evoke sensory traces of someone or something lost.", "Traces of the Absent"],
  ["Humanizing", "Give inanimate objects qualities associated with living beings.", "Whispering Wall"],
  ["Preparing", "Make possible futures tangible through speculative forecasts.", "Hallucination Barometer"],
  ["Immersing", "Use invented measurements to reshape the experience of time, space, or the body.", "Immersive Clock"],
  ["Escaping", "Imagine alternatives to distressing surroundings.", "Neural Chameleon Lens"],
  ["Bonding", "Speculate about emotional connections across species.", "Interspecies Sensory Transfer"],
  ["Restoring", "Reimagine lost objects or histories and give them a place in the record.", "Parallel Timeline Radio"],
  ["Redefining", "Use unfamiliar or unstable rules to question familiar assumptions.", "Cellular Assets"],
  ["Inspiring", "Find new visual possibilities in rendering errors and physically impossible forms.", "Waiting Room"],
];

function TranscendentContact() {
  return (
    <div className="ProjectContent">
      <div className="Header">
        <div className="Date">
          <div className="ProjectDateTitle">2026</div>
        </div>
        <div className="Remarks">ID503 Design Project · NeurIPS 2026 Creative AI Track</div>
        <div className="Title">Transcendent Contact</div>
        <div className="Subtitle">Expanding Creative Agency Through AI Hallucination</div>
        <div className="Researchers">
          Hyeyeon Seo, Tae-Hyun Lee, Haeri Kim, Minhyeok Seo, and Tak Yeon Lee
        </div>
        <div className="links">
          <a href="https://transcendentcontact.vercel.app/" target="_blank" rel="noreferrer">View the Catalogue</a>
        </div>
      </div>

      <div className="MainContent">
        <div className="ImageBox">
          <div className="video-container">
            <iframe
              src="https://www.youtube-nocookie.com/embed/k8-NVI_kL6A"
              title="Transcendent Contact project video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        <div className="halfColumn">
          <h3>An Exhibition in Book Form</h3>
          <p>
            Transcendent Contact is a 182-page hardcover catalogue for a fictional exhibition. Its two halves, <em>SAW</em> and <em>WAS</em>, turn the distinction between what readers see and what they can verify into part of the reading experience.
          </p>
          <p>
            <em>SAW</em> presents 18 AI-generated artworks as museum exhibits, with artist biographies, captions, and installation photographs. At the midpoint, <em>WAS</em> reveals the exhibition’s fictional status and traces connections between human and AI hallucination. A production archive closes the book with chat logs, visual errors, and artwork categories.
          </p>
          <div className="ImageBox">
            <img src={catalogue} alt="The black hardcover Transcendent Contact catalogue displayed on a white plinth" />
          </div>
        </div>

        <div className="halfColumn">
          <h3>From Model Output to Curatorial Decision</h3>
          <p>
            The team treated unexpected model outputs as possibilities to evaluate, select, and interpret. For <em>The Dreaming Agent</em>, the team initially imagined a dreaming machine as a single camera and display. The model instead generated a cluster of ceiling-mounted cameras. The curators read that cluster as the body of a machine-organism, and that interpretation shaped the work and its caption.
          </p>
        </div>

        <div className="halfColumn">
          <h3>Nine Creative Potentials</h3>
          <p>
            The team identified nine ways hallucination shaped the work during generation and curation. Each potential describes a possibility observed in this project.
          </p>
          <ul>
            {potentials.map(([name, description, example]) => (
              <li key={name}><strong>{name}.</strong> {description} <em>{example}</em>.</li>
            ))}
          </ul>
        </div>

        <div className="halfColumn">
          <h3>Creative Agency Across Making and Reading</h3>
          <p>
            Generative models introduced possibilities beyond the team’s initial plans, and the curators decided which possibilities to pursue and how to contextualize them. The shift from <em>SAW</em> to <em>WAS</em> gives readers a role as well. On rereading, they can reconsider which details made the exhibition credible and how much authority they gave to the catalogue’s museum conventions.
          </p>
          <p>
            Four makers produced the catalogue and accompanying video over three months, moving between the roles of artist, curator, writer, editor, and director. The project documents how this workflow expanded the roles and materials the team could explore. Its effect on readers remains a question for future audience research.
          </p>
        </div>
      </div>
    </div>
  );
}

export default TranscendentContact;
