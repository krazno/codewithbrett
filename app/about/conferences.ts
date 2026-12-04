export type Engagement = {
  date: string;
  event: string;
  session?: string;
  status: string;
  source?: { href: string; label: string };
};

export const conferenceGroups: { period: string; engagements: Engagement[] }[] = [
  {
    period: "2013–2017",
    engagements: [
      {
        date: "April 23–24, 2013",
        event: "Sigma Xi Student Research Exhibit, UMass Dartmouth",
        session: "iHANDs research poster",
        status: "Co-author and poster contributor",
        source: {
          href: "https://www.umassd.edu/media/umassdartmouth/profiles/nursing/KristenSetharesCV.pdf#page=25",
          label: "University research record",
        },
      },
      {
        date: "November 17–20, 2013",
        event: "Web Intelligence Conference, Atlanta",
        session: "Early iHANDs research",
        status: "Co-authored work, speaking role unconfirmed",
        source: {
          href: "https://www.umassd.edu/media/umassdartmouth/profiles/nursing/KristenSetharesCV.pdf#page=24",
          label: "University research record",
        },
      },
      {
        date: "August 11–14, 2014",
        event: "IEEE/WIC/ACM Web Intelligence and Intelligent Agent Technologies, Warsaw",
        session: "iHANDs: Intelligent Health Advising and Decision-Support Agent",
        status: "Co-authored proceedings paper",
        source: { href: "https://dblp.org/rec/conf/webi/HannanZS14.html", label: "Proceedings record" },
      },
      {
        date: "2014",
        event: "World Maker Faire, New York",
        status: "Historical portfolio record, role unconfirmed",
      },
      {
        date: "2014",
        event: "NuVu, Cambridge",
        status: "Historical workshop record, role unconfirmed",
      },
      {
        date: "2014",
        event: "Medfield Digital Learning Day",
        session: "Maker movement",
        status: "Historical workshop record, role unconfirmed",
      },
      {
        date: "2014",
        event: "Digital marketing professional development",
        status: "Historical workshop record, organizer and role unconfirmed",
      },
      {
        date: "2015",
        event: "MassCUE",
        status: "Historical portfolio record, session and role unconfirmed",
      },
      {
        date: "2015",
        event: "Newton Schools workshop",
        status: "Historical workshop record, role unconfirmed",
      },
      {
        date: "2015",
        event: "Building Mobile Apps: PreK to Eighth Grade",
        status: "Historical workshop record, role unconfirmed",
      },
      {
        date: "2016",
        event: "Future of Education Technology Conference",
        status: "Historical portfolio record, role unconfirmed",
      },
      {
        date: "2017",
        event: "ISTE National Conference",
        status: "Historical portfolio record, role unconfirmed",
      },
      {
        date: "2017",
        event: "Florida Council of Independent Schools convention",
        status: "Earlier portfolio entry, separate appearance unconfirmed",
      },
      {
        date: "2017 onward",
        event: "FIRST LEGO League competitions",
        status: "Robotics coaching and team participation",
        source: { href: "https://centneracademy.com/robotics", label: "Later Centner team and coaching record" },
      },
    ],
  },
  {
    period: "2018–2023",
    engagements: [
      {
        date: "July 26, 2018",
        event: "Scratch@MIT, Cambridge",
        session: "Makey Makey & Scratch",
        status: "Listed poster contributor",
        source: { href: "https://en.scratch-wiki.info/wiki/Scratch@MIT_2018", label: "Scratch@MIT program" },
      },
      {
        date: "November 15, 2018",
        event: "Florida Council of Independent Schools convention, Jacksonville",
        session: "Physical Computing: Promoting Movement with Virtual Technologies and Scratch",
        status: "Listed with Denise Spirou",
        source: {
          href: "https://www.fcis.org/uploaded/WORKSHOPS/2018_Convention/FCIS_Convention_Program_2018.pdf#page=13",
          label: "2018 printed program",
        },
      },
      {
        date: "November 8, 2019",
        event: "Florida Council of Independent Schools convention, Orlando",
        session: "Physical Computing: Promoting Movement with Virtual Technologies and Scratch",
        status: "Listed with Denise Spirou",
        source: {
          href: "https://resources.finalsite.net/images/v1565725940/fcis/mfm5p4tq0wyqbvxgkp2p/FCISConventionProgram2019_2.pdf#page=44",
          label: "2019 printed program",
        },
      },
      {
        date: "2019",
        event: "NASA Kennedy Space Center",
        session: "Maker Space Design in K–12: Equipment, Projects, Stations, Implementation & Inspiration",
        status: "Historical workshop record, role unconfirmed",
      },
      {
        date: "2019",
        event: "Astronauts Memorial Foundation",
        session: "Computational Science Exploration",
        status: "Historical workshop record, role unconfirmed",
      },
      {
        date: "January 29, 2020",
        event: "Florida Council of Independent Schools professional development",
        session: "The Role of School Leadership in Mitigating Cybersecurity Risk",
        status: "Workshop registration",
      },
      {
        date: "2022",
        event: "ISTE",
        session: "Eco-friendly Scratch Games from Recycled Materials",
        status: "Historical session record, delivery unconfirmed",
      },
      {
        date: "June 25–28, 2023",
        event: "ISTE Live, Philadelphia",
        session: "Educator Voices Lightning Talk",
        status: "Selected, then withdrawn",
        source: {
          href: "https://conference.iste.org/2023/program/search/detail_session.php?id=116611025",
          label: "Event program entry",
        },
      },
      {
        date: "June 25–28, 2023",
        event: "ISTE Live, Philadelphia",
        session: "ISTE Ignite session",
        status: "Selected, then withdrawn",
        source: {
          href: "https://conference.iste.org/2023/program/search/detail_session.php?id=116605043",
          label: "Event program entry",
        },
      },
      {
        date: "July 2023",
        event: "Amazon Future Engineer cohort kickoff, Seattle",
        status: "Teacher Ambassador cohort participant",
        source: { href: "https://www.seattleschools.org/news/amazon-ambassadors/", label: "Cohort kickoff coverage" },
      },
    ],
  },
  {
    period: "2024–2026",
    engagements: [
      {
        date: "2024",
        event: "Future of Education Technology Conference",
        session: "LEGO Education Ambassador invitation",
        status: "Invited, attendance unconfirmed",
      },
      {
        date: "2024",
        event: "South Florida FIRST Coach Chat",
        status: "Invited, delivery unconfirmed",
      },
      {
        date: "April 18, 2025",
        event: "FIRST Championship",
        session: "Building Beyond Bricks: CAD Designs and Scratch Programming for Robotics",
        status: "Listed with Peter Valastro",
        source: {
          href: "https://www.chiefdelphi.com/uploads/short-url/cqTeEVySrjxrGcfbmIhXXCbKvc2.pdf#page=7",
          label: "FIRST Championship program",
        },
      },
      {
        date: "January 12, 2026",
        event: "Future of Education Technology Conference",
        session: "MagicSchool educator session",
        status: "Invited, delivery unconfirmed",
      },
    ],
  },
  {
    period: "2027",
    engagements: [
      {
        date: "January 14–15",
        event: "Hi, AI! Virtual Conference",
        session: "From Entry Tickets to Teacher-Built AI Learning Tools",
        status: "Accepted",
        source: { href: "https://www.ltcillinois.org/hiai/schedule/", label: "Conference schedule" },
      },
      {
        date: "January 20",
        event: "American Library Association Core webinar",
        session: "The One-Page Technology Handoff",
        status: "Invited",
      },
      {
        date: "January 22",
        event: "Florida State College at Jacksonville Math Conference",
        session: "A Smooth Graph Is Not Enough: Checking Mathematical Models",
        status: "Accepted",
        source: {
          href: "https://training.fscj.edu/resources/atl/academy-events/math-conference/math-conference-call-for-proposals",
          label: "Florida State College at Jacksonville conference information",
        },
      },
      {
        date: "January 27",
        event: "Association for Distance Education and Independent Learning",
        session: "Professional development webinar",
        status: "Invited, date tentative",
      },
      {
        date: "January 27–29",
        event: "National Network of Schools in Partnership Annual Conference",
        session: "Before We Build: Designing Student Technology Projects With Communities",
        status: "Accepted",
        source: { href: "https://www.closeup.org/nnsp-annual-conference-registration-2027/", label: "Conference site" },
      },
      {
        date: "February 3–5",
        event: "Global Society of Online Literacy Educators Annual Conference",
        session: "Beyond AI Detection: Teaching Ownership, Verification, and Voice",
        status: "Accepted",
        source: { href: "https://gsole.org/2027-conference-home", label: "Conference site" },
      },
      {
        date: "February 4",
        event: "Colorado Library Consortium Virtual Winter Workshop",
        session: "Branching Stories on Paper: A Teen Coding Micro-Lab",
        status: "Scheduled",
        source: {
          href: "https://www.clicweb.org/wp-content/uploads/2026/11/2027-VWW-Thursday-Descriptions.pdf#page=3",
          label: "Published session description",
        },
      },
      {
        date: "February 5–7",
        event: "EduCon 2027",
        session: "What Should Students Still Own in the Age of AI?",
        status: "Accepted",
        source: { href: "https://2027.educon.org/", label: "Conference site" },
      },
      {
        date: "February 9–10",
        event: "National Association for Gifted Children Teachers Summit",
        session: "Teacher-Built Microinteractives: Make Mathematical Thinking Visible",
        status: "Accepted",
        source: { href: "https://www.nagc.org/teachers-summit", label: "Summit information" },
      },
      {
        date: "March 15",
        event: "NJECC Statewide Educational Technology Conference",
        status: "Accepted for the virtual conference",
        source: { href: "https://njecc.org/2027conference/", label: "Conference site" },
      },
      {
        date: "March 16",
        event: "SITE 2027, Nashville",
        session: "Before AI Takes Action: Teaching Permission, Approval, and Recovery",
        status: "Accepted",
        source: { href: "https://site.aace.org/conf/", label: "Conference site" },
      },
      {
        date: "March 17",
        event: "SITE 2027, Nashville",
        session: "After AI Help: Designing Transfer Checks for Independent Student Learning",
        status: "Accepted",
      },
      {
        date: "March 17",
        event: "SITE 2027, Nashville",
        session: "Public Data, Real People: Student Projects Communities Can Use",
        status: "Accepted",
      },
      {
        date: "March 31",
        event: "Texas Distance Learning Association Virtual Conference",
        session: "Who Owns the Thinking? Designing AI-Supported Digital Learning",
        status: "Shortlisted",
        source: { href: "https://www.txdla.org/virtual-conference/", label: "Virtual conference site" },
      },
      {
        date: "March 31",
        event: "Texas Distance Learning Association Virtual Conference",
        session: "Same Rigor, Less Bandwidth: Designing Digital Lessons That Work Offline",
        status: "Shortlisted",
      },
      {
        date: "April 9–11",
        event: "International Conference on Computer Science and Technologies in Education",
        session: "Making Computational Reasoning Visible Through Test Design in AI-Assisted Programming",
        status: "Accepted for online presentation",
        source: { href: "https://www.cste.net/", label: "Conference site" },
      },
      {
        date: "April 27–28",
        event: "CCE Finland International Symposium on Creative Education",
        session: "Make, Test, Explain: Low-Cost Creative Environments for Computational Thinking",
        status: "Accepted for online presentation",
        source: { href: "https://www.ccefinland.org/14th-symposium", label: "Symposium site" },
      },
    ],
  },
];
