import {CasePage, CaseHeader, Mine, Story, Section, Text, P, Sub, Figure, Gallery, Numbers, Insights, Quote, Points, Flow, Bars, Ranking, Example, Ending, NextTrack} from '../case/parts'
import {StopAnatomy, CodedTranscript} from '../case/diagrams'

/**
 * Bus Stop Satisfaction. A solo study for HCDE 313: field observation, interviews and a survey.
 * Numbers come from her study summary; the interview section comes from her Interview Top Line
 * Report, and every quote there is verbatim from her transcripts. Nothing is invented.
 * The stop drawing places the study's own numbers on a picture of a stop.
 */
const img = (name: string) => `bus-stop/${name}`

export default function BusStop() {
  return <CasePage>
    <CaseHeader
      kicker="HCDE 313 · solo research · 2025"
      title="Bus Stop Satisfaction"
      summary="What makes a place feel safe enough to wait? How lighting, upkeep and reliable information shape comfort, safety and trust at a bus stop."
      facts={[
        {label: 'My role', value: <><Mine>Solo.</Mine> Planned and ran every part of the study.</>},
        {label: 'Methods', value: 'Field observation, semi-structured interviews, online survey'},
        {label: 'Scale', value: '3 sites, 4 interviews, 424 survey responses'},
        {label: 'Recruiting', value: 'Survey shared on Reddit'},
      ]}
    />

    <Figure src={img('observation-1.webp')} alt="Field photograph: a glazed bus shelter at night" caption="Field photograph from one of the night-time stops." width="wide" ratio="21 / 9" focus="50% 60%" eager/>

    <Story beats={[
      {icon: 'clock', label: 'The problem', href: '#question',
        text: 'Riders spend real time waiting at stops that can feel dark, dirty or uncertain.'},
      {icon: 'eye', label: 'What I found', href: '#field',
        text: 'People adapt: they move toward light, avoid dirty seats and keep watching the road.'},
      {icon: 'clipboard', label: 'What I did', href: '#method',
        text: <><Mine>On my own</Mine>, I watched 3 stops, interviewed 4 riders and surveyed 424 people.</>},
      {icon: 'spark', label: 'The result', href: '#result',
        text: '78% named cleanliness or information as the worst part of waiting. Real-time arrivals ranked first.'},
    ]}/>

    <Section n="01" id="question" word="Question" lead="Waiting is part of the trip.">
      <Text>
        <P>A bus stop is where a transit trip starts, and often where it feels least safe. I wanted to go beyond first impressions: what people actually do while they wait, why they do it, and how common those experiences are.</P>
      </Text>
      <Quote>What makes a place feel safe enough to wait?</Quote>
    </Section>

    <Section n="02" id="method" word="Method" lead="Three methods, each answering a different question.">
      <Text>
        <P>I ran a mixed-method study. Each method picked up where the last one stopped: fieldwork showed behaviour, interviews explained it, and the survey checked how widely it held.</P>
      </Text>
      <Flow items={[
        {icon: 'eye', title: 'Field observation', body: <><b>What do people do?</b> Waiting posture, where people stood, how they used the shelter and reacted to conditions, at three different sites.</>},
        {icon: 'mic', title: 'Interviews', body: <><b>Why do they do it?</b> Four semi-structured conversations, 20 to 30 minutes each, about how those behaviours connect to feeling comfortable and safe.</>},
        {icon: 'chart', title: 'Survey', body: <><b>How common is it?</b> 424 responses on which conditions riders see as problems, and which fixes they would put first.</>},
      ]}/>
      <Numbers items={[
        {icon: 'pin', value: '3', label: 'field observation sites'},
        {icon: 'mic', value: '4', label: 'in-depth interviews'},
        {icon: 'clipboard', value: '424', label: 'survey responses'},
      ]}/>
      <Sub>424 voices, reached through Reddit</Sub>
      <Text>
        <P><Mine>Recruiting was my own initiative.</Mine> I shared the Google Forms survey on Reddit, and reaching more than 400 respondents was a milestone for me. It gave the study a much broader base than interviews alone.</P>
        <P>It is an online convenience sample, not a random one, and it included more daytime riders. The results should not be read as every rider’s view.</P>
      </Text>
    </Section>

    <Section n="03" id="field" word="Field" lead="Waiting is a spatial behaviour.">
      <Text>
        <P>Watching people at three stops showed how the built environment shapes waiting. People sometimes avoided the very shelters and seats that were there for them.</P>
      </Text>
      <Gallery images={[
        {src: img('observation-1.webp'), alt: 'Field photograph: a glazed bus shelter at night'},
        {src: img('observation-2.webp'), alt: 'Field photograph: a dark bus shelter seen from the sidewalk'},
        {src: img('observation-3.webp'), alt: 'Field photograph: the sidewalk and rental bicycles near a stop at night'},
      ]} caption="Field photographs at night. They document the night-time setting; they do not show all three sites."/>
      <Points items={[
        {icon: 'sun', title: 'People look for light', body: 'At dim stops, some people moved toward brighter spots or waited outside the shelter.'},
        {icon: 'sparkles', title: 'A shelter is not always usable', body: 'People stood rather than sat, and dirty glass or seats went with avoiding them.'},
        {icon: 'clock', title: 'Uncertainty makes people restless', body: 'When information was missing or a bus was late, people kept looking down the road.'},
      ]}/>
    </Section>

    <Section n="04" id="interviews" word="Interviews" lead="Asking why people wait the way they do.">
      <Text>
        <P>The field notes showed what people did, not why. <Mine>I planned and ran four semi-structured interviews</Mine> with university students and local residents who ride the bus often. Each lasted 20 to 30 minutes, and every question was anchored in a stop the person actually uses, so they could recall real moments rather than opinions.</P>
        <P>Every interview was recorded with consent and kept anonymous, and anyone could skip a question or stop at any time.</P>
      </Text>
      <Sub>Five questions</Sub>
      <Points items={[
        {icon: 'eye', tag: 'Q1', title: 'The space', body: 'What about the physical environment of a stop affects how you feel?'},
        {icon: 'users', tag: 'Q2', title: 'Other people', body: 'How do you navigate the space around others while you wait?'},
        {icon: 'pin', tag: 'Q3', title: 'Where to wait', body: 'What makes you choose one spot over another, or decide to sit or stand?'},
        {icon: 'phone', tag: 'Q4', title: 'The phone', body: 'How does your smartphone shape the wait?'},
        {icon: 'spark', tag: 'Q5', title: 'The best stop', body: 'Which stops felt most comfortable, and what would you change about a typical one?'},
      ]}/>
      <Sub>What they said</Sub>
      <Insights items={[
        {icon: 'sun', title: 'Light decides whether a stop feels safe',
          body: 'All four stressed lighting. At darker stops people looked over their shoulders, took their headphones off, kept away from strangers or left the shelter; P2 and P3 felt safer under streetlights or building lights than inside the stop.',
          quote: 'When the lighting is bright, it’s not scary even when I’m alone.', who: 'P4',
          implies: 'make the stop, and the walk to it, predictably bright.'},
        {icon: 'sparkles', title: 'Dirt reads as nobody is in charge',
          body: 'A dirty bench or piled-up trash was not a cosmetic problem. It meant nobody was looking after the stop, and that felt unsafe, so people moved outside the shelter or to the roadside.',
          quote: 'How can I trust that and use the bench? I don’t want to dirty my clean clothes, right?', who: 'P1',
          implies: 'make care visible: surfaces that stay clean and proof of when they were cleaned.'},
        {icon: 'clock', title: 'Wrong arrival times hurt more than waiting',
          body: 'All four rated accurate arrival times as highly important. P1 and P2 checked their phones again and again, not out of boredom, but to keep the uncertainty down.',
          quote: 'That vague uncertainty of not knowing when the bus will actually arrive made the wait quite uncomfortable.', who: 'P1',
          implies: 'show arrivals people can trust, with a reason when a bus is late.'},
      ]}/>
      <Quote who="P2, on waiting at night">It’s no longer about “waiting”—it starts to feel like something I have to “endure.”</Quote>
      <Sub>How I analysed them</Sub>
      <Text>
        <P>I coded every transcript line by line: each phrase that showed a behaviour, a feeling or a cause got a code. Grouping the codes across all four transcripts gave the three themes above.</P>
      </Text>
      <Example tag="From my report" title="One line of a transcript, coded" caption="Participant 1’s words, verbatim, with the codes I gave them.">
        <CodedTranscript/>
      </Example>
    </Section>

    <Section n="05" id="survey" word="Survey" lead="Cleanliness and information led the concerns.">
      <Numbers items={[
        {value: '78%', label: 'named cleanliness or information accuracy as the most uncomfortable part of a stop (41% + 37%)'},
      ]}/>
      <Bars icon="alert" title="The most uncomfortable part of a bus stop" unit="%" max={45} items={[
        {label: 'Cleanliness and upkeep', value: 41},
        {label: 'Information accuracy', value: 37},
        {label: 'Lighting', value: 12},
        {label: 'Other', value: 10},
      ]} caption="Percent of respondents, from the survey summary."/>
      <Sub>Conditions change how people wait</Sub>
      <Bars icon="sun" title="When the stop feels dark" max={160} items={[
        {label: 'Stay inside the shelter', value: 140},
        {label: 'Move to a brighter area', value: 95},
        {label: 'Stand closer to others', value: 75},
        {label: 'Avoid stops at night', value: 64},
        {label: 'Not applicable', value: 50},
      ]} caption="Respondent counts (n = 424)."/>
      <Bars icon="sparkles" title="When the stop looks dirty" max={330} items={[
        {label: 'Stand away from surfaces', value: 294},
        {label: 'Avoid the bench', value: 288},
        {label: 'Sit only if necessary', value: 129},
      ]} caption="Counts from a multiple-choice question. Answers overlap, so they do not add up to separate people."/>
      <Sub>What riders would fix first</Sub>
      <Ranking title="Ranked improvements (mean rank, 1 = highest priority)" caption="Riders ranked three options. A lower score means a higher priority." items={[
        {icon: 'clock', label: 'Real-time arrival information', value: '1.89'},
        {icon: 'sparkles', label: 'Cleanliness and upkeep', value: '2.01'},
        {icon: 'sun', label: 'Better lighting', value: '2.18'},
      ]}/>
    </Section>

    <Section n="06" id="synthesis" word="Synthesis" lead="Three things support trust while waiting.">
      <Example title="Where the concerns sit at a stop" caption="A drawing made for this page. The numbers are the survey’s own.">
        <StopAnatomy/>
      </Example>
      <Points items={[
        {icon: 'sun', tag: 'Direction 01', title: 'Improve visibility', body: <><p><b>Evidence:</b> darkness changes where riders choose to wait.</p><p><b>Direction:</b> diffused LED light across the shelter roof to remove blind spots, low lights along the approach path, and sensors that keep brightness steady at night and in rain.</p></>},
        {icon: 'sparkles', tag: 'Direction 02', title: 'Make upkeep visible', body: <><p><b>Evidence:</b> dirty surfaces and shelters make them less usable.</p><p><b>Direction:</b> perforated metal benches that shed water and dirt, trash cans at both ends of the stop, and a panel that shows when the stop was last cleaned.</p></>},
        {icon: 'clock', tag: 'Direction 03', title: 'Make arrivals predictable', body: <><p><b>Evidence:</b> accurate information was the top-ranked improvement.</p><p><b>Direction:</b> real-time arrival displays at the stop, fed by the same data as the apps, with the reason for a delay, such as “5 minutes late, traffic”.</p></>},
      ]}/>
      <Sub>Two rankings, both true</Sub>
      <Text>
        <P>After the interviews I put lighting first, because it changes how safe a stop feels and is quick and cheap to fix. The survey then asked riders directly, and they put real-time arrival information first. One ranking weighs impact against cost; the other is what riders want most. Holding both is what the mixed method was for.</P>
        <P>These are research recommendations, not built or tested interventions.</P>
      </Text>
    </Section>

    <Ending
      result={<>Riders care most about clean stops and arrival times they can trust. Real-time information ranked as the first thing to fix.</>}
      numbers={[
        {value: '424', label: 'survey responses'},
        {value: '4', label: 'interviews'},
        {value: '3', label: 'sites observed'},
        {value: '78%', label: 'named upkeep or information'},
      ]}
      gains={[
        {icon: 'layers', title: 'Methods answer different questions', body: '“Fieldwork showed me the behaviours. Interviews helped me understand why. Survey research helped me assess patterns at scale.”'},
        {icon: 'users', title: 'Recruiting at scale', body: 'Reaching more than 400 people through Reddit was a milestone, and a lesson in finding participants myself.'},
        {icon: 'mic', title: 'Interviews run deeper than planned', body: 'Participants described their waits in far more detail than I expected. Next time I will word my questions more neutrally.'},
        {icon: 'scale', title: 'Knowing the limits', body: 'A convenience sample with more daytime riders tells me where the findings stop, and who I still need to hear from.'},
      ]}
      next="Include more diverse riders, such as disabled riders and people whose sense of safety differs by gender or travel conditions, and separate problems with the stop itself from problems with service reliability."
    />

    <NextTrack to="/lab" name="Prototyping Lab" line="Six ways of making, from circuits to film."/>
  </CasePage>
}
