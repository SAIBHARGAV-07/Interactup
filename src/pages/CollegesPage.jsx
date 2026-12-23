import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Handshake,
  Lightbulb,
  UsersRound,
} from 'lucide-react'
import ButtonLink from '../components/common/ButtonLink.jsx'
import Reveal from '../components/common/Reveal.jsx'
import usePageMetadata from '../hooks/usePageMetadata.js'
import './EngagementPages.css'

const collegeBenefits = [
  {
    icon: Compass,
    title: 'Student discovery',
    description: 'Help students explore experiences and themes beyond the classroom.',
  },
  {
    icon: UsersRound,
    title: 'Meaningful engagement',
    description: 'Create room for students to connect around shared interests and questions.',
  },
  {
    icon: Lightbulb,
    title: 'New perspectives',
    description: 'Explore innovation and problem-solving through collaborative formats.',
  },
]

const collegeThemes = [
  ['Competitions', 'Challenge-based formats that invite students to apply their thinking.'],
  ['Leadership', 'Experiences that encourage initiative, responsibility, and confidence.'],
  ['Innovation', 'Space to experiment with questions, perspectives, and ideas.'],
  ['Collaboration', 'Opportunities for students to learn with and from one another.'],
]

function CollegesPage() {
  usePageMetadata(
    'For Colleges | InteractUp',
    'Explore institutional collaboration around student engagement, leadership, innovation, and shared learning with InteractUp.',
  )

  return (
    <div className="engagement-page colleges-page">
      <section aria-labelledby="colleges-title" className="eng-hero colleges-hero">
        <div className="container colleges-hero-grid">
          <Reveal className="eng-hero-copy">
            <p className="eng-eyebrow"><span /> FOR COLLEGES & INSTITUTIONS</p>
            <h1 id="colleges-title">Turn your campus into a launchpad for opportunity.</h1>
            <p className="eng-hero-lede">
              Explore ways to connect students with ideas, people, and
              experiences that support curiosity, leadership, and growth.
            </p>
            <div className="eng-hero-actions">
              <ButtonLink to="/contact">Explore a collaboration</ButtonLink>
              <a className="eng-text-link" href="#college-possibilities">
                What collaboration can include <ArrowRight aria-hidden="true" size={17} />
              </a>
            </div>
          </Reveal>
          <div aria-hidden="true" className="colleges-hero-art">
            <div className="college-art-sheet sheet-one" />
            <div className="college-art-sheet sheet-two" />
            <div className="college-art-sheet sheet-three">
              <GraduationCap size={42} />
              <span>LEARN / LEAD / CREATE</span>
            </div>
            <span className="college-art-orbit" />
          </div>
        </div>
      </section>

      <section aria-labelledby="college-benefits-title" className="college-benefits">
        <div className="container">
          <div className="eng-section-heading">
            <div>
              <p className="eng-section-index">01 / WHY CONNECT</p>
              <h2 id="college-benefits-title">A wider horizon for student potential.</h2>
            </div>
            <p>
              Connecting with InteractUp can open a conversation about student
              engagement and exposure. The possibilities depend on shared
              interests and are not guarantees of specific outcomes.
            </p>
          </div>
          <div className="college-benefits-grid">
            {collegeBenefits.map(({ icon: Icon, title, description }, index) => (
              <Reveal className="college-benefit" delay={index * 0.06} key={title}>
                <Icon aria-hidden="true" size={25} />
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="college-themes-title" className="college-themes" id="college-possibilities">
        <div className="container college-themes-grid">
          <div className="college-themes-intro">
            <p className="eng-section-index">02 / THEMES TO EXPLORE</p>
            <h2 id="college-themes-title">Connect learning with possibility.</h2>
            <p>
              These are areas of focus—not a list of confirmed programs,
              events, partners, or currently open opportunities.
            </p>
            <ButtonLink to="/opportunities">Explore opportunity themes</ButtonLink>
          </div>
          <div className="college-theme-list">
            {collegeThemes.map(([title, description], index) => (
              <article className="college-theme" key={title}>
                <span>0{index + 1}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
                <ArrowRight aria-hidden="true" size={18} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="college-collab-title" className="college-collaboration">
        <div className="container college-collaboration-inner">
          <div aria-hidden="true" className="college-collab-symbol">
            <BookOpen size={35} />
            <span />
            <Handshake size={35} />
          </div>
          <Reveal>
            <p className="eng-section-index">03 / COLLABORATION POSSIBILITIES</p>
            <h2 id="college-collab-title">Start with a shared question.</h2>
            <p>
              A conversation might explore student engagement, campus
              participation, opportunity discovery, or an idea your institution
              would like to discuss. Each collaboration begins with listening
              and defining what is appropriate together.
            </p>
            <ButtonLink to="/contact">Start a partnership enquiry</ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="eng-closing-band">
        <div className="container eng-closing-content">
          <GraduationCap aria-hidden="true" size={28} />
          <div>
            <p className="eng-eyebrow">LET'S OPEN THE CONVERSATION</p>
            <h2>Bring student potential into focus.</h2>
          </div>
          <ButtonLink to="/contact">Talk with our team</ButtonLink>
        </div>
      </section>
    </div>
  )
}

export default CollegesPage
