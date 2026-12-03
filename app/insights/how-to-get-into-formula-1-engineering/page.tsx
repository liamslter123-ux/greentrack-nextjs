import Link from 'next/link'
import ArticleLayout, { articleMetadata } from '@/components/ArticleLayout'
import { getInsight } from '@/lib/insights'

const insight = getInsight('how-to-get-into-formula-1-engineering')

export const metadata = articleMetadata(insight)

const faqs = [
  {
    question: 'How hard is it to become an F1 engineer?',
    answer:
      'Very. There are only eleven teams, and their graduate schemes and placements get far more applications than they have places. Most people who make it were turned down at least once first. It is not a closed door, though. Teams hire engineers every year, and the ones who get in usually had real project experience, knew exactly which role they wanted, and kept applying.',
  },
  {
    question: 'How do you become an F1 race engineer?',
    answer:
      'Not straight from university. The usual path is an engineering degree, then several years in performance, vehicle dynamics or data engineering, often in junior series, sportscars or at the factory, before a move trackside. Teams promote people who know the car inside out and can talk calmly to a driver under pressure.',
  },
  {
    question: 'What degree do you need to become an F1 engineer?',
    answer:
      'Usually mechanical, aerospace, automotive or motorsport engineering, and often a master’s (MEng or MSc). Teams also hire electrical, electronic, computer science, maths and physics graduates for controls, software, simulation and data roles. The degree gets you considered. Formula Student or a placement is what tends to get you hired.',
  },
  {
    question: 'Can you get into Formula 1 without a degree?',
    answer:
      'Yes. Teams take on apprentices and technicians in composites, machining, fabrication, assembly, inspection and as race team mechanics, and several UK teams run apprenticeship schemes. With a degree apprenticeship you earn a degree while you work. Plenty of experienced people in the sport started on the workshop floor.',
  },
  {
    question: 'Is Formula Student worth it for getting into F1?',
    answer:
      'For most graduate engineers, yes. In the UK it is run by the Institution of Mechanical Engineers, and it shows a team that you can design, build, test and deliver to a deadline with other people. Be ready to explain your own decisions, and what you learned when things went wrong.',
  },
  {
    question: 'Where are Formula 1 teams based in the UK?',
    answer:
      'Mostly in England, a lot of them in “Motorsport Valley” around Oxfordshire and Northamptonshire. Williams is in Grove and Alpine in Enstone, both in Oxfordshire. Mercedes is in Brackley, Aston Martin at Silverstone, Red Bull Racing in Milton Keynes and McLaren in Woking.',
  },
  {
    question: 'How do I stand out when applying to an F1 team?',
    answer:
      'Tailor every application to the role. Lead with practical projects and what they achieved, show you understand what that department actually does, and keep building skills in the tools it uses. Getting experience elsewhere in motorsport first is a normal, respected way in.',
  },
]

