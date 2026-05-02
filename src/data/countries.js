export const COUNTRIES = {
  india: {
    name: 'India',
    flag: '🇮🇳',
    theme: {
      primary: 'text-orange-500',
      accent: 'bg-orange-500/10',
      border: 'border-orange-500/20',
      glow: 'shadow-orange-500/20'
    },
    system: 'Parliamentary FPTP',
    authority: 'Election Commission of India (ECI)',
    keyFeature: 'EVM/VVPAT Excellence',
    mapCenter: [20.5937, 78.9629],
    zoom: 4,
    markers: [
      { id: 1, pos: [28.6139, 77.2090], name: 'New Delhi', fact: 'The counting of votes for the world\'s largest democracy happens here.' },
      { id: 2, pos: [19.0760, 72.8777], name: 'Mumbai', fact: 'Voters here represent India\'s financial heart.' },
      { id: 3, pos: [13.0827, 80.2707], name: 'Chennai', fact: 'One of the first regions to pilot EVMs back in 1982.' }
    ],
    stages: [
      { 
        id: 'enrollment', 
        title: 'Voter Enrollment', 
        vibe: 'The Guest List', 
        description: 'Fill Form 6 to get on the Electoral Roll.',
        detailed: 'Voter enrollment is the process of getting your name registered in the electoral roll. Without this, even with a Voter ID card, you cannot cast your vote. It is a continuous process except when elections are announced.'
      },
      { 
        id: 'notification', 
        title: 'Gazette Notification', 
        vibe: 'The Official Start', 
        description: 'The formal call to election.',
        detailed: 'The Gazette Notification is the official document that formally sets the election process in motion. It specifies the dates for nominations, polling, and results.'
      },
      { 
        id: 'nominations', 
        title: 'Nominations & Scrutiny', 
        vibe: 'The Contenders', 
        description: 'Candidates file papers and RO verifies them.',
        detailed: 'Candidates file their nomination papers with the Returning Officer (RO). These are then scrutinized for validity. Candidates can also withdraw their names within a specific window.'
      },
      { 
        id: 'mcc', 
        title: 'Model Code of Conduct', 
        vibe: 'The Rules of the Game', 
        description: 'No new projects, no misuse of government machinery.',
        detailed: 'The MCC is a set of guidelines issued by the ECI for conduct of political parties and candidates during elections. It kicks in the moment elections are announced to ensure a level playing field.'
      },
      { 
        id: 'polling', 
        title: 'Polling Day', 
        vibe: 'Blue Button Moment', 
        description: 'Voters press the blue button on the EVM.',
        detailed: 'On polling day, voters go to designated booths. The process involves identity verification, marking with indelible ink, and pressing the button on the Electronic Voting Machine (EVM) and verifying the VVPAT slip.'
      },
      { 
        id: 'counting', 
        title: 'Strong Room & Counting', 
        vibe: 'The Grand Reveal', 
        description: 'EVMs are secured and counted overseen by RO.',
        detailed: 'EVMs are stored in highly secure Strong Rooms. On counting day, votes are tabulated in multiple rounds under the supervision of the Returning Officer and Election Observers.'
      },
      { 
        id: 'results', 
        title: 'Declaration of Results', 
        vibe: 'Final Certification', 
        description: 'Official results are announced and certified.',
        detailed: 'After counting is completed, the RO certifies the results. This leads to the formation of the new government. The process must be completed by the mandated date.'
      }
    ]
  },
  usa: {
    name: 'USA',
    flag: '🇺🇸',
    theme: {
      primary: 'text-blue-500',
      accent: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      glow: 'shadow-blue-500/20'
    },
    system: 'Federal / Electoral College',
    authority: 'Decentralized State Laws',
    mapCenter: [37.0902, -95.7129],
    zoom: 3,
    markers: [
      { id: 1, pos: [38.9072, -77.0369], name: 'Washington D.C.', fact: 'The city where the Electoral College votes are formally counted.' },
      { id: 2, pos: [34.0522, -118.2437], name: 'Los Angeles', fact: 'California carries the most electoral votes (54).' }
    ],
    stages: [
      { 
        id: 'registration', 
        title: 'Voter Registration', 
        vibe: 'Check Your Status', 
        description: 'Rules vary by state; some have same-day registration.',
        detailed: 'Registration is required in almost all states. The process and deadlines vary significantly between states like Oregon (automatic) and others (up to 30 days before).'
      },
      { 
        id: 'primaries', 
        title: 'Primaries & Caucuses', 
        vibe: 'The Party Filter', 
        description: 'Parties choose their nominees state by state.',
        detailed: 'Each state holds either a primary election or a caucus to determine which candidate will receive the state\'s delegates at the national convention.'
      },
      { 
        id: 'conventions', 
        title: 'National Conventions', 
        vibe: 'The Pep Rally', 
        description: 'Formal crowning of the Presidential candidate.',
        detailed: 'Delegates from all states meet to officially nominate their party\'s candidate for President and Vice President, and to approve the party platform.'
      },
      { 
        id: 'debates', 
        title: 'General Election Debates', 
        vibe: 'The Showdown', 
        description: 'Candidates argue policy on national TV.',
        detailed: 'The major candidates participate in televised debates, typically three for President and one for Vice President, organized by a non-partisan commission.'
      },
      { 
        id: 'polling', 
        title: 'Election Day', 
        vibe: 'First Tuesday', 
        description: 'Popular vote determines state electors.',
        detailed: 'Voters cast their ballots on the Tuesday after the first Monday in November. While it looks like a direct vote, it actually determines the slate of electors.'
      },
      { 
        id: 'electoral', 
        title: 'Electoral College', 
        vibe: 'The Real Math', 
        description: '538 electors formally choose the President.',
        detailed: 'Electors meet in their respective states in December to cast their votes. A candidate needs 270 out of 538 electoral votes to win.'
      },
      { 
        id: 'inauguration', 
        title: 'Inauguration', 
        vibe: 'The Swearing In', 
        description: 'The new term begins on January 20th.',
        detailed: 'The President-elect takes the oath of office at the U.S. Capitol, marking the peaceful transition of power.'
      }
    ]
  },
  uk: {
    name: 'UK',
    flag: '🇬🇧',
    theme: {
      primary: 'text-red-500',
      accent: 'bg-red-500/10',
      border: 'border-red-500/20',
      glow: 'shadow-red-500/20'
    },
    system: 'Parliamentary FPTP',
    authority: 'The Electoral Commission',
    mapCenter: [55.3781, -3.4360],
    zoom: 5,
    markers: [
      { id: 1, pos: [51.5074, -0.1278], name: 'London', fact: 'Home to the Houses of Parliament where the PM is appointed.' }
    ],
    stages: [
      { 
        id: 'registration', 
        title: 'Voter Registration', 
        vibe: 'Get on the List', 
        description: 'Register online or by post to join the register.',
        detailed: 'You must be on the electoral register to vote. In the UK, you can register to vote online. There are deadlines depending on when the election is called.'
      },
      { 
        id: 'dissolution', 
        title: 'Dissolution of Parliament', 
        vibe: 'Wiping the Slate', 
        description: 'The King formally ends the current Parliament.',
        detailed: 'Parliament is dissolved 25 working days before a general election. All seats in the House of Commons become vacant.'
      },
      { 
        id: 'purdah', 
        title: 'Purdah Period', 
        vibe: 'The Quiet Time', 
        description: 'Civil servants must stay neutral during campaigning.',
        detailed: 'Purdah is the pre-election period in the UK where government departments and civil servants are restricted from making announcements that could influence the election.'
      },
      { 
        id: 'campaign', 
        title: 'Campaigning', 
        vibe: 'The Hustings', 
        description: 'Short, intense period of local campaigning.',
        detailed: 'Candidates and parties campaign across the country. Spending is strictly limited and monitored by the Electoral Commission.'
      },
      { 
        id: 'polling', 
        title: 'Polling Day', 
        vibe: 'Thursday Tradition', 
        description: 'Voting in person, by post, or by proxy.',
        detailed: 'Elections are traditionally held on a Thursday. Polls are open from 7am to 10pm. Ballots are paper-based and marked with an X.'
      },
      { 
        id: 'counting', 
        title: 'The Count', 
        vibe: 'The Overnight Result', 
        description: 'Counting starts immediately after polls close.',
        detailed: 'Votes are counted by hand in each constituency immediately after the polls close. Results are usually announced throughout the night and early morning.'
      },
      { 
        id: 'appointment', 
        title: 'Appointing a PM', 
        vibe: 'The Audience', 
        description: 'The Monarch invites the leader to form a govt.',
        detailed: 'The leader of the party with the most seats is invited by the Monarch to Buckingham Palace to form a government and become Prime Minister.'
      }
    ]
  }
};
