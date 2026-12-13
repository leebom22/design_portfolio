import {CasePage, CaseHeader, Mine, Story, Section, Text, P, Sub, FigmaPrototype, Quote, Personas, Points, Flow, Changes, Palette, BrandPoster, Pair, Example, Ending, NextTrack} from '../case/parts'
import {TrustScore, QuizFix} from '../case/diagrams'

/**
 * ThinkWise. Facts come from the original case study. Its visuals live in Figma, so the page
 * leads with the identity set as a poster, in the project's own palette. The two drawings
 * explain the concept and the review's recommendations; their content is example content.
 */
const FINAL = 'https://www.figma.com/proto/UP9Hq3UXSlhEt7rHjnAdKP/Thinkwise?node-id=184-315&p=f&t=Tkn6mRzpZ60meIIY-0&scaling=scale-down&content-scaling=fixed&page-id=184%3A314&starting-point-node-id=184%3A315&show-proto-sidebar=1'
const INITIAL = 'https://www.figma.com/proto/UP9Hq3UXSlhEt7rHjnAdKP/Thinkwise?node-id=1-3&p=f&t=Tkn6mRzpZ60meIIY-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3&show-proto-sidebar=1'
const brand = {volt: '#0550FE', aqua: '#00EEE2', pink: '#FE0282', cobalt: '#020B85'}