export default function Article() {
  return (
    <ArticleLayout
      insight={insight}
      faqs={faqs}
      cta={{
        heading: 'Want an Honest View on Your Route Into Motorsport?',
        body: 'Doug spent close to 30 years in Formula 1 design and led a team of 30 engineers. Mentoring sessions give you a straight, experience-based view of your CV, options and next step.',
        href: '/mentoring',
        label: 'Explore motorsport mentoring',
      }}
    >
      <p>
        Most F1 engineers got in the same broad way. A relevant degree, real hands-on project work
        (usually Formula Student), and a placement or first job somewhere in motorsport or
        high-performance engineering. Apprenticeships are the other big route.
      </p>
      <p>
        Grades matter less than people expect. What gets someone hired is proof they can do real
        engineering as part of a team, and a clear idea of the job they&rsquo;re going for.
      </p>
      <p>
        We&rsquo;re Doug and Nicola Nevill. Doug spent close to 30 years in Formula 1 design and led a
        team of 30 engineers. Nicola spent two decades developing early-career engineers, graduates and
        apprentices in elite motorsport.
      </p>

      <h2>How hard is it to become an F1 engineer?</h2>
      <p>
        Very. There are eleven teams. Their graduate schemes and placements get far more applications than
        they have places, and most of the people applying love the sport every bit as much as you do.
      </p>
      <p>Expect to be turned down at least once. Plenty of people who now work in F1 were.</p>
      <p>
        It&rsquo;s less closed than it looks from the outside, though. Each team employs hundreds of
        people across design, aerodynamics, simulation, software, manufacturing and operations, and they
        hire every year. A lot of the applications they get are generic, so someone who knows exactly
        which role they want, and can back it up, stands out quickly. And there&rsquo;s more than one way
        in. Apprenticeships, placements and time in other racing series or at suppliers all count with
        teams. Very few F1 careers have gone in a straight line.
      </p>
      <p>
        So the more useful question is what would make your application the strongest one in the pile.
        That&rsquo;s what the rest of this guide is about.
      </p>

      <h2>What engineers actually do in a Formula 1 team</h2>
      <p>
        &ldquo;F1 engineer&rdquo; covers dozens of different jobs. If you can name the one you want and
        say why, you&rsquo;re already ahead of most applicants.
      </p>
      <ul>
        <li>Design: mechanical, composites, suspension, transmission, hydraulics, cooling. Turning ideas into parts that can be made, raced and looked after.</li>
        <li>Aerodynamics, through CFD and the wind tunnel.</li>
        <li>Vehicle performance and dynamics. Simulation, set-up, and working out why the car behaves the way it does on track.</li>
        <li>Race and performance engineering, the trackside jobs working with the drivers and the data over a race weekend.</li>
        <li>Structures and stress, so every part is strong, light and safe.</li>
        <li>Electronics, controls and software (systems, data acquisition and simulation tools).</li>
        <li>Manufacturing, quality and operations: composites, machining, inspection and build. A lot of apprentices start here.</li>
      </ul>
      <p>
        Most of these are factory jobs. Only a small part of a team travels to races. If your goal is to
        work in F1, rather than to travel with the race team, you have far more options than you might
        think.
      </p>

      <h2>How to become an F1 race engineer</h2>
      <p>This is the job most people picture. The voice on the radio.</p>
      <p>
        Every car has a race engineer, who runs its set-up and run plan over the weekend and is the
        driver&rsquo;s main technical contact. Alongside them sits a performance engineer, focused on the
        data and on how the car is performing.
      </p>
      <p>
        You won&rsquo;t walk into it from university. Almost nobody does. The path usually goes something
        like this:
      </p>
      <ol>
        <li>A strong engineering degree (mechanical, aerospace, automotive or motorsport) with a good grounding in vehicle dynamics.</li>
        <li>Several years in performance, vehicle dynamics or data engineering, at the factory or trackside in another series. Junior single-seaters, GT and sportscars are good training grounds, because engineers there get real responsibility early.</li>
        <li>Performance engineer, working next to a race engineer and seeing how decisions get made over a weekend.</li>
        <li>Race engineer, once the team trusts you to understand the whole car and to talk to a driver clearly when it matters most.</li>
      </ol>
      <p>
        If trackside is where you want to end up, get good at vehicle dynamics and data analysis, and
        practise explaining technical decisions in plain words. Those are the skills that get people
        promoted into the role.
      </p>

      <h2>The main routes in</h2>
      <h3>1. A degree plus practical experience</h3>
      <p>
        Mechanical, aerospace, automotive and motorsport engineering are the usual degrees, and many
        engineers hold an integrated master&rsquo;s (MEng). Teams also hire electronics, computer science,
        maths and physics graduates for software, controls, simulation and data roles.
      </p>
      <p>On its own, though, the degree rarely gets you the job.</p>
      <h3>2. Formula Student</h3>
      <p>
        It&rsquo;s the nearest thing motorsport engineering has to a recognised entry qualification.
        You&rsquo;ve designed, built and tested a real car to a deadline, with a team and under a
        rulebook, and teams know what that takes.
      </p>
      <p>
        Expect to be asked about your own part in detail in interviews. What trade-offs did you make? What
        would you do differently now?
      </p>
      <h3>3. Placements and summer internships</h3>
      <p>
        Placement years and summer schemes at F1 teams and their suppliers are very competitive, and many
        open early in the academic year, so watch the dates. A placement at a supplier, in another series
        or at an advanced engineering firm is worth having as well. Teams recognise it.
      </p>
      <h3>4. Apprenticeships</h3>
      <p>
        You don&rsquo;t need a degree to start a career in Formula 1. Teams take apprenticeships
        seriously, including degree apprenticeships where you earn a degree while you work. Our{' '}
        <Link href="/insights/formula-1-apprenticeships-guide">guide to Formula 1 apprenticeships</Link>{' '}
        covers the roles, the levels and how to apply.
      </p>
      <h3>5. Experience elsewhere in motorsport</h3>
      <p>
        Lots of people reach F1 after junior single-seaters, GT and sportscar racing, endurance, Formula E
        or a specialist supplier. Smaller outfits tend to hand you more responsibility sooner. That makes
        you a stronger candidate later on.
      </p>

      <h2>Where the teams are</h2>
      <p>
        Mostly in England, and many within an hour of Oxfordshire, in what&rsquo;s known as Motorsport
        Valley. Williams is at Grove and Alpine at Enstone, both in Oxfordshire. Mercedes is in Brackley,
        Aston Martin at Silverstone, Red Bull Racing in Milton Keynes and McLaren in Woking.
      </p>
      <p>
        The same area is home to hundreds of suppliers, consultancies and other race teams, which is where
        a lot of careers actually begin.
      </p>

      <h2>What teams look for when hiring engineers</h2>
      <p>From years of hiring and developing engineers, these are the things that keep making the difference.</p>
      <p>
        <strong>Evidence beats enthusiasm.</strong> Everyone applying loves motorsport. Show what
        you&rsquo;ve built, tested, analysed or improved, and what came of it.
      </p>
      <p>
        <strong>Know the role you want.</strong> &ldquo;I want to work in composite design
        because&hellip;&rdquo; lands far better than &ldquo;I&rsquo;ll do anything in F1&rdquo;.
      </p>
      <p>
        Know the tools as well: the CAD, simulation or programming software that department uses. Show
        you&rsquo;re still learning them.
      </p>
      <p>
        Deadlines in F1 don&rsquo;t move. Teams want people who communicate, take feedback and deliver
        under that pressure, so give them examples of when you have.
      </p>
      <p>And check your CV. Then check it again. A typo is a red flag in a sport where small mistakes cost a lot.</p>

      <aside className="article-callout" aria-label="Motorsport mentoring">
        <p>
          <strong>Not sure how your own CV would read to a team?</strong>
        </p>
        <p>
          Doug spent close to 30 years in Formula 1 design and has hired and led engineers. In a mentoring
          session he&rsquo;ll give you a straight view of your CV, your projects and your best route in.{' '}
          <Link href="/mentoring">See how motorsport mentoring works</Link>.
        </p>
      </aside>

      <h2>Common mistakes</h2>
      <ul>
        <li>One generic CV sent to every team and every role.</li>
        <li>Listing Formula Student without saying what you personally did.</li>
        <li>Ignoring suppliers and other series because they aren&rsquo;t &ldquo;F1&rdquo;.</li>
        <li>Giving up after the first few rejections. Learn something from each one and go again.</li>
        <li>Forgetting about your own wellbeing. Motorsport is demanding, and the people who last in it manage their energy as well as their ambition.</li>
      </ul>

      <h2>How mentoring can help</h2>
      <p>
        Advice online is generic, this guide included. A mentor who has hired engineers can tell you how
        your CV, projects and choices will actually read to a team, which route suits you, and what to
        work on next.
      </p>
      <p>
        GreenTrack&rsquo;s <Link href="/mentoring">motorsport and engineering mentoring</Link> puts
        Doug&rsquo;s technical and hiring experience together with Nicola&rsquo;s background in
        early-career development. Already in the sport and wondering what comes next? Read our guide on{' '}
        <Link href="/insights/leaving-motorsport-career-transition">leaving motorsport</Link>.
      </p>
    </ArticleLayout>
  )
}
