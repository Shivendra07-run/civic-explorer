export const STAGES = [
  {
    id: 'enrollment',
    title: { en: 'Voter Enrollment', hi: 'मतदाता पंजीकरण' },
    icon: 'Fingerprint',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    description: {
      en: 'Check your name in the Electoral Roll. Your EPIC (Voter ID) is your key to democracy.',
      hi: 'मतदाता सूची में अपना नाम जांचें। आपका EPIC (वोटर आईडी) लोकतंत्र की कुंजी है।'
    }
  },
  {
    id: 'gazette',
    title: { en: 'Gazette Notification', hi: 'राजपत्र अधिसूचना' },
    icon: 'FileText',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
    description: {
      en: 'The official start. The President/Governor formally calls upon constituencies to elect members.',
      hi: 'आधिकारिक शुरुआत। राष्ट्रपति/राज्यपाल औपचारिक रूप से निर्वाचन क्षेत्रों को सदस्य चुनने के लिए कहते हैं।'
    }
  },
  {
    id: 'nominations',
    title: { en: 'Nominations & Scrutiny', hi: 'नामांकन और जांच' },
    icon: 'CheckCircle2',
    color: 'text-amber-400',
    bg: 'bg-amber-400/10',
    description: {
      en: 'Candidates file papers. The Returning Officer (RO) strictly verifies them for validity.',
      hi: 'उम्मीदवार पर्चा दाखिल करते हैं। रिटर्निंग ऑफिसर (RO) वैधता के लिए उनकी सख्ती से जांच करते हैं।'
    }
  },
  {
    id: 'mcc',
    title: { en: 'Model Code of Conduct', hi: 'आदर्श आचार संहिता' },
    icon: 'ShieldAlert',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    description: {
      en: 'Rules kick in! No new govt projects. Level playing field for all candidates.',
      hi: 'नियम लागू! कोई नई सरकारी परियोजना नहीं। सभी उम्मीदवारों के लिए समान अवसर।'
    }
  },
  {
    id: 'polling',
    title: { en: 'Polling Day (EVM/VVPAT)', hi: 'मतदान का दिन (EVM/VVPAT)' },
    icon: 'Box',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10',
    description: {
      en: 'Press the blue button on Balloting Unit. Verify your VVPAT slip for 7 seconds. Get the indelible ink mark.',
      hi: 'बैलेटिंग यूनिट पर नीला बटन दबाएं। 7 सेकंड के लिए अपनी VVPAT पर्ची सत्यापित करें। अमिट स्याही का निशान प्राप्त करें।'
    }
  },
  {
    id: 'counting',
    title: { en: 'Strong Room & Counting', hi: 'स्ट्रॉन्ग रूम और मतगणना' },
    icon: 'Lock',
    color: 'text-indigo-400',
    bg: 'bg-indigo-400/10',
    description: {
      en: 'EVMs secured in Strong Rooms under 3‑tier security. Multi‑round counting overseen by RO and Observers.',
      hi: 'EVM को 3‑स्तरीय सुरक्षा के तहत स्ट्रॉन्ग रूम में सुरक्षित रखा गया। RO और पर्यवेक्षकों की देखरेख में कई दौर की मतगणना।'
    }
  },
  {
    id: 'results',
    title: { en: 'Declaration of Results', hi: 'परिणामों की घोषणा' },
    icon: 'Database',
    color: 'text-teal-400',
    bg: 'bg-teal-400/10',
    description: {
      en: 'Final certification by the Returning Officer. Election completed before the mandated date.',
      hi: 'रिटर्निंग ऑफिसर द्वारा अंतिम प्रमाणीकरण। अनिवार्य तिथि से पहले चुनाव संपन्न।'
    }
  }
];

export default STAGES;
