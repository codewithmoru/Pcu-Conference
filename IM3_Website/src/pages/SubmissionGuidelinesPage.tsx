import QrCodeFrame from '@/components/QrCodeFrame';

export default function SubmissionGuidelinesPage() {
    const guidelines = [
      {
        title: 'Original Research',
        description:
          'Authors are invited to submit full-length original research papers aligned with the technical tracks of IM3-2027.',
        icon: 'document',
      },
      {
        title: 'Double-Blind Peer Review',
        description:
          'The proposed review process follows a double-blind peer review system.',
        icon: 'users',
      },
      {
        title: 'Independent Review',
        description:
          'A proposed minimum of three independent reviewers per paper.',
        icon: 'check',
      },
      {
        title: 'Research Integrity',
        description:
          'Papers will undergo plagiarism and similarity screening.',
        icon: 'shield',
      },
      {
        title: 'Quality Control',
        description:
          'Quality control by track chairs and the Technical Program Committee.',
        icon: 'layers',
      },
      {
        title: 'Acceptance Criteria',
        description:
          'Acceptance will be based on research quality and review outcomes.',
        icon: 'award',
      },
    ];
  
    const tracks = [
      {
        id: 'A',
        icon: 'brain',
        title: 'Artificial Intelligence, Machine Learning & Data Science',
        description:
          'AI/ML, Generative AI, Data Analytics, Computer Vision, NLP, Explainable AI, Trustworthy AI, Computational Intelligence, Intelligent Decision Systems.',
      },
      {
        id: 'B',
        icon: 'shield',
        title: 'Cybersecurity, Blockchain & Digital Trust',
        description:
          'Cybersecurity, Network Security, Digital Identity, Blockchain, Distributed Ledgers, Privacy-Preserving Computing, Secure Systems, Digital Forensics.',
      },
      {
        id: 'C',
        icon: 'heart',
        title: 'Allied Health & Pharmaceutical Sciences',
        description:
          'Digital Health, Clinical Intelligence, Pharmaceutical Sciences, Biomedical Analytics, Drug Discovery, Health Informatics, AI-enabled Healthcare.',
      },
      {
        id: 'D',
        icon: 'cpu',
        title: 'Embedded Intelligent Systems',
        description:
          'Embedded Systems, IoT, Cyber-Physical Systems, Edge Intelligence, Sensors, Robotics, Automation, Communication, Smart Devices.',
      },
      {
        id: 'E',
        icon: 'leaf',
        title: 'Sustainable Ecosystems & Green Initiatives',
        description:
          'Climate-Resilient Systems, Renewable Energy, Circular Economy, Waste Management, Green Computing, Environmental Monitoring, Sustainable Infrastructure.',
      },
      {
        id: 'F',
        icon: 'atom',
        title: 'Materials, Nanotechnology, Semiconductor & Quantum Technologies',
        description:
          'Advanced and Smart Materials, Nanoscience, Semiconductor Technologies, Quantum Materials/Computing, Characterization, Devices, Materials Informatics.',
      },
      {
        id: 'G',
        icon: 'factory',
        title: 'Industry 5.0, Smart Manufacturing & Digital Twins',
        description:
          'Human-Centric Manufacturing, Digital Twins, Smart Factories, Industrial AI, Predictive Maintenance, Supply Chains, Robotics, Resilient Production Systems.',
      },
      {
        id: 'H',
        icon: 'network',
        title: 'Interdisciplinary Frontiers: Social Sciences, Management & Agricultural Technologies',
        description:
          'Technology-Enabled Management, Fintech, Education, Social Innovation, Agri-Tech, Smart Farming, Supply Chains, Public Systems, Multidisciplinary Applications.',
      },
      {
        id: 'I',
        icon: 'cloud',
        title: 'Cloud Computing',
        description:
          'Cloud Infrastructure, Edge Computing, Cloud Security, Big Data on Cloud, Serverless Computing, Cloud-Native Applications, Scalable Architectures.',
      },
    ];
  
    const dates = [
      {
        day: '15',
        month: 'JAN 2027',
        title: 'Call for Papers',
      },
      {
        day: '20',
        month: 'FEB 2027',
        title: 'Paper Submission Deadline',
      },
      {
        day: '15',
        month: 'MAR 2027',
        title: 'Notification of Acceptance',
      },
      {
        day: '25',
        month: 'MAR 2027',
        title: 'Camera-Ready Paper',
      },
      {
        day: '31',
        month: 'MAR 2027',
        title: 'Author Registration with Payment',
      },
      {
        day: '20',
        month: 'APR 2027',
        title: 'Final Program Agenda',
      },
      {
        day: '6–8',
        month: 'MAY 2027',
        title: 'Conference Dates',
      },
    ];
  
    const iconPaths: Record<string, string> = {
      document:
        'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h8',
      users:
        'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M22 21v-2a4 4 0 0 0-3-4 M16 3a4 4 0 0 1 0 8',
      check:
        'M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
      shield:
        'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11 M9 12l2 2 4-4',
      layers:
        'M12 2L2 7l10 5 10-5-10-5z M2 12l10 5 10-5 M2 17l10 5 10-5',
      award:
        'M12 2a7 7 0 1 0 0 14 7 7 0 0 0 0-14 M8 15l-2 7 6-3 6 3-2-7',
      brain:
        'M12 5a3 3 0 0 0-6-1 4 4 0 0 0-3 7 4 4 0 0 0 2 7 3 3 0 0 0 7 1V5z M12 5a3 3 0 0 1 6-1 4 4 0 0 1 3 7 4 4 0 0 1-2 7 3 3 0 0 1-7 1 M6 9h3 M15 9h3 M7 15h2 M15 15h2',
      heart:
        'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z M4 12h4l2-4 3 8 2-4h5',
      cpu:
        'M6 6h12v12H6z M9 9h6v6H9z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4',
      leaf:
        'M20 4C9 3 3 9 5 16c2 6 13 5 15-12z M3 21L15 9',
      atom:
        'M12 2v20 M2 12h20 M5 5l14 14 M19 5L5 19 M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
      factory:
        'M3 22V10l6 4V9l6 4V3h5l2 19H3z M7 18h2 M12 18h2 M17 18h2',
      network:
        'M9 2h6v6H9z M2 16h6v6H2z M16 16h6v6h-6z M12 8v4 M5 16v-4h14v4',
      calendar:
        'M3 5h18v16H3z M16 2v6 M8 2v6 M3 10h18 M8 15h2 M14 15h2',
      globe:
        'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20 M12 2a15 15 0 0 1 0 20 M12 2a15 15 0 0 0 0 20',
      book:
        'M12 7C9 3 5 3 2 4v16c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 3z M12 7v15',
      cloud:
        'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 0 1 0 9z M12 13v6 M9 16l3-3 3 3'
    };
  
    const Icon = ({
      name,
      size = 26,
    }: {
      name: string;
      size?: number;
    }) => (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={iconPaths[name] || iconPaths.document} />
      </svg>
    );
  
    return (
      <main
        id="main"
        className="min-h-screen bg-[#faf9f7] text-[#181818]"
      >
        <style>{`
          @keyframes submissionReveal {
            from {
              opacity: 0;
              transform: translateY(18px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
  
          .submission-reveal {
            animation: submissionReveal 0.65s ease-out both;
          }
  
          .submission-card {
            transition:
              transform 0.3s ease,
              box-shadow 0.3s ease,
              border-color 0.3s ease;
          }
  
          .submission-card:hover {
            transform: translateY(-5px);
            border-color: #8b2635;
            box-shadow: 0 15px 35px rgba(90, 20, 30, 0.08);
          }
  
          .submission-icon {
            transition: background 0.3s ease,
                        color 0.3s ease,
                        transform 0.3s ease;
          }
  
          .submission-card:hover .submission-icon {
            background: #861f2c;
            color: white;
            transform: scale(1.06);
          }
  
          @media (prefers-reduced-motion: reduce) {
            .submission-reveal {
              animation: none;
            }
  
            .submission-card,
            .submission-icon {
              transition: none;
            }
  
            .submission-card:hover {
              transform: none;
            }
          }
        `}</style>
  
        <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-20">
  
          {/* HERO SECTION */}
  
          <div className="relative overflow-hidden border-b border-[#dfd8d4] pb-12 mb-12">
  
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 w-[420px] h-[420px] pointer-events-none opacity-10 hidden md:block"
            >
              <svg
                viewBox="0 0 420 420"
                className="w-full h-full"
              >
                {[50, 90, 130, 170, 205].map((r) => (
                  <circle
                    key={r}
                    cx="210"
                    cy="210"
                    r={r}
                    fill="none"
                    stroke="#861f2c"
                    strokeWidth="1"
                  />
                ))}
  
                <path
                  d="M0 210H420 M210 0V420 M0 0L420 420 M420 0L0 420"
                  stroke="#861f2c"
                  fill="none"
                />
              </svg>
            </div>
  
            <div className="relative z-10 submission-reveal">
  
              <div className="flex items-center gap-3 mb-7">
                <span className="w-8 h-[2px] bg-[#861f2c]" />
  
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#861f2c]">
                  IM3–2027 / For Authors
                </span>
              </div>
  
              <h1 className="text-[clamp(2.7rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
                SUBMISSION
                <span className="block text-[#861f2c]">
                  GUIDELINES.
                </span>
              </h1>
  
              <p className="mt-7 max-w-2xl text-base md:text-lg text-gray-600 leading-relaxed">
                Guidelines for authors submitting research
                papers to the International Master-Mind
                Meet (IM3-2027), Pimpri Chinchwad
                University, Pune.
              </p>
  
              <div className="mt-8 flex flex-wrap gap-3">
  
                <a
                  href="#submission-tracks"
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById('submission-tracks')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-3 rounded-full bg-[#861f2c] text-white text-sm font-semibold hover:bg-[#60131d] transition-colors"
                >
                  Technical Tracks ↓
                </a>
  
                <a
                  href="#submission-dates"
                  onClick={(event) => {
                    event.preventDefault();
                    document
                      .getElementById('submission-dates')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-3 rounded-full border border-[#d9c9c7] text-[#861f2c] text-sm font-semibold hover:bg-[#f3e8e7] transition-colors"
                >
                  Important Dates ↓
                </a>
  
              </div>
            </div>
          </div>
  
          {/* BENTO GRID */}
  
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-16">
  
            <div className="lg:col-span-2 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#8b2635] via-[#701b27] to-[#401017] p-7 md:p-10 text-white">
  
              <div
                aria-hidden="true"
                className="absolute -right-16 -bottom-24 w-72 h-72 rounded-full border border-white/10"
              />
  
              <div
                aria-hidden="true"
                className="absolute -right-8 -bottom-16 w-72 h-72 rounded-full border border-white/10"
              />
  
              <div className="relative z-10">
  
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-7">
                  <Icon name="document" />
                </div>
  
                <p className="text-xs tracking-[0.2em] uppercase text-red-200 mb-3">
                  01 / Author Information
                </p>
  
                <h2 className="text-3xl md:text-4xl font-semibold mb-5 text-white">
                  Paper Submission
                </h2>
  
                <p className="text-red-50 max-w-xl leading-relaxed">
                  Authors are invited to submit full-length
                  original research papers aligned with
                  the technical tracks of IM3-2027.
                </p>
  
                <div className="mt-8 pt-5 border-t border-white/20 flex items-center gap-3">
                  <Icon name="layers" size={20} />
  
                  <span className="text-sm text-red-100">
                    Eight Technical Research Tracks
                  </span>
                </div>
  
              </div>
            </div>
  
            {/* KEY DEADLINE */}
  
            <div className="submission-card border border-[#e2d5d3] bg-[#f5eae9] rounded-2xl p-7 md:p-9 flex flex-col justify-between">
  
              <div className="flex justify-between items-center">
                <span className="text-xs tracking-widest uppercase font-semibold text-[#861f2c]">
                  Key Deadline
                </span>
  
                <span className="text-[#861f2c]">
                  <Icon name="calendar" />
                </span>
              </div>
  
              <div className="my-7">
                <p className="text-7xl md:text-8xl font-semibold tracking-tighter text-[#861f2c] leading-none">
                  20
                </p>
  
                <p className="text-lg tracking-widest font-semibold mt-3">
                  FEBRUARY 2027
                </p>
              </div>
  
              <div className="border-t border-[#dfcecb] pt-5">
                <p className="font-semibold">
                  Paper Submission Deadline
                </p>
  
                <p className="text-xs text-gray-500 mt-2">
                  Tentative schedule
                </p>
              </div>
  
            </div>
          </div>
  
          {/* PAPER SUBMISSION GUIDELINES */}
  
          <div className="mb-16">
  
            <div className="mb-7">
  
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#861f2c] mb-3">
                02 / Submission Requirements
              </p>
  
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Paper Submission Guidelines
              </h2>
  
            </div>
  
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
  
              {guidelines.map((item, index) => (
  
                <article
                  key={item.title}
                  className="submission-card bg-white border border-[#e5dfdc] rounded-2xl p-6 md:p-7 h-full"
                >
  
                  <div className="flex items-center justify-between mb-6">
  
                    <div className="submission-icon w-12 h-12 rounded-xl bg-[#f5eae9] text-[#861f2c] flex items-center justify-center">
                      <Icon name={item.icon} />
                    </div>
  
                    <span className="text-2xl font-semibold text-[#d8c5c4]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
  
                  </div>
  
                  <h3 className="text-lg font-semibold mb-3">
                    {item.title}
                  </h3>
  
                  <p className="text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
  
                </article>
  
              ))}
  
            </div>
          </div>
  
          {/* TECHNICAL TRACKS */}
  
          <div
            id="submission-tracks"
            className="mb-16 scroll-mt-28"
          >
  
            <div className="flex items-end justify-between mb-8">
  
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#861f2c] mb-3">
                  03 / Research Domains
                </p>
  
                <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                  Technical Tracks
                </h2>
              </div>
  
              <span
                aria-hidden="true"
                className="hidden sm:block text-7xl font-semibold tracking-tighter text-[#dfcecc]"
              >
                08
              </span>
  
            </div>
  
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
  
              {tracks.map((track) => (
  
                <article
                  key={track.id}
                  className="submission-card group relative overflow-hidden bg-white border border-[#e5dfdc] rounded-2xl p-6 flex flex-col h-full"
                >
  
                  <div className="flex items-center justify-between mb-7">
  
                    <div className="submission-icon w-12 h-12 rounded-xl bg-[#f5eae9] text-[#861f2c] flex items-center justify-center">
                      <Icon name={track.icon} />
                    </div>
  
                    <span className="text-xs tracking-widest font-semibold text-[#861f2c]">
                      TRACK {track.id}
                    </span>
  
                  </div>
  
                  <h3 className="text-lg font-semibold leading-snug mb-4">
                    {track.title}
                  </h3>
  
                  <p className="text-sm text-gray-600 leading-relaxed flex-grow">
                    {track.description}
                  </p>
  
                  <div className="mt-6 pt-4 border-t border-[#eee8e5] flex items-center justify-between">
  
                    <span className="text-xs uppercase tracking-widest text-gray-500">
                      Research Domain
                    </span>
  
                    <span className="text-xl font-semibold text-[#861f2c]">
                      {track.id}
                    </span>
  
                  </div>
  
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#861f2c] group-hover:w-full transition-all duration-500"
                  />
  
                </article>
  
              ))}
  
            </div>
          </div>
  
          {/* INTERDISCIPLINARY APPLICATIONS */}
  
          <div className="relative overflow-hidden bg-[#f2e8e6] border border-[#e3d5d2] rounded-2xl p-7 md:p-10 mb-16">
  
            <div className="flex flex-col md:flex-row gap-6 md:items-center">
  
              <div className="w-16 h-16 shrink-0 rounded-2xl bg-white text-[#861f2c] flex items-center justify-center">
                <Icon name="globe" size={34} />
              </div>
  
              <div>
  
                <p className="text-xs uppercase tracking-widest text-[#861f2c] font-semibold mb-2">
                  Interdisciplinary Research
                </p>
  
                <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                  Interdisciplinary Applications
                </h2>
  
                <p className="text-gray-700 leading-relaxed">
                  Applications are invited in healthcare,
                  agriculture, smart cities, manufacturing,
                  finance, education, energy, sustainability
                  and other interdisciplinary areas.
                </p>
  
              </div>
            </div>
          </div>
  
          {/* IMPORTANT DATES */}
  
          <div
            id="submission-dates"
            className="mb-16 scroll-mt-28"
          >
  
            <div className="mb-8">
  
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#861f2c] mb-3">
                04 / Conference Milestones
              </p>
  
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Important Dates
              </h2>
  
              <p className="text-sm text-gray-500 mt-3">
                Tentative schedule
              </p>
  
            </div>
  
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  
              {dates.map((item, index) => (
  
                <article
                  key={item.title}
                  className={`submission-card rounded-2xl border p-5 md:p-6 flex items-center gap-5 ${
                    index === 6
                      ? 'md:col-span-2 bg-[#f3e7e5] border-[#d9bdb9]'
                      : 'bg-white border-[#e5dfdc]'
                  }`}
                >
  
                  <div className="w-24 min-h-[90px] shrink-0 bg-[#f5eae9] border border-[#eadbd9] rounded-xl flex flex-col justify-center items-center px-2 py-3">
  
                    <span className="text-3xl font-semibold text-[#861f2c]">
                      {item.day}
                    </span>
  
                    <span className="text-[10px] font-semibold tracking-wider mt-2">
                      {item.month}
                    </span>
  
                  </div>
  
                  <div className="flex-grow">
  
                    <p className="text-[10px] uppercase tracking-widest text-[#861f2c] font-semibold mb-2">
                      Milestone {String(index + 1).padStart(2, '0')} / 07
                    </p>
  
                    <h3 className="text-base md:text-lg font-semibold leading-snug">
                      {item.title}
                    </h3>
  
                  </div>
  
                  <div className="hidden sm:block text-[#861f2c]">
                    <Icon name="calendar" size={21} />
                  </div>
  
                </article>
  
              ))}
  
            </div>
          </div>
  
          {/* PUBLICATION AND QUALITY ASSURANCE */}
  
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#651923] via-[#481218] to-[#29090e] p-8 md:p-12 text-white">
  
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 w-96 h-96 border border-white/10 rounded-full"
            />
  
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 w-96 h-96 border border-white/10 rounded-full"
            />
  
            <div className="relative z-10">
  
              <div className="flex items-center justify-between mb-8">
  
                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
                  <Icon name="book" size={30} />
                </div>
  
                <span className="text-xs uppercase tracking-widest text-red-200">
                  05 / Publication
                </span>
  
              </div>
  
              <h2 className="text-3xl md:text-4xl font-semibold text-white mb-7">
                Publication & Quality Assurance
              </h2>
  
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/20 pt-7">
  
                <div>
  
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Technical Co-Sponsorship
                  </h3>
  
                  <p className="text-sm md:text-base leading-relaxed text-red-50/90">
                    IEEE Maharashtra Section Technical
                    Co-Sponsorship has been requested
                    through the submitted application.
                  </p>
  
                </div>
  
                <div>
  
                  <h3 className="text-lg font-semibold text-white mb-3">
                    IEEE Xplore Publication
                  </h3>
  
                  <p className="text-sm md:text-base leading-relaxed text-red-50/90">
                    IEEE Xplore publication is intended,
                    subject to technical co-sponsorship
                    approval, IEEE Conference Publication
                    Program approval, conference quality
                    requirements and compliance with
                    applicable IEEE policies.
                  </p>
  
                </div>
  
              </div>
            </div>
          </div>

          {/* PAPER SUBMISSION LINK */}

          <div
            id="paper-submission-link"
            className="mt-16 scroll-mt-28"
          >
            <div className="submission-card relative overflow-hidden rounded-3xl border border-[#e2d5d3] bg-white p-7 md:p-10 shadow-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#f5eae9] opacity-80"
              />

              <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="submission-icon w-12 h-12 rounded-xl bg-[#f5eae9] text-[#861f2c] flex items-center justify-center shrink-0">
                      <Icon name="document" size={24} />
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#861f2c]">
                      06 / Online Submission Portal
                    </p>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-3">
                    Paper Submission Link
                  </h2>

                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                    Submit your original, full-length research manuscript through the
                    official Microsoft CMT portal for IM3-2027 peer review.
                  </p>
                </div>

                <div className="shrink-0 flex flex-col items-center gap-4">
                  <div className="flex flex-col items-center gap-2">
                    <QrCodeFrame
                      variant="light"
                      className="w-[168px] sm:w-[184px]"
                    />
                    <span className="text-xs font-semibold text-[#861f2c] text-center leading-snug">
                      Scan QR for Paper Submission
                    </span>
                  </div>
                  <a
                    href="https://cmt3.research.microsoft.com/IMMM2027"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#861f2c] border border-[#6e1823] text-white text-sm font-semibold shadow-[0_6px_18px_rgba(134,31,44,0.25)] hover:bg-[#60131d] hover:shadow-[0_10px_24px_rgba(96,19,29,0.32)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
                  >
                    <span>Paper Submission Link</span>
                    <svg
                      className="w-4 h-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
  
        </section>
      </main>
    );
  }