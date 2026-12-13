import {CasePage, CaseHeader, Mine, Story, Section, Text, P, Sub, Figure, Pair, Screens, FigmaPrototype, Quote, Personas, Points, Flow, Palette, Example, Ending, NextTrack} from '../case/parts'
import {EraTrain} from '../case/diagrams'

/** The Voyage Film Festival. Facts come from the original case study; nothing is invented. */
const img = (name: string) => `the-voyage/${name}.webp`
const PROTOTYPE = 'https://www.figma.com/proto/1wQBxIMmDjieRRWKmK9kh8/Working-File?node-id=210-609&t=RK8Cxbmj29fPATZz-1'

export default function TheVoyage() {
  return <CasePage>
    <CaseHeader
      kicker="HCDE 308 · solo"
      title="The Voyage"
      summary="A film festival identity that takes visitors on a train through three eras of cinema, from the wordmark to the ticket in their phone."
      facts={[
        {label: 'My role', value: <><Mine>Solo</Mine>: research, art direction, visual and UI design</>},
        {label: 'Project', value: 'Academic festival concept'},
        {label: 'Deliverables', value: 'Identity, poster, ticket, map, signage, infographic, mobile app'},
        {label: 'Methods', value: 'Reference analysis, personas, journey mapping, Figma prototyping'},
      ]}
      links={[{href: PROTOTYPE, label: 'Try the app prototype'}]}
    />

    <Figure src={img('marquee')} alt="The Cinema Eclat marquee at night: red neon script, a gold star and film strips over a lit letter board reading Classic Era, December 28, 2029" caption="The marquee for Cinema Eclat, one of the festival’s three venues." width="wide" ratio="16 / 9" focus="50% 40%" eager/>

    <Story beats={[
      {icon: 'ticket', label: 'The problem', href: '#problem',
        text: 'A festival has to feel worth attending and be easy to find your way through, for experts and first-timers alike.'},
      {icon: 'users', label: 'What I found', href: '#audience',
        text: 'Filmmakers want to be seen, film lovers want to be immersed, casual visitors want to feel welcome.'},
      {icon: 'train', label: 'What I made', href: '#concept',
        text: <>One idea, a train journey through film history, that <Mine>I carried by myself</Mine> through seven touchpoints and an app.</>},
      {icon: 'spark', label: 'The result', href: '#result',
        text: 'A complete identity where every piece, from ticket to app screen, belongs to the same trip.'},
    ]}/>

    <Section n="01" id="problem" word="Problem" lead="A festival is a product and an event at once.">
      <Text>
        <P>Before drawing anything, I looked at what people expect from a film festival, what makes going feel worthwhile, and how established festivals signal what they stand for.</P>
      </Text>
      <Points items={[
        {icon: 'medal', tag: 'Venice', title: 'Heritage', body: 'Cinematic heritage and long-standing artistic prestige.'},
        {icon: 'spark', tag: 'Cannes', title: 'Recognition', body: 'How a brand can signal professional recognition in film culture.'},
        {icon: 'compass', tag: 'Sundance', title: 'Discovery', body: 'The pull of experimentation and independent voices.'},
      ]}/>
      <Quote>Instead of organising the festival around a genre, I built it as a journey through the evolution of cinema.</Quote>
    </Section>

    <Section n="02" id="audience" word="Audience" lead="Three kinds of visitors, three sets of needs.">
      <Personas items={[
        {name: 'The filmmaker', photo: 'personas/emerging-filmmaker.webp', line: 'Wants to be seen.', traits: ['Recognition', 'A clear way to take part', 'Professional value'],
          needs: 'Visibility, a clear path to submit or join, and an event that feels worth being part of.'},
        {name: 'The film lover', photo: 'personas/movie-enthusiast.webp', line: 'Wants to be immersed.', traits: ['Discovery', 'Enjoyment', 'Immersion'],
          needs: 'Atmosphere, memorable programming and the feeling of exploring film history.'},
        {name: 'The casual visitor', photo: 'personas/casual-visitor.webp', line: 'Wants to feel welcome.', traits: ['Accessibility', 'Guidance', 'Ease'],
          needs: 'Simple information, easy navigation and a way in that does not intimidate.'},
      ]} caption="Fictional personas. Portraits are stock photos, not participants."/>
      <Text>
        <P>I mapped the filmmaker’s path from first hearing about the festival, through deciding to go, to taking part and staying involved. Each step told me what the festival had to say, especially about getting around, buying tickets and why attending was worth it.</P>
      </Text>
    </Section>

    <Section n="03" id="concept" word="Concept" lead="A train ride through film history.">
      <Text>
        <P>The train became the central metaphor. Passengers travel between stations; visitors travel between three eras of cinema. Each era gives the identity its own mood, so the festival changes as you move through it.</P>
      </Text>
      <Example title="Three stations, three eras" caption="A drawing of the concept, made for this page.">
        <EraTrain/>
      </Example>
    </Section>

    <Section n="04" id="identity" word="Identity" lead="Cinematic, and still easy to read.">
      <Text>
        <P>I paired an expressive script wordmark with a plain, functional type system, so the festival could feel cinematic without losing readability. Deep red and warm gold come from theatres; navy and ivory carry hierarchy and reading.</P>
      </Text>
      <Figure src={img('logo')} alt="The Voyage Film Festival logo: flowing script with a film reel, film frames and sparkles, in black on white and white on black" caption="The logo, on light and on dark." width="wide"/>
      <Palette caption="The festival palette." colors={[
        {name: 'Theatrical red', hex: '#922e2b'},
        {name: 'Warm gold', hex: '#f3ca7d'},
        {name: 'Midnight navy', hex: '#26265a'},
        {name: 'Ivory', hex: '#eee9e2'},
      ]}/>
      <Sub>Icons</Sub>
      <Figure src={img('icons')} alt="Five solid icons, each marked with a star: a stage with curtains, a ticket, a steam train, a magnifying glass and a film camera reading 12:00" caption="The app’s icon set. Each one carries the festival star." width="text"/>
    </Section>

    <Section n="05" id="touchpoints" word="Touchpoints" lead="Every step of the visit is part of the trip.">
      <Flow items={[
        {icon: 'poster', title: 'Hear about it', body: 'The poster balances atmosphere with the event details.'},
        {icon: 'phone', title: 'Get a ticket', body: 'The app handles the account, ticket choice and payment.'},
        {icon: 'ticket', title: 'Board', body: 'The ticket is a vintage train ticket, so getting in is part of the journey.'},
        {icon: 'sign', title: 'Find the way', body: 'The map and signs turn campus into a festival route.'},
      ]}/>
      <Pair a={{src: img('poster'), alt: 'Festival poster in red with a navy script V, a gold film reel and the schedule for three venues over three days'}} b={{src: img('signage'), alt: 'A tall red directional sign with gold studs, an INFO header and white slats listing film screening, Retro Reels exhibit, cinema Q&A and restroom'}} caption="The poster sets out three venues and three days, one era a day (left). The directional sign borrows from theatre marquees and reads from a distance (right)." ratio="2 / 3"/>
      <Figure src={img('ticket')} alt="A white admission ticket drawn as a vintage train carriage: general admission all day pass, The Voyage Film Festival, Friday, 12:00 PM, December 28, 2029" caption="The ticket is a vintage train ticket, so getting in is part of the journey." width="wide"/>
      <Figure src={img('map')} alt="Festival map in navy and white: the festival area around Red Square with three numbered venues, a directory, services and a legend" caption="The map turns campus into a festival route: three venues, services and entrances." width="wide"/>
      <Figure src={img('infographic')} alt="Infographic on film eras and audience survey results" caption="Audience findings and film history, set as part of the same visual world." width="text"/>
    </Section>

    <Section n="06" id="app" word="App" lead="The festival in your pocket.">
      <Text>
        <P>The mobile app covers creating an account, attendee profiles, choosing tickets and paying.</P>
      </Text>
      <Figure src={img('screens-account')} alt="Four sign-up screens in red and cream: create account, fill out your information, choose a photo, and the form filled in with a profile picture" caption="Creating an account and an attendee profile." width="wide"/>
      <Screens images={[
        {src: img('screen-profile'), alt: 'Profile screen for a general attendee, with shortcuts for profile, cart and information, and the icon tab bar', ratio: 595 / 1288},
        {src: img('screen-tickets'), alt: 'Two ticket screens in navy: a one-day general pass for $30 with a costume rental switch off and on, a cart counter and three dates', ratio: 895 / 1456},
        {src: img('screen-purchase'), alt: 'Purchase screen with four steps, cart, shipping, payment and confirm, an order summary and a Next button', ratio: 444 / 957},
      ]} caption="The attendee profile (left), choosing a pass with optional costume rental (middle) and the first step of checkout (right)."/>
      <FigmaPrototype url={PROTOTYPE} title="The Voyage Film Festival mobile app, interactive Figma prototype" poster={img('screens-account')} caption="The app as an interactive prototype. It may ask you to sign in to Figma."/>
    </Section>

    <Ending
      result={<>One idea, a train through film history, holds the whole identity together: wordmark, poster, ticket, map, signs, infographic and app.</>}
      numbers={[
        {value: '3', label: 'eras of cinema'},
        {value: '3', label: 'audience personas'},
        {value: '7', label: 'touchpoints'},
      ]}
      note="The Voyage is an academic concept. The placements and screens are design proposals, not a festival that ran."
      gains={[
        {icon: 'layers', title: 'A system, not a set of pieces', body: 'One concept, drawn from film eras, train travel and theatre, decided every touchpoint.'},
        {icon: 'users', title: 'Research before style', body: 'The festival’s position came from its audiences and from how real festivals present themselves.'},
        {icon: 'compass', title: 'Where I want to go', body: 'I want to build complete experiences where research, visual language and usability work together.'},
      ]}
    />

    <NextTrack to="/work/thinkwise" name="ThinkWise" line="A media literacy app that teaches judgement instead of handing out verdicts."/>
  </CasePage>
}