export default function ThinkWise() {
  return <CasePage>
    <CaseHeader
      kicker="UW Certificate in UX & Visual Interface Design · solo"
      title="ThinkWise"
      summary="A media literacy app that teaches people to judge information for themselves, instead of handing them a verdict."
      facts={[
        {label: 'My role', value: <><Mine>Solo</Mine>: research framing, personas, product strategy, visual identity, UI</>},
        {label: 'Project', value: 'Individual concept for the UW Certificate in UX & Visual Interface Design'},
        {label: 'Output', value: 'Concept, wireframes, interactive prototype'},
        {label: 'Focus', value: 'Media literacy and critical thinking'},
      ]}
      links={[
        {href: FINAL, label: 'Try the final prototype'},
        {href: INITIAL, label: 'First version'},
      ]}
      badges={{
        images: [
          {src: 'thinkwise/badge-certificate.webp', alt: 'Badge: Certificate in UX & Visual Interface Design, University of Washington Professional & Continuing Education'},
          {src: 'thinkwise/badge-course.webp', alt: 'Badge: Integrating UX with Interactive Visual Design, University of Washington Professional & Continuing Education'},
        ],
        caption: <>Earned April 2026: the <b>Certificate in UX &amp; Visual Interface Design</b> and <b>Integrating UX with Interactive Visual Design</b>, University of Washington Professional &amp; Continuing Education.</>,
      }}
    />

    <figure className="case-fig case-fig-wide">
      <BrandPoster lines={['Pause.', 'Question.', 'Learn.']} bg={brand.cobalt} ink="#ffffff" accent={brand.aqua} star/>
      <figcaption>The ThinkWise promise, in its own colours.</figcaption>
    </figure>

    <Story beats={[
      {icon: 'alert', label: 'The problem', href: '#problem',
        text: 'Judging what is true online feels overwhelming, emotional and tiring, so people react too fast or look away.'},
      {icon: 'users', label: 'What I found', href: '#people',
        text: 'One problem, two needs: some people check and get tired, others care but avoid it.'},
      {icon: 'bulb', label: 'What I made', href: '#idea',
        text: <>An app that explains its reasoning and trains judgement, <Mine>designed end to end on my own</Mine>.</>},
      {icon: 'spark', label: 'The result', href: '#result',
        text: 'A prototype review led to two fixes: show how far along the quiz is, and always offer a way out.'},
    ]}/>

    <Section n="01" id="problem" word="Problem" lead="Information moves faster than judgement.">
      <Text>
        <P>Inaccurate content is only part of it. I wanted to understand why checking information feels overwhelming, emotional and exhausting in the first place.</P>
      </Text>
      <Points items={[
        {icon: 'layers', title: 'Overload', body: 'The sheer volume of content makes checking it feel slow.'},
        {icon: 'alert', title: 'Emotion', body: 'Urgent or polarising claims push people to react before they reflect.'},
        {icon: 'battery', title: 'Fatigue', body: 'Existing ways to verify can feel complex, intimidating or draining.'},
      ]}/>
      <Quote>How might we help people become more confident and independent in evaluating digital information?</Quote>
    </Section>

    <Section n="02" id="people" word="People" lead="One problem, two very different needs.">
      <Personas avatars items={[
        {name: 'Investigator', photo: 'thinkwise/investigator.webp', line: 'Already checks, and is tired of it.', traits: ['Checks sources and looks for evidence', 'Cross-referencing takes time', 'Wants to stay in control'],
          needs: 'Fast comparison, transparent factors and enough detail to decide for themselves.'},
        {name: 'Avoider', photo: 'thinkwise/avoider.webp', line: 'Cares, but steps away.', traits: ['Sees misinformation as a problem', 'Avoids complex topics', 'Finds checking stressful'],
          needs: 'Low-pressure prompts, plain language and reassurance.'},
      ]} caption="Conceptual personas drawn from my audience analysis, not validated segments. Portraits are AI-generated illustrations."/>
      <Text>
        <P>The same amount of information helps some people and overwhelms others. Designing for independent judgement meant designing for different levels of effort.</P>
      </Text>
    </Section>

    <Section n="03" id="idea" word="Idea" lead="Teach, don’t judge.">
      <Text>
        <P>Rather than build another truth detector, I framed ThinkWise as a tool that helps people learn to question information themselves. Three decisions followed.</P>
      </Text>
      <Points items={[
        {icon: 'scale', title: 'Don’t label. Explain.', body: 'Instead of a bare verdict, a proposed Trust Score explains itself through five factors: source, bias, evidence, tone and cross-referencing.'},
        {icon: 'compass', title: 'One problem, two paths.', body: 'Investigators get depth and transparency. Avoiders get a gentler, simpler way in.'},
        {icon: 'heart', title: 'Feel first, then evaluate.', body: 'A Reflect tool separates naming an emotional reaction from judging the information behind it.'},
      ]}/>
      <Example title="What a Trust Score that explains itself could look like" caption="A drawing of the concept, made for this page. The headline is made up, and the score is not a real result.">
        <TrustScore/>
      </Example>
    </Section>

    <Section n="04" id="experiences" word="Experiences" lead="Three ways in, from quick to deep.">
      <Flow items={[
        {icon: 'search', title: 'Evaluate before sharing', body: 'Paste a link or text, inspect the five factors, and read the reasoning, not just the score.'},
        {icon: 'heart', title: 'Reflect on a reaction', body: 'Name the emotion, answer guided prompts, and consider a calmer next step.'},
        {icon: 'book', title: 'Daily learning', body: 'Take a short challenge, practise spotting misleading patterns, and track progress.'},
      ]}/>
      <Sub>An identity that feels curious, not like homework</Sub>
      <Pair logos
        a={{src: 'thinkwise/wordmark.webp', alt: 'The ThinkWise wordmark, with an exclamation mark in place of the i in Think'}}
        b={{src: 'thinkwise/symbol.webp', alt: 'The ThinkWise symbol: two rings with a burst star'}}
        caption="The ThinkWise wordmark and symbol."/>
      <Palette caption="Brand colours from the final presentation." colors={[
        {name: 'Volt Blue', hex: brand.volt},
        {name: 'Shining Aqua', hex: brand.aqua},
        {name: 'Pop Pink', hex: brand.pink},
        {name: 'Midnight Cobalt', hex: brand.cobalt},
      ]}/>
    </Section>

    <Section n="05" id="review" word="Review" lead="People lost track, and wanted a way out.">
      <Changes caption="From the prototype review of the daily challenge." items={[
        {found: '“How much longer is this quiz?” People could not tell how many questions were left.', changed: 'Show progress, for example “Question 2 of 10”.', icon: 'chart'},
        {found: 'Some wanted to stop mid-quiz, especially on a short break.', changed: 'A visible back or exit, so no one feels trapped.', icon: 'door'},
      ]}/>
      <Example title="The two recommendations, on the quiz screen" caption="A drawing of the recommendations, made for this page. The quiz content is an example.">
        <QuizFix/>
      </Example>
    </Section>

    <Section n="06" id="prototype" word="Prototype" lead="Explore the interface.">
      <FigmaPrototype url={FINAL} title="ThinkWise final interactive Figma prototype"
        posterNode={<BrandPoster lines={['Think', 'Wise.']} bg={brand.volt} ink="#ffffff" accent={brand.aqua} star/>}
        caption="The final interactive prototype. It may ask you to sign in to Figma."
        extra={{href: INITIAL, label: 'Compare the first version'}}/>
    </Section>

    <Ending
      result={<>A product vision, two audience models, a feature strategy, a visual identity and an interactive prototype, built for capability, not dependency.</>}
      numbers={[
        {value: '2', label: 'personas'},
        {value: '3', label: 'core experiences'},
        {value: '5', label: 'Trust Score factors'},
        {value: '2', label: 'fixes from the review'},
      ]}
      note="ThinkWise is a design prototype, not a running fact-checking service."
      gains={[
        {icon: 'heart', title: 'Emotion comes with information', body: 'Information never arrives separate from emotion. Designing for reflection changed how I approached the whole product.'},
        {icon: 'clipboard', title: 'Test assumptions earlier', body: 'Next time I would test before wireframing, so information density and onboarding rest on evidence.'},
        {icon: 'shield', title: 'Know what is unproven', body: 'A real Trust Score would need reliable outside verification and careful bias checks.'},
      ]}
      next="Design the Avoider’s simpler path in more depth, and test it with users."
    />

    <NextTrack to="/bus-stop" name="Bus Stop Satisfaction" line="What makes a bus stop feel safe enough to wait at?"/>
  </CasePage>
}
