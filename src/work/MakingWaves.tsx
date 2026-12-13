import {CasePage, CaseHeader, Mine, Story, Section, Text, P, Sub, Figure, Pair, Video, FigmaPrototype, Numbers, Insights, Quote, Steps, Changes, Compare, Parts, Personas, Points, Example, ExternalLink, Ending, NextTrack} from '../case/parts'
import {WaveStory} from '../case/diagrams'

/**
 * Making Waves. Every fact here comes from the original case study and its project
 * boards (interviews, usability testing, reflection) and from what she told me about her role.
 * The four-frame drawing is an illustration of the interaction, marked as such.
 */
const img = (name: string) => `making-waves/${name}`
const PROTOTYPE = 'https://www.figma.com/proto/S1qBGPaZY06lcTblThWMev/MakingWaves?node-id=3-1021&p=f&t=amHDZvkdmO0euRg6-0&scaling=min-zoom&content-scaling=fixed&page-id=3%3A2&starting-point-node-id=3%3A1021'
const DECK = 'https://www.figma.com/proto/S1qBGPaZY06lcTblThWMev/MakingWaves?t=amHDZvkdmO0euRg6-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&node-id=1-18&starting-point-node-id=1%3A18'

export default function MakingWaves() {
  return <CasePage>
    <CaseHeader
      kicker="HCDE 302 + 303 · team lead"
      title="Making Waves"
      summary="A wearable that lets international STEM students start a friendship with a wave instead of a conversation."
      facts={[
        {label: 'My role', value: <><Mine>Team lead and technical lead.</Mine> Built the bracelet on my own.</>},
        {label: 'Team', value: 'Connect_World, 3 people'},
        {label: 'Timeline', value: 'January to June 2026, 20 weeks'},
        {label: 'Methods', value: 'Interviews, affinity mapping, personas, journey mapping, usability testing, Arduino, 3D printing'},
      ]}
      links={[
        {href: PROTOTYPE, label: 'Try the app prototype'},
        {href: DECK, label: 'Full process deck'},
      ]}
    />

    <Figure src={img('hero.webp')} alt="The finished Making Waves bracelet: a silver 3D-printed case with an OLED screen and a button on a white strap" caption="The finished prototype." width="wide" ratio="16 / 9" focus="50% 55%" eager/>

    <Story beats={[
      {icon: 'users', label: 'The problem', href: '#problem',
        text: 'Friendships made in class fade when the quarter ends, and casual talk in English costs international students more than academic talk.'},
      {icon: 'search', label: 'What we found', href: '#research',
        text: 'Belonging grows in shared, low-pressure spaces. It does not start with a big conversation.'},
      {icon: 'watch', label: 'What I made', href: '#build',
        text: <>A bracelet that connects two people when they wave, which <Mine>I built myself</Mine>, and an app that keeps the connection going.</>},
      {icon: 'spark', label: 'The result', href: '#result',
        text: 'Testing changed four things. The biggest, swapping a handshake for a wave, gave the product its name.'},
    ]}/>

    <Section n="01" id="problem" word="Problem" lead="Belonging is more than being present.">
      <Text>
        <P>We looked at how identity, language and fast-paced STEM classes shape whether international students feel connected at UW. Being in the room is not the same as belonging to it.</P>
      </Text>
      <Quote>How might we help international STEM students who identify with more than one culture build a sense of belonging, and feel less isolated at college?</Quote>
    </Section>

    <Section n="02" id="research" word="Research" lead="Six interviews, three patterns, one direction.">
      <Numbers items={[
        {icon: 'mic', value: '6', label: 'semi-structured interviews'},
        {icon: 'clock', value: '15–40', label: 'minutes each'},
        {icon: 'globe', value: '2', label: 'home countries, Korea and China'},
      ]}/>
      <Insights items={[
        {icon: 'users', title: 'Belonging happens in structured spaces', body: 'Students felt most connected in labs, clubs and group projects, where a shared goal lowered cultural pressure.',
          quote: 'In the lab, we are all focused on the robot, so the “international” part of me does not matter as much.', who: 'Julius',
          implies: 'give people a recognisable, low-pressure way in.'},
        {icon: 'door', title: 'Classrooms reinforce isolation', body: 'Large lectures made students feel like visitors. Relationships formed in class rarely lasted beyond the quarter.',
          quote: 'Once the class ends, the relationship usually ends as well.', who: 'Summer',
          implies: 'keep the connection going after the first meeting.'},
        {icon: 'talk', title: 'Language limits emotional connection', body: 'Students were fluent for academics but felt a gap when sharing feelings or reading informal social norms in English.',
          quote: 'Using English for daily life isn’t an issue, but when it comes to sharing emotions, I feel there’s a limit.', who: 'Cindy',
          implies: 'start the connection without asking for a complex conversation.'},
      ]}/>
      <Figure src={img('affinity.webp')} alt="Affinity map: interview notes on sticky notes grouped into themes" caption="Interview notes grouped into the three themes." width="wide" ratio="21 / 9" focus="50% 0%"/>

      <Sub>What already exists</Sub>
      <Compare items={[
        {name: 'UW CIRCLE', logo: img('ref-circle.png'), works: 'A familiar community and shared language lower the barrier to joining.', short: 'Connections tend to stay within one region and do not spread across campus.'},
        {name: 'Slack', logo: img('ref-slack.png'), works: 'Asynchronous messages remove the pressure to reply at once.', short: 'Built for tasks, not for emotional connection or long-term belonging.'},
        {name: 'UW Counseling Center', icon: 'heart', works: 'Low-pressure support lowers the cost of asking for help.', short: 'Valuable, but not an everyday, peer-to-peer social space.'},
      ]}/>

      <Sub>Who we designed for</Sub>
      <Personas items={[
        {name: 'Mina', photo: 'personas/mina.webp', line: 'Looks for stability in the familiar.', traits: ['Needs psychological safety', 'Prefers small, recurring groups', 'Feels pressure in fast class discussion'],
          needs: 'Predictable, low-pressure ways to take part that do not require speaking up straight away.'},
        {name: 'Sebastian', photo: 'personas/sebastian.webp', line: 'Settled in, and looking back.', traits: ['Values long-term support', 'Sees the limits of one-time programs', 'Wants connections to outlast the class'],
          needs: 'Peer relationships that continue beyond a single event.'},
      ]} caption="Fictional research personas. Portraits are stock photos, not participants."/>
      <Figure src={img('journey.webp')} alt="User journey map of Mina's day, from entering class to returning to familiar circles" caption="Mina’s day: isolation builds through repeated moments of hesitation, not a single event." width="wide"/>
    </Section>

    <Section n="03" id="design" word="Design" lead="We tested the gesture, not just the screens.">
      <Text>
        <P>Each round of testing changed the gesture at the heart of the product. A gesture that works technically is not always one people would actually make on campus.</P>
      </Text>
      <Steps items={[
        {icon: 'link', name: 'Keychain', body: 'An NFC keychain meant carrying one more thing, and people worried about forgetting or losing it.'},
        {icon: 'hand', name: 'Handshake', body: 'Testing showed a handshake felt too formal for casual campus greetings, and detecting it was unreliable.'},
        {icon: 'watch', name: 'Wave', body: 'A familiar, low-pressure greeting. No touch and no forced introduction. It became the product.'},
      ]}/>
      <Pair a={{src: img('lofi.webp'), alt: 'Low-fidelity paper prototype of the bracelet and app screens'}} b={{src: img('midfi.webp'), alt: 'Mid-fidelity prototype: bracelet mock-up and app screens'}} caption="Low-fidelity (left) and mid-fidelity (right) prototypes used in testing." ratio="3 / 4"/>

      <Sub>What testing changed</Sub>
      <Changes caption="From an expert review and usability testing with 3 participants." items={[
        {found: 'Handshake detection was unreliable and felt too formal for campus.', changed: 'A wave, detected within 2 metres, replaced the handshake.', icon: 'hand'},
        {found: 'Chatting to unlock a connection felt like homework, not conversation.', changed: 'Profile sharing that each person controls.', icon: 'users'},
        {found: 'The virtual pet drew the most enthusiastic feedback from all 3 participants.', changed: 'The pet grew into a personal collection with mini games.', icon: 'pet'},
        {found: 'People wanted to see who was nearby before meeting in person.', changed: 'A map of nearby users in the app.', icon: 'pin'},
      ]}/>
    </Section>

    <Section n="04" id="build" word="Build" lead="I built the bracelet myself, from circuit to code.">
      <Text>
        <P><Mine>As technical lead, I built the wearable on my own.</Mine> I drew the circuit, planned the enclosure, modelled and 3D-printed the case, soldered the electronics and wrote the Arduino firmware. Soldering, wiring and Arduino were all new to me.</P>
        <P>The firmware reads wrist motion, checks it against a wave threshold, then updates the screen, buzzes the motor and steps through the bracelet’s states.</P>
      </Text>
      <Parts items={[
        {icon: 'chip', name: 'XIAO board', does: 'Runs sensing, feedback and Bluetooth.'},
        {icon: 'hand', name: 'MPU-6050', does: 'Reads wrist movement to detect a wave.'},
        {icon: 'screen', name: 'OLED screen', does: 'Shows the pet and connection states.'},
        {icon: 'vibrate', name: 'Coin motor', does: 'Buzzes when a connection succeeds.'},
        {icon: 'button', name: 'Button', does: 'Switches states and starts pairing.'},
      ]}/>
      <Pair a={{src: img('schematic.webp'), alt: 'Hand-drawn circuit schematic connecting the XIAO board, MPU-6050, OLED, motor and button'}} b={{src: img('components.webp'), alt: 'Labelled photo of the components: OLED screen, MPU-6050, XIAO Seeed Studio, coin motor, button'}} caption="Circuit schematic (left) and the assembled components (right)."/>
      <Figure src={img('cad.webp')} alt="CAD model of the two-part enclosure with openings for the screen and button" caption="The enclosure, modelled for 3D printing." width="wide" ratio="21 / 9"/>
      <ExternalLink href="https://github.com/leebom22/MakingWaves_Project">Code and hardware notes on GitHub</ExternalLink>
    </Section>

    <Section n="05" id="final" word="Final" lead="The wave starts it. The app keeps it going.">
      <Example title="How a wave becomes a friendship" caption="A drawing of the interaction, made for this page.">
        <WaveStory/>
      </Example>
      <Video src={img('prototype-demo.mp4')} poster={img('product-close.webp')} caption="The working prototype, 1 minute 10 seconds."/>
      <Points items={[
        {icon: 'watch', tag: 'Connect', title: 'Wave and connect', body: 'Two people wave within 2 metres and their profiles are exchanged, with no awkward introduction.'},
        {icon: 'talk', tag: 'Deepen', title: 'Chat and deepen', body: 'The connection continues in conversation, at the pace each person chooses.'},
        {icon: 'pet', tag: 'Grow', title: 'Grow a pet', body: 'A virtual pet grows as the friendship grows, giving a reason to keep in touch.'},
      ]}/>
      <Figure src={img('flows.webp')} alt="Information architecture and user flow for the app, organised into three pathways: connect, deepen and grow" caption="The app’s structure, mapped before prototyping: three pathways, connect, deepen and grow." width="text"/>
      <FigmaPrototype url={PROTOTYPE} title="Making Waves companion app, interactive Figma prototype" poster={img('midfi.webp')} caption="The companion app as an interactive prototype. It may ask you to sign in to Figma."/>
    </Section>

    <Ending
      result={<>A bracelet that detects a wave, buzzes on a match and grows a pet, and an app that keeps the friendship going.</>}
      numbers={[
        {value: '6', label: 'interviews'},
        {value: '3', label: 'test participants'},
        {value: '4', label: 'changes from testing'},
        {value: '20', label: 'weeks, start to finish'},
      ]}
      gains={[
        {icon: 'flag', title: 'Leading a team', body: 'For 20 weeks I set the schedule, split the roles and ran every meeting for a team of three.'},
        {icon: 'chip', title: 'Hardware from zero', body: 'Soldering, wiring and Arduino were all new to me. Getting the bracelet working is the part I am proudest of.'},
        {icon: 'loop', title: 'Test the gesture early', body: 'We thought the mid-fidelity prototype needed small fixes. Testing showed it needed fundamental ones.'},
      ]}
      next="More 3D-printing iterations on the bracelet, and smoother interactions across the app."
    />

    <NextTrack to="/work/the-voyage" name="The Voyage" line="A film festival identity, from wordmark to mobile app."/>
  </CasePage>
}
