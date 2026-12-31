    const { useState, useEffect, useRef, useMemo } = React;

    const STORAGE_KEY = "nfty-org-chart-v14";
    const AUTH_KEY = "nfty-org-auth";
    const SITE_PASSWORD = "NFTYDoorPODs";
    const ORG_CHART_API = "/api/org-chart";

    async function fetchCloudState() {
      const res = await fetch(ORG_CHART_API, { cache: "no-store" });
      return res;
    }

    async function saveCloudState(payload) {
      const res = await fetch(ORG_CHART_API, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload }),
      });
      return res;
    }

    // ── Inline Lucide-style icons (SVG) ──
    const svgProps = (size, className) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', className: className || '' });
    const Search = ({ size = 24, className }) => <svg {...svgProps(size, className)}><circle cx="11" cy="11" r="8"/><path d="m21 21-6-6"/></svg>;
    const Plus = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M12 5v14M5 12h14"/></svg>;
    const Trash2 = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/></svg>;
    const ChevronDown = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="m6 9 6 6 6-6"/></svg>;
    const ChevronRight = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="m9 18 6-6-6-6"/></svg>;
    const Copy = ({ size = 24, className }) => <svg {...svgProps(size, className)}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>;
    const Download = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>;
    const Edit3 = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>;
    const Check = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M20 6 9 17l-5-5"/></svg>;
    const X = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
    const GripVertical = ({ size = 24, className }) => <svg {...svgProps(size, className)}><circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/></svg>;
    const Users = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
    const AlertCircle = ({ size = 24, className }) => <svg {...svgProps(size, className)}><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>;
    const Eye = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;
    const EyeOff = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M10.73 5.08a10.07 10.07 0 0 1 11.27 11.27 1 1 0 0 1-.41 1.41"/><path d="M14 14a3 3 0 0 1-4.24-4.24"/><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M2 2l20 20"/></svg>;
    const Printer = ({ size = 24, className }) => <svg {...svgProps(size, className)}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/></svg>;
    const Clock = ({ size = 24, className }) => <svg {...svgProps(size, className)}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
    const Lock = ({ size = 24, className }) => <svg {...svgProps(size, className)}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
    const Crown = ({ size = 24, className }) => {
      const p = svgProps(size, className);
      return <svg {...p} strokeWidth={size <= 16 ? 1.5 : 2}><path d="M2 17l4-9 4 5 2-8 2 8 4-5 4 9H2z"/></svg>;
    };

    const ACCENT_COLORS = [
      { bg: "bg-blue-600", light: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", badge: "bg-blue-100 text-blue-700" },
      { bg: "bg-emerald-600", light: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-100 text-emerald-700" },
      { bg: "bg-violet-600", light: "bg-violet-50", border: "border-violet-200", text: "text-violet-700", badge: "bg-violet-100 text-violet-700" },
      { bg: "bg-amber-600", light: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", badge: "bg-amber-100 text-amber-700" },
      { bg: "bg-rose-600", light: "bg-rose-50", border: "border-rose-200", text: "text-rose-700", badge: "bg-rose-100 text-rose-700" },
      { bg: "bg-cyan-600", light: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700", badge: "bg-cyan-100 text-cyan-700" },
      { bg: "bg-orange-600", light: "bg-orange-50", border: "border-orange-200", text: "text-orange-700", badge: "bg-orange-100 text-orange-700" },
      { bg: "bg-pink-600", light: "bg-pink-50", border: "border-pink-200", text: "text-pink-700", badge: "bg-pink-100 text-pink-700" },
    ];

    const TEAM_COLORS = {
      yellow:  { bg: "bg-yellow-500", light: "bg-yellow-50", border: "border-yellow-300", text: "text-yellow-700", badge: "bg-yellow-100 text-yellow-800" },
      purple:  { bg: "bg-purple-600", light: "bg-purple-50", border: "border-purple-200", text: "text-purple-700", badge: "bg-purple-100 text-purple-700" },
      green:   { bg: "bg-green-600", light: "bg-green-50", border: "border-green-200", text: "text-green-700", badge: "bg-green-100 text-green-700" },
      pink:    { bg: "bg-pink-500", light: "bg-pink-50", border: "border-pink-200", text: "text-pink-700", badge: "bg-pink-100 text-pink-700" },
      blue:    { bg: "bg-blue-600", light: "bg-blue-50", border: "border-blue-200", text: "text-blue-700", badge: "bg-blue-100 text-blue-700" },
      red:     { bg: "bg-red-600", light: "bg-red-50", border: "border-red-200", text: "text-red-700", badge: "bg-red-100 text-red-700" },
      cyan:    { bg: "bg-cyan-600", light: "bg-cyan-50", border: "border-cyan-200", text: "text-cyan-700", badge: "bg-cyan-100 text-cyan-700" },
      orange:  { bg: "bg-orange-600", light: "bg-orange-50", border: "border-orange-200", text: "text-orange-700", badge: "bg-orange-100 text-orange-700" },
      slate:   { bg: "bg-slate-600", light: "bg-slate-50", border: "border-slate-200", text: "text-slate-700", badge: "bg-slate-100 text-slate-700" },
      violet:  { bg: "bg-violet-600", light: "bg-violet-50", border: "border-violet-200", text: "text-violet-700", badge: "bg-violet-100 text-violet-700" },
      emerald: { bg: "bg-emerald-600", light: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-100 text-emerald-700" },
      amber:   { bg: "bg-amber-600", light: "bg-amber-50", border: "border-amber-200", text: "text-amber-700", badge: "bg-amber-100 text-amber-700" },
      rose:    { bg: "bg-rose-600", light: "bg-rose-50", border: "border-rose-200", text: "text-rose-700", badge: "bg-rose-100 text-rose-700" },
      indigo:  { bg: "bg-indigo-600", light: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-700", badge: "bg-indigo-100 text-indigo-700" },
      teal:    { bg: "bg-teal-600", light: "bg-teal-50", border: "border-teal-200", text: "text-teal-700", badge: "bg-teal-100 text-teal-700" },
    };

    let _id = 1000;
    function loadSavedData() {
      try {
        if (typeof localStorage === "undefined") return buildInitialData();
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? normalizeTeams(JSON.parse(raw)) : buildInitialData();
      } catch {
        return buildInitialData();
      }
    }
    const uid = () => `id_${_id++}`;

    function countPeople(team, includeTBD = true) {
      let c = (team.people || []).filter(p => includeTBD || !p.isTBD).length;
      if (team.head && (includeTBD || !team.head.isTBD)) c++;
      (team.subteams || []).forEach(st => { c += countPeople(st, includeTBD); });
      return c;
    }

    function flattenPeople(teams) {
      let result = [];
      teams.forEach(t => {
        if (t.head) result.push({ ...t.head, teamId: t.id });
        (t.people || []).forEach(p => result.push({ ...p, teamId: t.id }));
        if (t.subteams) result = result.concat(flattenPeople(t.subteams));
      });
      return result;
    }

    function collectOpenRoles(teams, hiringManager = null) {
      let roles = [];
      teams.forEach(t => {
        const mgr = t.head ? t.head.name : hiringManager;
        (t.people || []).forEach(p => {
          if (p.isTBD) roles.push({ title: p.title || p.role || "", team: t.name, hiringManager: mgr || "Unassigned" });
        });
        if (t.subteams) roles = roles.concat(collectOpenRoles(t.subteams, mgr));
      });
      return roles;
    }

    const makePerson = (name, title = "", workingHours = null, isTBD = false, photoUrl = null) => ({
      id: uid(), name, title, workingHours, isTBD, photoUrl,
    });

    function normalizePerson(p) {
      if (!p) return p;
      const { role, startDate, description, email, location, ...rest } = p;
      return { ...rest, title: rest.title ?? role ?? "", workingHours: rest.workingHours ?? null };
    }

    function normalizeTeams(list) {
      return list.map(t => ({
        ...t,
        head: t.head ? normalizePerson(t.head) : null,
        people: (t.people || []).map(normalizePerson),
        subteams: normalizeTeams(t.subteams || []),
      }));
    }
    const makeTeam = (name, head = null, people = [], subteams = [], logo = null, color = null) => ({
      id: uid(), name, head, people, subteams, collapsed: false, logo, color,
    });

    function NFTYDoorLogo({ size = 40 }) {
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
          <rect width="100" height="100" rx="14" fill="#3B3F45" />
          <path d="M50 16C33.4 16 20 29.4 20 46V84H34V46C34 37.2 41.2 30 50 30C58.8 30 66 37.2 66 46V84H80V46C80 29.4 66.6 16 50 16Z" fill="white" />
          <rect x="42" y="54" width="16" height="30" rx="3" fill="#2196F3" />
        </svg>
      );
    }

    function CrombieLogo({ size = 36 }) {
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
          <rect x="2" y="3" width="18" height="4" rx="2" fill="#00BCD4" />
          <rect x="2" y="9" width="22" height="4" rx="2" fill="#FF9800" />
          <rect x="26" y="9" width="6" height="4" rx="2" fill="#00BCD4" />
          <rect x="2" y="15" width="20" height="4" rx="2" fill="#E91E63" />
          <circle cx="27" cy="17" r="2.5" fill="#4CAF50" />
          <rect x="2" y="21" width="14" height="4" rx="2" fill="#4CAF50" />
          <rect x="18" y="21" width="10" height="4" rx="2" fill="#E91E63" />
          <rect x="2" y="27" width="24" height="4" rx="2" fill="#9C27B0" />
        </svg>
      );
    }

    function getInitials(name) {
      if (!name || name === "TBD") return "?";
      return name.split(" ").filter(Boolean).map(w => w[0]).slice(0, 2).join("").toUpperCase();
    }

    function Avatar({ person, size = 36, accent }) {
      return person.photoUrl ? (
        <img src={person.photoUrl} alt={person.name} className="rounded-full object-cover border-2 border-white shadow-sm" style={{ width: size, height: size }} />
      ) : (
        <div className={`rounded-full ${accent.bg} text-white flex items-center justify-center font-semibold shadow-sm border-2 border-white`} style={{ width: size, height: size, fontSize: size * 0.36 }}>
          {getInitials(person.name)}
        </div>
      );
    }

    function buildLegacyTeams() {
      const micheleDaniel = makeTeam("Daniel Bell", makePerson("Daniel Bell", "CXM"), [makePerson("Juan Camilo Roa Munoz", "CXA")]);
      const micheleCallie = makeTeam("Callie Partain", makePerson("Callie Partain", "CXM"), [makePerson("Andy Hernandez", "CXA")]);
      const micheleJessica = makeTeam("Jessica Grayson", makePerson("Jessica Grayson", "CXM"), [makePerson("Lina Fajardo", "CXA")]);
      const micheleRebecca = makeTeam("Rebecca Slawter", makePerson("Rebecca Slawter", "CXM"), [makePerson("Isabella Yidi", "CXA")]);
      const micheleAly = makeTeam("Aly", makePerson("Aly", "CXM"), [makePerson("Shen Villavicencio", "CXA")]);
      const cxMicheleTeam = makeTeam("CXM Team", null, [makePerson("Joferson Salo", "CX Assistant")], [micheleDaniel, micheleCallie, micheleJessica, micheleRebecca, micheleAly]);

      const isidraLuis = makeTeam("Luis Miranda", makePerson("Luis Miranda", "CXM"), [makePerson("Joseph Araque", "CXA")]);
      const isidraBriana = makeTeam("Briana Stockett", makePerson("Briana Stockett", "CXM"), [makePerson("Alejandra Garcia", "CXA")]);
      const isidraTami = makeTeam("Tami Matthews", makePerson("Tami Matthews", "CXM"), [makePerson("Isabel Carvajales", "CXA")]);
      const isidraKara = makeTeam("Kara", makePerson("Kara", "CXM"), [makePerson("Sheena Ello", "CXA")]);
      const cxIsidraTeam = makeTeam("CXM Team — Isidra Almaraz", makePerson("Isidra Almaraz", "CXM Team Lead"), [makePerson("Stephany Perez", "CX Assistant")], [isidraLuis, isidraBriana, isidraTami, isidraKara]);
      const cxTBDTeam = makeTeam("TBD — New CXM", makePerson("TBD", "CXM", null, true), [makePerson("Mailyn Stor", "CXA")]);
      const cx = makeTeam("CX", makePerson("Hayle Kluesner", "CX Dept Head"), [makePerson("Sharymynne Frilles", "CX - Closing Specialist")], [cxMicheleTeam, cxIsidraTeam, cxTBDTeam]);

      const concierge = makeTeam("Concierge", makePerson("Kate Hutchinson", "Head of Concierge"), [
        makePerson("Ashley Fischer", "Product Trainer"),
        makePerson("Kim Angeli Cristobal", "STM"),
        makePerson("AJ Pecson", "Concierge"),
        makePerson("Jude Maureen Dowa", "Concierge"),
        makePerson("Jeffrey Fernandez Canlas", "Concierge"),
        makePerson("Vladimir Daanoy", "Concierge"),
        makePerson("Jan Santiago", "Concierge"),
        makePerson("Marilou Tumambo", "Concierge"),
        makePerson("Reniel Palaganas", "Concierge"),
        makePerson("Gemivir De Vera", "Concierge"),
        makePerson("Angelique Israel", "Concierge"),
      ]);

      const pq = makeTeam("PQ", makePerson("Kara Schlitt", "PQ Team Lead"), [
        makePerson("Cadiah Arceo", "PQ Analyst"), makePerson("Jimmark Avillon", "PQ Analyst"), makePerson("Henry Del Rosario", "PQ Analyst"),
        makePerson("Julieta Navarro", "PQ Analyst"), makePerson("Leonelyn Valentin", "PQ Analyst"), makePerson("Juan Francisco Marticorena", "PQ Analyst"),
        makePerson("Sol Alderete", "PQ Analyst"), makePerson("Frank Angeles", "PQ Analyst"), makePerson("Katherine Marabulas", "PQ Analyst"),
        makePerson("Jonamie Gumayagay", "PQ Analyst"), makePerson("Nelson Francisco", "PQ Analyst"),
      ], [], null, "green");

      const dtiTeamA = makeTeam("Team A", null, [makePerson("Vijay Shanbhag", "DTI Analyst"), makePerson("Rodee Cabalida", "DTI Analyst"), makePerson("Enrique Ramirez", "DTI Analyst")]);
      const dtiTeamB = makeTeam("Team B", null, [makePerson("Quinne Baxal", "DTI Analyst"), makePerson("Patima Pina Dungo", "DTI Analyst"), makePerson("Gean Carlo Piza", "DTI Analyst")]);
      const dtiTeamC = makeTeam("Team C", null, [makePerson("Cristine Joy Zerna", "DTI Analyst"), makePerson("Anna Karen Golpeo", "DTI Analyst"), makePerson("Sebastian D. Barinas", "DTI Analyst")]);
      const dtiTeamD = makeTeam("Team D", null, [makePerson("Rohit Jha", "DTI Analyst"), makePerson("Maria Manrique", "DTI Analyst"), makePerson("Ana Plaza", "DTI Analyst")]);
      const dti = makeTeam("DTI", makePerson("Shanice Robinson Ellis", "Head of DTI"), [
        makePerson("Berlito Derecho", "Shift Leader"), makePerson("LJ Basilio", "Shift Leader"), makePerson("Ishan Patnaik", "M2 Team Lead"),
      ], [dtiTeamA, dtiTeamB, dtiTeamC, dtiTeamD], null, "purple");

      const title = makeTeam("Title", makePerson("Rylee Crawford", "Head of Title"), [
        makePerson("Katie", "Title Analyst"), makePerson("Ruth Abiegail Lalic", "Team Lead"), makePerson("Kaze De Jesus", "Sr. Title Analyst"),
        makePerson("Joshua Singian", "Sr. Title Analyst"), makePerson("Jonah Rose Surla", "Title Analyst"), makePerson("Jenny Baluyut", "Title Analyst"),
        makePerson("Kris Maniaul", "Title Analyst"), makePerson("Santiago Maldonado", "Title Analyst"), makePerson("Ivan Hugh Manalili", "Title Analyst"),
        makePerson("Alex B. Pilapil Jr.", "Title Analyst"), makePerson("Shamille Veronica Arcilla", "Title Analyst"), makePerson("Duvan Villarreal", "Title Analyst"),
        makePerson("Anne Cristel Larin Corpuz", "Title Analyst"), makePerson("Alyca Rondina", "Title Analyst"),
      ], [], null, "yellow");

      const postClosing = makeTeam("Post Closing", makePerson("Brieauna Williams", "Head of Post Closing"), [
        makePerson("Kei Masuzawa", "Post Closing Analyst"), makePerson("Constanza Rotela", "Post Closing Analyst"),
        makePerson("Nicolas Rois", "Post Closing Analyst"), makePerson("Sarah Jane Jumawan", "Post Closing Analyst"), makePerson("Silvia Huerta", "Post Closing Analyst"),
      ], [], null, "pink");

      const operations = makeTeam("Operations", makePerson("Linda Christensen", "Head of Ops"), [], [pq, cx, dti, title, postClosing]);

      const product = makeTeam("Product", makePerson("David Talbird", "Head of Product"), [
        makePerson("Lauren Card", "ProdOps"), makePerson("Ryan Morrison", "AI Strategist"), makePerson("Vakhtang", "Engineer"),
        makePerson("TBD", "Product Engineer", null, true), makePerson("TBD", "Product Engineer", null, true), makePerson("TBD", "Product Engineer", null, true),
      ]);
      const crombie = makeTeam("Crombie (External Partner)", null, [
        makePerson("Guillermo Plank", "Project Manager"), makePerson("Paula De Grazia", "Project Manager"),
        makePerson("Francisco Cajal", "Technical Project Leader"), makePerson("Leonardo Gilli", "Technical Project Leader"),
      ], [], "crombie");
      product.subteams = [crombie];

      const jonathanDiv = makeTeam("Jonathan Spinetto — Co-Founder", makePerson("Jonathan Spinetto", "Co-Founder"), [], [product, operations]);

      const compliance = makeTeam("Compliance", makePerson("Dom Savino", "EVP, Financial Products"), [
        makePerson("Julie Treloar", "Director of Risk & Compliance"), makePerson("TBD", "Treasury Analyst", null, true),
      ]);

      const salesMarketing = makeTeam("Sales & Marketing", makePerson("Leo Loomie", "Chief Revenue Officer"), [
        makePerson("Seth Cohen", "Sales"), makePerson("Stephanie Bunting", "Marketing"),
        makePerson("TBD", "Onboarding", null, true), makePerson("TBD", "Onboarding", null, true),
      ], [concierge]);

      const markDiv = makeTeam("Mark Schacknies — Co-Founder", makePerson("Mark Schacknies", "Co-Founder"), [], [compliance, salesMarketing]);
      return [markDiv, jonathanDiv];
    }

    // People placed on the management tree (heads + named direct reports) stay out of Unallocated.
    // Everyone on the five new org charts is placed explicitly in the tree, so
    // Unallocated is driven purely by name matching against the built structure.
    const PLACED_PATTERNS = [];

    function isPlacedPerson(name) {
      if (!name || name === "TBD") return false;
      const n = name.trim();
      return PLACED_PATTERNS.some(re => re.test(n));
    }

    function normalizePersonKey(name) {
      return String(name || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }

    function personKeysMatch(a, b) {
      const na = normalizePersonKey(a);
      const nb = normalizePersonKey(b);
      if (!na || !nb) return false;
      if (na === nb) return true;
      if (na.includes(nb) || nb.includes(na)) return true;
      const stop = new Set(["jr", "sr", "ii", "iii", "iv"]);
      const ta = na.split(" ").filter(t => t.length > 1 && !stop.has(t));
      const tb = nb.split(" ").filter(t => t.length > 1 && !stop.has(t));
      if (ta.length >= 2 && tb.length >= 2) {
        if (ta[0] + " " + ta[ta.length - 1] === tb[0] + " " + tb[tb.length - 1]) return true;
        if (ta[ta.length - 1] === tb[tb.length - 1] && (ta[0].startsWith(tb[0]) || tb[0].startsWith(ta[0]))) return true;
      }
      if (ta.length === 1 && tb[0] === ta[0]) return true;
      if (tb.length === 1 && ta[0] === tb[0]) return true;
      return false;
    }

    const NAME_ALIASES = [
      ["frank angeles", "francis angeles"],
      ["duvan villarreal", "duvan chalar"],
      ["vladimir daanoy", "vladmir daanoy"],
      ["stacie cappadona", "stacie cappadonna"],
      ["heather adkins", "heather atkins"],
      ["jeneveve menguito", "jenevieve menguito"],
      ["jose castro", "jose castor acuna"],
      ["luisa saavedra", "luisa prianeque"],
      ["sherley diaz", "sherley orjuela"],
      ["gean carlo piza", "gean calderon"],
      ["sanidhya wakdikar", "andy wakdikar"],
      ["muller nicolas", "nicolas muller"],
    ];

    function namesAreSamePerson(a, b) {
      if (personKeysMatch(a, b)) return true;
      const na = normalizePersonKey(a);
      const nb = normalizePersonKey(b);
      return NAME_ALIASES.some(([x, y]) =>
        (na === x && (nb === y || personKeysMatch(nb, y))) ||
        (nb === x && (na === y || personKeysMatch(na, y))) ||
        (na === y && (nb === x || personKeysMatch(nb, x))) ||
        (nb === y && (na === x || personKeysMatch(na, x)))
      );
    }

    function isRemovedPerson(name) {
      const n = normalizePersonKey(name);
      if (!n) return false;
      if (n === "michele" || n.startsWith("michele farina")) return true;
      if (n === "princess" || n.startsWith("princess lagman")) return true;
      if (n === "shanae" || n.startsWith("shanae mckenzie") || n.startsWith("shanae mackenzie")) return true;
      return false;
    }

    function findInRoster(roster, ...keys) {
      const lowerKeys = keys.map(k => k.toLowerCase());
      return roster.find(p => {
        const n = p.name.toLowerCase().trim();
        return lowerKeys.some(k => n === k || n.startsWith(k + " "));
      }) || null;
    }

    function fromRoster(roster, displayName, title, ...extraKeys) {
      const keys = [displayName, displayName.split(" ")[0], ...extraKeys].map(k => k.toLowerCase());
      const found = findInRoster(roster, ...keys);
      const isTBD = displayName === "TBD" || /\bTBD\b/i.test(title);
      return makePerson(found?.name || displayName, title, found?.workingHours ?? null, isTBD, found?.photoUrl ?? null);
    }

    // Rebuilt Aug 2026 from the five departmental org charts.
    // Everyone reports up into Mark Schacknies (CEO) or Jonathan Spinetto (COO).
    function buildInitialData() {
      const roster = flattenPeople(buildLegacyTeams());
      const mk = (name, title = "") => makePerson(name, title);
      const open = (title) => makePerson("Open", title, null, true);

      // ───────── OPERATIONS — Jana Clemens ─────────
      const pq = makeTeam("PQ", mk("Kara Schlitt", "Department Head — NFTY"), [
        mk("Ma. Lousiah Cadiah Arceo", "Team Lead — Connext"),
        mk("Angelica Mae Pascual Montefalcon", "Credit/ID/Property Validation — Connext"),
        mk("Francis Angeles", "Credit/ID/Property Validation — Connext"),
        mk("Henry Del Rosario", "Collateral / Property Valuation — Connext"),
        mk("Jimmark Avillon", "Credit/ID/Property Validation — Connext"),
        mk("Jonamie Gumayagay", "Credit/ID/Property Validation — Connext"),
        mk("Katherine Marabulas", "Credit/ID/Property Validation — Connext"),
        mk("Nelson Francisco", "Credit/ID/Property Validation — Connext"),
        mk("Sol Alderete", "Collateral / Property Valuation — Crombie"),
        mk("Juan Marticorena", "Collateral / Property Valuation — Crombie"),
        mk("Julieta Navarro", "Collateral / Property Valuation — Connext"),
        mk("Charis De Guzman", "Credit/ID/Property Validation — Connext"),
        mk("Ran Tiglao", "Credit/ID/Property Validation — Connext"),
        mk("Kimberly Walsh", "Collateral / Property Valuation — Contractor"),
        mk("Desiree Macutay", "Credit/ID/Property Validation — Connext"),
        mk("Dana Ferrick", "Collateral / Property Valuation — NFTY"),
        mk("Criselle Barbosa", "Credit/ID/Property Validation — Connext"),
        mk("Eduardo Maniago Jr.", "Credit/ID/Property Validation — Connext"),
        mk("Ryan Christopher Pangilinan", "Credit/ID/Property Validation — Connext"),
        mk("Ralf Cesar", "Credit/ID/Property Validation — NFTY"),
        mk("Connor Toften", "Credit/ID/Property Validation — NFTY"),
        mk("Luisa Prianeque", "Credit/ID/Property Validation — Connext"),
        mk("Camilo Rodriguez-Santos", "Credit/ID/Property Validation — Connext"),
        mk("Juan Pedroza", "Credit/ID/Property Validation — Connext"),
        mk("Catalina Leon", "Credit/ID/Property Validation — Connext"),
        mk("Mailyn Stor", "Credit/ID/Property Validation — Connext"),
        mk("Jose Castor Acuna", "Credit/ID/Property Validation — Connext"),
        mk("Lina Fajardo", "Credit/ID/Property Validation — Connext"),
        mk("Laura Mendez Onrisa", "Credit/ID/Property Validation — Connext"),
        mk("Daniel Lopez", "Credit/ID/Property Validation — Connext"),
        mk("Jonathan Quiroz Jimenez", "Credit/ID/Property Validation — Connext"),
        mk("Gabriel Orozco", "Valuations — Connext"),
      ], [], null, "amber");

      const dti = makeTeam("DTI", mk("Shanice Robinson", "Department Head — NFTY"), [
        mk("Ishan Patnaik", "Lead Analyst — UpWork"),
        mk("Ana Maria Plaza", "DTI Analyst — Connext"),
        mk("Ana Sofia", "DTI Analyst — Connext"),
        mk("Anna Karen Golpeo", "DTI Analyst — Connext"),
        mk("Ardylyn Ocampo", "DTI Analyst — Connext"),
        mk("Cleidys Herrera Bolano", "DTI Analyst — Connext"),
        mk("Cristine Joy Zerna", "DTI Analyst — Connext"),
        mk("Gean Calderon", "DTI Analyst — Connext"),
        mk("Julian Perdomo", "DTI Analyst — Connext"),
        mk("LJ Basilio", "DTI Analyst — Connext"),
        mk("Maria Manrique", "DTI Analyst — Connext"),
        mk("Omar Medina", "DTI Analyst — Connext"),
        mk("Quinn Baxal", "DTI Analyst — Connext"),
        mk("Raquel Consulta", "DTI Analyst — UpWork"),
        mk("Rodeth Cabalida", "DTI Analyst — UpWork"),
        mk("Rohit Jha", "DTI Analyst — UpWork"),
        mk("Sherley Orjuela", "DTI Analyst — Connext"),
        mk("Vijay Shanbhag", "DTI Analyst — UpWork"),
        mk("Maria Paula Wilches Escobar", "DTI Analyst — Connext"),
        mk("Mindy Gambrell", "DTI Analyst — NFTY"),
      ], [], null, "rose");

      const titleAnalysts = [
        mk("Josh Singian", "Sr. Title Analyst / Team Lead — Connext"),
        mk("Mandy Hernandez", "Sr. Title Analyst / Team Lead — NFTY"),
        mk("Kazelyn De Jesus", "Sr. Team Member — Connext"),
        mk("Alex Pilapil", "Analyst — Connext"),
        mk("Alyca Rondina", "Analyst — Connext"),
        mk("Amber Scotti", "Sr. Analyst — NFTY"),
        mk("Anne Corpuz", "Analyst — Connext"),
        mk("Arianne Fontanilla", "Insurance / Analyst — Connext"),
        mk("Divina Bagayao", "Insurance — Connext"),
        mk("Duvan Chalar", "Analyst — Connext"),
        mk("Francis Mercado", "Analyst — Connext"),
        mk("James Ola", "Analyst — Connext"),
        mk("Jenevieve Menguito", "Analyst — Connext"),
        mk("Jhoana Canlas", "Analyst — Connext"),
        mk("Joseph Mendoza", "Analyst (Insurance) — Connext"),
        mk("Jozel Tugade", "Analyst — Connext"),
        mk("Kenneth Mendoza", "Analyst — Connext"),
        mk("Kim Todd", "Sr. Analyst — NFTY"),
        mk("Kris Maniaul", "Analyst — Connext"),
        mk("Quino Carlo Miguel", "Analyst — Connext"),
        mk("Ron Tiglao", "Analyst (Insurance) — Connext"),
        mk("Shamille Arcilla", "Analyst — Connext"),
        mk("Sunni Balta", "Sr. Analyst — Connext"),
        mk("Van Huynh", "Sr. Analyst — NFTY"),
        mk("Brandon Ybarra", "Sr. Analyst — NFTY"),
        mk("Erin Haggerty", "Sr. Analyst — NFTY"),
      ];
      const title = makeTeam("Title", null, [], [
        makeTeam("Co-Head", mk("Rylee Crawford", "Co-Head — NFTY"), [], [], null, "violet"),
        makeTeam("Co-Head", mk("Gena Giron-Pace", "Co-Head — NFTY"), [], [], null, "violet"),
        makeTeam("Analysts", null, titleAnalysts, [], null, "violet"),
      ], null, "violet");

      const closing = makeTeam("Closing", null, [
        mk("Sharymynne Frilles", "Closing Analyst — Connext"),
        mk("Margarita Yance", "Closing Analyst — Connext"),
        mk("Sheena Ello", "Closing Analyst — Connext"),
        mk("Valentina Carrion", "Closing Analyst — Connext"),
        mk("Daniel Bell", "Closing Analyst — Connext"),
        mk("Lily Kha", "Funder Closing Analyst — NFTY"),
      ], [], null, "pink");

      const postClosing = makeTeam("Post Closing", mk("Brie Williams", "Department Head — NFTY"), [
        mk("Constanza Rotela", "Team Lead — Crombie"),
        mk("Kei Masuzawa", "Senior Clearing Associate — NFTY"),
        mk("Nicolas Rois", "Data Entry — Connext"),
        mk("Sarah Jane Jumawan", "Data Entry — Connext"),
        mk("Silvia Huerta", "Clearing Associate — NFTY"),
      ], [], null, "teal");

      const operations = makeTeam("Operations", mk("Jana Clemens", "Head of Operations"), [], [pq, dti, title, closing, postClosing], null, "purple");

      // ───────── CX / LOAN PROCESSING — Hayle Kluesner ─────────
      const pod = (name, leader, members, color) =>
        makeTeam(name, leader ? mk(leader, "Pod Leader") : makePerson("TBD", "Pod Leader", null, true), members, [], null, color);
      const pod1 = pod("POD 1 — West Cap", "Lauren Moffo", [
        mk("Francesca Venezia"), mk("Kenney Jean-Gilles"), mk("Niall Cummins"), mk("Steve Wynne"),
        mk("Denise Cortez"), mk("Stacy Phillips"), mk("Kristina Wilson"), mk("Jessica Pascale"),
        mk("Jade Wheel"), mk("Karina Rodriguez"), mk("Kristen Giovinco"), mk("Chrystal Mayhugh"),
        mk("Courtney Lenahan"), mk("Kamara Weston"), mk("Brenda Reed"),
      ], "orange");
      const pod2 = pod("POD 2 — Truss", "Aaron Walton", [mk("Megan Gray"), mk("Laura Molina")], "amber");
      const pod3 = pod("POD 3 — CMG", "Amy DeFruscio", [mk("Mandy Brandon"), mk("Karen Jones")], "rose");
      const pod4 = pod("POD 4 — CCM", "Kara Salinas", [mk("Briana Stockett"), mk("Andrew (Drew) Lewis")], "pink");
      const pod5 = pod("POD 5 — Nexa", "Tiffany Wirfs", [mk("Stephany Perez")], "violet");
      const pod6 = pod("POD 6 — PL Nest", "Rebecca Slawter", [
        mk("Vu Nguyen"), mk("Priscilla Feliciano"), mk("Tiffany Johnson"), mk("Callie Partain"),
        mk("Kaela Cho"), mk("Chaix Cole"), mk("Tim Sweeney"), mk("Danielle Martin"),
      ], "indigo");
      const pod7 = pod("POD 7 — Broker Core", "Jessica Grayson", [
        mk("Heather Atkins"), mk("Mikalyn Robinson"), mk("Luis Miranda", "Connext"), mk("Brena Heiser"),
        mk("Heena Patel"), mk("Denise Renteria"), mk("Jake Allen"), mk("Jade Gilbert"),
        mk("Valerie Medina"), mk("Rachel Reber"), mk("Krystal Collar"), mk("Lissette Fernandez"),
        mk("Hali Snyder"), mk("Shenylee Villavicencio", "Connext"), mk("Daniel Caminsky"),
        mk("Lou Ferrante"), mk("Renee Walter"), mk("Sara Baker"),
      ], "blue");
      const flex = makeTeam("Flex Team", null, [
        mk("Laura Mancipe-Robles"), mk("Isabel Carvajales"), mk("Juan Munoz"),
        mk("Juan Kahez"), mk("Joseph Araque"), mk("Alejandra Torres"),
      ], [], null, "slate");
      const cx = makeTeam("CX / Loan Processing", mk("Hayle Kluesner", "Head of CX / Loan Processing"), [], [pod1, pod2, pod3, pod4, pod5, pod6, pod7, flex], null, "cyan");

      // ───────── CLIENT SUCCESS — Linda Christensen ─────────
      const onboarding = makeTeam("Onboarding", null, [], [
        makeTeam("Implementation Managers", null, [
          mk("Becky Henderson", "Implementation Manager"), mk("Ebony Cohen", "Implementation Manager"), mk("Ruthie Raden", "Implementation Manager"),
        ], [], null, "green"),
        makeTeam("Implementation Coordinators", null, [
          mk("Janel Gumba", "Implementation Coordinator"), mk("Jennus Ibanez", "Implementation Coordinator"), mk("Marc Cruzada", "Implementation Coordinator"),
          mk("Marco Salazar", "Implementation Coordinator"), mk("Priyanka Naskar", "Implementation Coordinator"), mk("Sarah Tubos", "Implementation Coordinator"),
        ], [], null, "green"),
      ], null, "green");
      const training = makeTeam("Internal / Client Training", mk("Ashley Fischer", "Head of Training"), [
        mk("Andy Hernandez", "Training Assistant"),
        mk("Ashley Erwin", "Training Manager (External Client)"),
        mk("Hillary Tastad", "Training Coordinator"),
        mk("Isidra Almaraz", "Training Manager (Internal Team)"),
        mk("Lane Drasbeck", "Trainer / Resource Development Manager"),
      ], [], null, "teal");
      const serviceDeskCS = makeTeam("Service Desk", mk("Lauren Card", "Head of Service Desk"), [
        mk("Batesh Mahmud", "Team Lead"),
      ], [
        makeTeam("Crombie Devs", null, [
          mk("Agustin Cabrera", "Developer"), mk("Conrado Gunthardt", "Developer"), mk("Emanuel Forlin", "Developer"),
          mk("Gimena Escalante", "Developer"), mk("Leonardo Bustas", "Developer"), mk("Lucia Monti", "Tech Doc Analyst"),
          mk("Nicolas Fridman", "Developer"), mk("Pablo Basaulado", "Developer"), mk("Paula De Grazia", "Developer"),
          mk("Santino Pinnola", "Developer"),
        ], [], null, "slate"),
      ], null, "cyan");
      const accountMgmt = makeTeam("Account Management", null, [
        mk("Brandi Carnes", "Client Success / RM Support"),
      ], [
        makeTeam("Relationship Managers", null, [
          mk("Alex Aiello", "Relationship Manager"), mk("Caroline Atkinson", "Relationship Manager"), mk("Chase Pfeffer", "Relationship Manager"),
          mk("Clara Flynn", "Relationship Manager"), mk("Derek Cioffi", "Relationship Manager"), mk("James Brower", "Relationship Manager"),
          mk("Jared Gordon", "Relationship Manager"), mk("Joyce Brode", "Relationship Manager"), mk("Nick Chene", "Relationship Manager"),
          mk("Nikki Shah", "Relationship Manager"), mk("Vic Deluce", "Relationship Manager"),
        ], [], null, "blue"),
      ], null, "emerald");
      const support = makeTeam("Support Team", mk("Christina Daniels", "Client Success Manager (Interim Support Manager)"), [
        mk("Erin McMyn", "Team Lead"),
        mk("Jan Michael Santiago", "Team Lead"),
        mk("AJ Pecson", "Support"),
        mk("Aly Hunt", "Support"),
        mk("Angelica Joy Reyes", "Support"),
        mk("Angelique Israel", "Support"),
        mk("Christina Weaver", "Support"),
        mk("Christine Aragon", "Support"),
        mk("Cielo Delabajan", "Support"),
        mk("David Rowen", "Support"),
        mk("Denise Moul", "Support — West Cap account"),
        mk("Elda Marie Arupo", "Support"),
        mk("Emmett Collins", "Support — Truss account"),
        mk("Gemivir De Vera", "Support"),
        mk("Gina Mae Tenerife", "Support"),
        mk("Jastin Tupas", "Support"),
        mk("Jeannie Beier", "Support"),
        mk("Jeffrey Canlas", "Support"),
        mk("Kate Hutchinson", "Support — Nexa/Seth account"),
        mk("Kendall Sparrow", "Support"),
        mk("Laura Elasivich", "Support — Nexa/Seth account"),
        mk("Ma. Christine Flores", "Support"),
        mk("Marilou Tumambo", "Support"),
        mk("Nevaeh Chavez", "Support"),
        mk("Rebecca Shipman", "Support"),
        mk("Reniel Palaganas", "Support"),
        mk("Seth Wheel", "Support"),
        mk("Sha Payton-Thompson", "Support — West Cap account"),
        mk("Shelton Colter", "Support"),
        mk("Vladmir Daanoy", "Support"),
        mk("Zaldie Tulop", "Support"),
      ], [], null, "amber");
      const clientSuccess = makeTeam("Client Success", mk("Linda Christensen", "Head of Client Success"), [], [onboarding, training, serviceDeskCS, accountMgmt, support], null, "green");

      // ───────── PRODUCT & ENGINEERING ─────────
      const squadA = makeTeam("Squad A — Borrower Experience", mk("Brandon DeMello", "Squad Lead"), [
        mk("Vicki Withrow", "PM"), mk("Darin Ngau", "SWE"), mk("Melany Kunzi", "SWE — Crombie"),
        mk("Tomás Cravero", "SWE"), mk("Leandro Bustos", "SWE — Crombie"), mk("Giuliano", "SWE — Crombie"), open("SWE"),
      ], [], null, "blue");
      const squadB = makeTeam("Squad B — LO & Partner", mk("Mark Murfin", "Squad Lead"), [
        mk("Shane Morton", "SWE"), mk("Justo Medina", "SWE"),
        mk("Nicolás Gabrieloni", "SWE"), mk("Gabriel Abalde", "SWE"), mk("Simon Schroeder", "SWE"),
        mk("Esteban Caccin", "SWE"), mk("Valentín Sigaudo", "SWE — Crombie"), mk("Marcos Iglesias", "SWE — Crombie"), open("SWE"),
      ], [], null, "cyan");
      const squadC = makeTeam("Squad C — Money Movement", mk("Andrew Shubitowski", "Squad Lead (Interim)"), [
        mk("Julia Cheng", "SWE"), mk("Francisco Cajal", "SWE"),
        mk("Joaquín Giacusa", "SWE"), mk("Leonardo Gilli", "SWE"), mk("Dante Kaddarian", "SWE"),
        mk("Mark Cameron", "SWE"), open("SWE"),
      ], [], null, "teal");
      const squadD = makeTeam("Squad D — Underwriting, CX & Internal Ops", mk("Andrew Shubitowski", "Squad Lead (Interim)"), [
        mk("Konrad Rywelski", "SWE"), mk("Kostiantyn Ustinov", "SWE"),
        mk("Nicolás Muller", "SWE"), mk("Daniel Villalobos", "SWE"), mk("Ornella Grigolato", "SWE"),
        mk("Luisina Escobar", "SWE"), mk("Julián Pérez", "SWE"), mk("Matías Peressutti", "SWE — Crombie"),
        mk("Patrick Williams", "SWE (starts 8/17)"), open("SWE"),
      ], [], null, "emerald");
      const deliverySquads = makeTeam("Delivery Squads", null, [], [squadA, squadB, squadC, squadD], null, "indigo");

      const platform = makeTeam("Platform / Infra / Data Engineering", mk("Vakhtang Koroghlishvili", "Lead"), [
        mk("Suren Avaduta", "Engineer"), mk("Goutham Baikadi", "Engineer"), mk("Luis Ramos", "Engineer — Crombie"),
        mk("Miguel Storani", "Engineer — Crombie"), mk("Facundo Sartori", "Engineer — Crombie"), open("SRE"),
      ], [], null, "slate");
      const ai = makeTeam("AI", mk("Kevin Cao", "Lead"), [
        mk("Facundo Yoris", "Engineer — Crombie"), mk("Franco Galfré", "Engineer — Crombie"),
      ], [], null, "violet");
      const quality = makeTeam("Quality", open("Lead QA"), [
        mk("Waldemar Galizzi", "QA — Crombie"), mk("Roque Glisci", "QA — Crombie"), mk("Juan Godoy", "QA — Crombie"),
      ], [], null, "rose");
      const security = makeTeam("Security", open("Security Lead"), [
        makePerson("Founding Security Engineer", "to hire", null, true),
      ], [], null, "amber");
      const horizontals = makeTeam("Horizontals", null, [], [platform, ai, quality, security], null, "indigo");

      const functionalAnalysts = makeTeam("Functional Analysts", null, [
        mk("Eugenia Damy", "Analyst — Crombie"), mk("Martín Eusebio", "Analyst — Crombie"), mk("Lucía Monti", "Analyst — Crombie"),
        mk("Joel Esidin", "Analyst — Crombie"), mk("Juan Ramirez Curiel", "Analyst — Crombie"),
      ], [], null, "cyan");
      const programDesign = makeTeam("Program & Design", null, [
        mk("Paula De Grazia", "Program — Crombie"), mk("Guillermo Plank", "Program — Crombie"),
        mk("Andy Wakdikar", "Design"), mk("Gavin Zuschlag", "Design"),
      ], [], null, "pink");
      const dataAnalytics = makeTeam("Data Analytics & Reporting", null, [mk("Mia Movida", "Analytics")], [], null, "emerald");
      const serviceDeskPE = makeTeam("Service Desk", null, [
        mk("Conrado Gunthardt", "Developer — Crombie"), mk("Agustín Cabrera", "Developer — Crombie"), mk("Gimena Escalante", "Developer — Crombie"),
        mk("Emanuel Forlin", "Developer — Crombie"), mk("Nicolás Fridman", "Developer — Crombie"), mk("Santino Pinnola", "Developer"),
        mk("Pablo Basualdo Arcati", "Developer"),
      ], [], null, "slate");
      const supporting = makeTeam("Supporting Teams", null, [], [functionalAnalysts, programDesign, dataAnalytics, serviceDeskPE], null, "orange");

      const product = makeTeam("Product", mk("Erica Sands", "VP Product"), [], [deliverySquads], null, "cyan");
      const engineering = makeTeam("Engineering", mk("Andrew Shubitowski", "VP Engineering"), [
        mk("Ryan Morrison", "Strategic Initiatives Lead"),
        mk("Kameron Fisher", "Corporate IT"),
        mk("David Talbird", "Architecture & Integration"),
        open("Engineering Manager"), open("Engineering Manager"),
      ], [horizontals, supporting], null, "indigo");

      // ───────── MARKETING — Stephanie Bunting (reports to Leo) ─────────
      const marketing = makeTeam("Marketing", mk("Stephanie Bunting", "Head of Marketing"), [
        mk("Alexandra Chekouras-Scurti"),
      ], [], null, "pink");

      // ───────── BUSINESS DEVELOPMENT — Leo Loomie ─────────
      const bizDev = makeTeam("Business Development", mk("Leo Loomie", "Head of Business Development"), [
        mk("Alex Laitamaki"), mk("Jeff Burns"), mk("Matt Wildman"), mk("Seth Cohen"), mk("Stacie Cappadonna"),
      ], [marketing], null, "blue");

      // ───────── ROLL-UP: Dom, Jonathan, and Lee report to Mark; Hayle reports to Lee ─────────
      const cooBranch = makeTeam("COO", mk("Jonathan Spinetto", "COO"), [], [operations, clientSuccess, product, engineering, bizDev], null, "violet");
      const chiefOfStaff = makeTeam("Chief of Staff", mk("Leeson Lee", "Chief of Staff"), [], [cx], null, "blue");
      const financialProducts = makeTeam("Financial Products", mk("Dom Savino", "EVP, Financial Products"), [
        mk("Drew Santorella-Doyle", "Capital Markets"),
      ], [], null, "amber");
      const management = makeTeam("NFTY", mk("Mark Schacknies", "CEO, Co-Founder"), [], [cooBranch, chiefOfStaff, financialProducts], null, "blue");

      const placedNames = collectPersonNames([management]);
      const placedList = [...placedNames];
      const seen = new Set();
      const unallocatedPeople = roster
        .filter(person => !isRemovedPerson(person.name))
        .filter(person => !isNamePlaced(person.name, placedNames) && !isPlacedPerson(person.name))
        .filter(person => !placedList.some(placed => namesAreSamePerson(person.name, placed)))
        .filter(person => {
          const key = person.name.toLowerCase().trim();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .map(person => makePerson(person.name, person.title || person.role || "", person.workingHours ?? null, person.isTBD, person.photoUrl ?? null));

      const unallocated = makeTeam("Unallocated", null, unallocatedPeople, [], null, "slate");

      return [management, unallocated];
    }

    function cleanSheetName(raw) {
      if (!raw) return null;
      const cleaned = String(raw)
        .replace(/\s*\([^)]*\)\s*/g, " ")
        .replace(/\s*-\s*PC Lead/i, "")
        .replace(/\s+/g, " ")
        .trim();
      return cleaned || null;
    }

    function sheetPerson(roster, p, raw, defaultTitle) {
      const name = cleanSheetName(raw);
      if (!name) return null;
      let title = defaultTitle;
      if (/PC Lead/i.test(raw || "")) title = "Partner Care Lead";
      else if (/\(cnxt\)/i.test(raw || "")) title = `${defaultTitle} (Connext)`;
      else if (/email\/chat/i.test(raw || "")) title = `${defaultTitle} (Email/Chat)`;
      else if (/Moder/i.test(raw || "")) title = `${defaultTitle} (Moderator)`;
      return p(name, title, name.split(/\s+/)[0].toLowerCase());
    }

    function peopleFrom(roster, p, names, title) {
      return (names || []).map(n => sheetPerson(roster, p, n, title)).filter(Boolean);
    }

    function collectPersonNames(teams, into = new Set()) {
      (teams || []).forEach(t => {
        if (t.head?.name) into.add(t.head.name.toLowerCase().trim());
        (t.people || []).forEach(person => {
          if (person?.name) into.add(person.name.toLowerCase().trim());
        });
        collectPersonNames(t.subteams || [], into);
      });
      return into;
    }

    function isNamePlaced(name, placedNames) {
      if (!name) return false;
      const n = name.toLowerCase().trim();
      if (placedNames.has(n)) return true;
      for (const placed of placedNames) {
        if (n === placed || n.startsWith(placed + " ") || placed.startsWith(n + " ")) return true;
        const nParts = n.split(/\s+/);
        const pParts = placed.split(/\s+/);
        if (nParts[0] === pParts[0] && nParts[nParts.length - 1] === pParts[pParts.length - 1]) return true;
      }
      return false;
    }

    // Source: POD 2.0 sheet — https://docs.google.com/spreadsheets/d/1kbH6rHjjgjG9mF5NONsRXUdrlah3zFdY1AOOgIYkDTM
    function buildPodsUnderHayle(roster, p) {
      const colors = ["orange", "amber", "rose", "pink", "violet", "indigo", "blue", "cyan", "teal", "emerald", "green", "slate"];
      const podDefs = [
        {
          num: 1, lender: "West Cap", leader: "Lauren Moffo", color: colors[0],
          aes: ["Victoria DeLuce"],
          cxms: ["Francesca Venezia", "Kenney Jean-Gilles", "Niall Cummins", "Steve Wynne", "Denise Cortez", "Stacy Phillips", "Kristina Wilson", "Jessica Pascale", "Jade Wheel", "Joseph Araque (cnxt)", "Karina Rodriguez"],
          support: ["Denise Moul - PC Lead", "Sha Payton-Thompson", "Franchezka Tugonon (Moder)", "Ronnie Seroyla (Moder)", "Levie Siega (Moder)", "Elizer Martinez (Moder)", "Jefferson Draper (Moder)", "Rojohn Mobe (Moder)", "Shiela Jaim (Moder)", "Jeniffer Grande (Moder)", "Claudine Encio (Moder)", "Milken Alcover (Moder)", "Marimel Gubalane Fuentes (Moder)", "Darlin Erica Arias Yongco (Moder)"],
          pq: ["Ma. Lousiah Cadiah Arceo", "Divina Bagayao", "Luisa Fernanda Saavedra Piraneque", "Camilo santos Rodriguez", "Arianne Marie Fontanilla", "Angelica Mae Pascual"],
        },
        {
          num: 2, lender: "Truss", leader: "Aaron Walton", color: colors[1],
          aes: ["Victoria DeLuce"],
          cxms: ["Megan Gray", "Kaela Cho", "Laura Molina"],
          support: ["Joyce Brode", "Emmett Collins"],
          pq: ["Nelson Francisco", "Juan Sebastian Pedroza", "Catalina Leon"],
        },
        {
          num: 3, lender: "CMG", leader: "Amy DeFruscio", color: colors[2],
          aes: ["Victoria DeLuce"],
          cxms: ["Mandy Brandon", "Callie Partain", "Daniel Caminksy"],
          support: ["Aly Hunt", "Juan Diego Kahez (email/chat)"],
          pq: ["Francis Angeles", "Mailyn Vanessa Stor"],
        },
        {
          num: 4, lender: "CCM", leader: "Kara Salinas", color: colors[3],
          aes: ["Seth Cohen"],
          cxms: ["Briana Stockett", "Alejandra Torres (cnxt)"],
          support: ["Laura Elasivich", "Shelton Colter", "Zaldie Tulop"],
          pq: ["Katherine Marabulas", "Charis De Guzman"],
        },
        {
          num: 5, lender: "Nexa", leader: "Tiffany Wirfs", color: colors[4],
          aes: ["Seth Cohen"],
          cxms: ["Karen Jones", "Stephany Perez (cnxt)"],
          support: ["Kate Hutchinson", "Elda Marie Arupo"],
          pq: ["Jonamie Gumayagay", "Desiree Macutay", "Elizabeth Williams"],
        },
        {
          num: 6, lender: "PL Nest", leader: "Rebecca Slawter", color: colors[5],
          aes: ["Matt Wildman", "Derek Cioffi", "Jared Gordon", "James Brower", "Alex Aiello", "Nick Chene", "Chase Pfeffer"],
          cxms: ["Vu Nguyen", "Priscilla Feliciano"],
          support: ["Isabel Carvajales", "Kendall Sparrow", "Cielo Delabajan", "Christine Aragon (chat/email)"],
          pq: ["Juan Marticorena", "Ran Tiglao"],
        },
        {
          num: 7, lender: "Broker Core", leader: "Jessica Grayson", color: colors[6],
          aes: ["Matt Wildman", "Derek Cioffi", "Jared Gordon", "James Brower", "Alex Aiello", "Nick Chene", "Stacie Cappadonna", "Chase Pfeffer", "Victoria Deluce (CMG JVs, CapitalM)"],
          cxms: ["Heather Atkins", "Mikalyn Robinson", "Luis Miranda (cnxt)", "Brena Heiser", "Heena Patel", "Denise Renteria", "Jake Allen", "Jade Gilbert", "Valerie Medina", "Rachel Reber", "Krystal Collar", "Lissette Fernandez", "Hali Snyder", "Shenylee Villavencio (cnxt)"],
          support: ["Jan Michael Santiago - PC Lead", "Batesh Mahmud", "Jeannie Beier", "Nevaeh Chavez", "AJ Pecson", "Gemivir De Vera (email/chat)", "Marilou Tumambo (email/chat)", "Jastin Tupas (email/chat)", "Angelique Israel (email/chat)", "Angelica Joy Reyes (email/chat)", "Reniel Palaganas (email/chat)", "Jeffrey Canlas (email/chat)", "Vladimir Daanoy (email/chat)", "Ma. Christine Flores (email/chat)", "Gina Mae Tenerife (email/chat)", "Juan Camilo Roa (email/chat)", "Laura Mancipe Robles (email/chat)"],
          pq: ["Ruth Abiegail Lalic", "Jimmark Avillon", "Lina Fajardo", "Jose Alejandro Castro Acuna", "Daniel Alejandro Lopez Urbina", "Jonathan Enrique Quiroz Jiménez", "Laura Nathaly Mendez Onrisa"],
        },
        { num: 8, lender: "Loan Depot", note: "9/3", leader: null, color: colors[7], aes: [], cxms: [], support: [], pq: [], tbd: true },
        { num: 9, lender: "Plaza", note: "Sept", leader: null, color: colors[8], aes: [], cxms: [], support: [], pq: [], tbd: true },
        { num: 10, lender: "theLender", note: "Sept", leader: null, color: colors[9], aes: [], cxms: [], support: [], pq: [], tbd: true },
        { num: 11, lender: "Mutual of Omaha", note: "Sept", leader: null, color: colors[10], aes: [], cxms: [], support: [], pq: [], tbd: true },
        { num: 12, lender: "OCMBC", note: "TBD", leader: null, color: colors[11], aes: [], cxms: [], support: [], pq: [], tbd: true },
      ];

      const podTeams = podDefs.map(def => {
        const label = def.note ? `POD ${def.num} — ${def.lender} (${def.note})` : `POD ${def.num} — ${def.lender}`;
        const head = def.leader
          ? p(def.leader, "Pod Leader", def.leader.split(/\s+/)[0].toLowerCase())
          : makePerson("TBD", "Pod Leader", null, true);
        const subteams = [];
        const cxms = peopleFrom(roster, p, def.cxms, "CXM");
        if (cxms.length) subteams.push(makeTeam("CXMs", null, cxms, [], null, def.color));
        const support = peopleFrom(roster, p, def.support, "Partner Care");
        if (support.length) subteams.push(makeTeam("Partner Care", null, support, [], null, def.color));
        const pq = peopleFrom(roster, p, def.pq, "PQ / Processing");
        if (pq.length) subteams.push(makeTeam("PQ / Processing", null, pq, [], null, def.color));
        const aes = peopleFrom(roster, p, def.aes, "Account Executive");
        return makeTeam(label, head, aes, subteams, null, def.color);
      });

      return makeTeam("PODs", p("Hayle Kluesner", "PODs Manager", "hayle"), [], podTeams, null, "orange");
    }

    const updateTeamR = (list, id, upd) => list.map(t => t.id === id ? { ...t, ...upd } : { ...t, subteams: updateTeamR(t.subteams || [], id, upd) });
    const deleteTeamR = (list, id) => list.filter(t => t.id !== id).map(t => ({ ...t, subteams: deleteTeamR(t.subteams || [], id) }));
    const addPersonR = (list, id) => list.map(t => t.id === id ? { ...t, people: [...(t.people || []), makePerson("New Person")] } : { ...t, subteams: addPersonR(t.subteams || [], id) });
    const addSubteamR = (list, id) => list.map(t => t.id === id ? { ...t, subteams: [...(t.subteams || []), makeTeam("New Team")] } : { ...t, subteams: addSubteamR(t.subteams || [], id) });
    const updatePersonR = (list, tid, up) => list.map(t => t.id === tid ? { ...t, people: (t.people || []).map(p => p.id === up.id ? up : p) } : { ...t, subteams: updatePersonR(t.subteams || [], tid, up) });
    const deletePersonR = (list, tid, pid) => list.map(t => t.id === tid ? { ...t, people: (t.people || []).filter(p => p.id !== pid) } : { ...t, subteams: deletePersonR(t.subteams || [], tid, pid) });
    const toggleCollapseR = (list, id) => list.map(t => t.id === id ? { ...t, collapsed: !t.collapsed } : { ...t, subteams: toggleCollapseR(t.subteams || [], id) });
    const expandAllR = (list) => list.map(t => ({ ...t, collapsed: false, subteams: expandAllR(t.subteams || []) }));

    function excisePerson(list, personId) {
      let found = null;
      const strip = (teams) => teams.map(t => {
        let next = { ...t };
        if (t.head?.id === personId) { found = t.head; next.head = null; }
        next.people = (t.people || []).filter(p => { if (p.id === personId) { found = p; return false; } return true; });
        next.subteams = strip(t.subteams || []);
        return next;
      });
      return [strip(list), found];
    }

    function injectPersonPeople(list, teamId, person) {
      return list.map(t => t.id === teamId ? { ...t, people: [...(t.people || []), person] } : { ...t, subteams: injectPersonPeople(t.subteams || [], teamId, person) });
    }
    function injectPersonHead(list, teamId, person) {
      return list.map(t => t.id === teamId ? { ...t, head: person } : { ...t, subteams: injectPersonHead(t.subteams || [], teamId, person) });
    }

    const COLOR_HEX = {
      yellow: "#ca8a04", purple: "#9333ea", green: "#16a34a", pink: "#db2777",
      blue: "#2563eb", red: "#dc2626", cyan: "#0891b2", orange: "#ea580c",
      slate: "#475569", violet: "#7c3aed", emerald: "#059669", amber: "#d97706",
      rose: "#e11d48", indigo: "#4f46e5", teal: "#0d9488",
    };
    const CARD_W = 236;
    const CARD_H = 142;
    const ORG_H = 86;
    const H_GAP = 26;
    const V_GAP = 62;
    const DEFAULT_EXPAND_DEPTH = 2;

    const Maximize = ({ size = 24, className }) => <svg {...svgProps(size, className)}><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>;
    const MoreVertical = ({ size = 24, className }) => <svg {...svgProps(size, className)}><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>;

    function teamColorKey(team, fallback = "blue") {
      return (team && team.color && COLOR_HEX[team.color]) ? team.color : fallback;
    }
    function colorHex(key) {
      return COLOR_HEX[key] || COLOR_HEX.blue;
    }

    function findTeamById(list, id) {
      for (const t of list || []) {
        if (t.id === id) return t;
        const found = findTeamById(t.subteams || [], id);
        if (found) return found;
      }
      return null;
    }

    function findPersonMeta(list, personId, parent = null) {
      for (const t of list || []) {
        if (t.head?.id === personId) return { team: t, person: t.head, isHead: true, parent };
        const member = (t.people || []).find(p => p.id === personId);
        if (member) return { team: t, person: member, isHead: false, parent };
        const nested = findPersonMeta(t.subteams || [], personId, t);
        if (nested) return nested;
      }
      return null;
    }

    function flattenTeams(list, acc = []) {
      (list || []).forEach(t => {
        acc.push(t);
        flattenTeams(t.subteams || [], acc);
      });
      return acc;
    }

    function personVisible(person, showOpenRoles) {
      return person && (showOpenRoles || !person.isTBD);
    }

    function buildChartNodeFromTeam(team, inheritedColor, showOpenRoles, depth) {
      const color = teamColorKey(team, inheritedColor);
      const children = [];
      (team.people || []).filter(p => personVisible(p, showOpenRoles)).forEach(p => {
        children.push({
          id: p.id,
          kind: "person",
          person: p,
          teamId: team.id,
          teamName: team.name,
          color,
          isHead: false,
          children: [],
          depth: depth + 1,
        });
      });
      (team.subteams || []).forEach(st => {
        if (st.name === "Unallocated") return;
        const child = buildChartNodeFromTeam(st, color, showOpenRoles, depth + 1);
        if (child) children.push(child);
      });
      if (personVisible(team.head, showOpenRoles)) {
        return {
          id: team.head.id,
          kind: "person",
          person: team.head,
          teamId: team.id,
          teamName: team.name,
          color,
          isHead: true,
          children,
          depth,
        };
      }
      return {
        id: "team:" + team.id,
        kind: "org",
        person: null,
        teamId: team.id,
        teamName: team.name,
        color,
        isHead: false,
        children,
        depth,
      };
    }

    function buildChartForest(teams, showOpenRoles) {
      const roots = [];
      (teams || []).forEach(t => {
        if (t.name === "Unallocated") return;
        roots.push(buildChartNodeFromTeam(t, teamColorKey(t, "blue"), showOpenRoles, 0));
      });
      return roots;
    }

    function walkChart(nodes, fn, parent = null) {
      (nodes || []).forEach(n => {
        fn(n, parent);
        walkChart(n.children, fn, n);
      });
    }

    function findChartNode(nodes, id) {
      for (const n of nodes || []) {
        if (n.id === id) return n;
        const found = findChartNode(n.children, id);
        if (found) return found;
      }
      return null;
    }

    function ancestorIdsFor(nodes, targetId, trail = []) {
      for (const n of nodes || []) {
        if (n.id === targetId) return trail;
        const found = ancestorIdsFor(n.children, targetId, trail.concat(n.id));
        if (found) return found;
      }
      return null;
    }

    function collectDefaultCollapsed(nodes, into = new Set()) {
      walkChart(nodes, (n) => {
        if (n.depth >= DEFAULT_EXPAND_DEPTH && (n.children || []).length) into.add(n.id);
      });
      return into;
    }

    function nodeHeight(node) {
      return node.kind === "org" ? ORG_H : CARD_H;
    }

    function measureChart(node, collapsed) {
      const kids = (!collapsed.has(node.id) && node.children) ? node.children : [];
      if (!kids.length) {
        node._w = CARD_W;
        return CARD_W;
      }
      const total = kids.reduce((sum, ch) => sum + measureChart(ch, collapsed), 0) + H_GAP * (kids.length - 1);
      node._w = Math.max(CARD_W, total);
      return node._w;
    }

    function placeChart(node, left, top, collapsed, positions, links) {
      const x = left + (node._w - CARD_W) / 2;
      const h = nodeHeight(node);
      positions.push({ node, x, y: top, w: CARD_W, h });
      const kids = (!collapsed.has(node.id) && node.children) ? node.children : [];
      if (!kids.length) return;
      const childTop = top + h + V_GAP;
      let cursor = left;
      const childCenters = [];
      kids.forEach(ch => {
        placeChart(ch, cursor, childTop, collapsed, positions, links);
        childCenters.push({ x: cursor + ch._w / 2, y: childTop });
        cursor += ch._w + H_GAP;
      });
      links.push({
        fromX: x + CARD_W / 2,
        fromY: top + h,
        children: childCenters,
      });
    }

    function layoutForest(roots, collapsed) {
      const positions = [];
      const links = [];
      let left = 40;
      let maxH = 0;
      roots.forEach(root => {
        measureChart(root, collapsed);
        placeChart(root, left, 56, collapsed, positions, links);
        left += root._w + 80;
      });
      positions.forEach(p => { maxH = Math.max(maxH, p.y + p.h); });
      return { positions, links, width: Math.max(left, 800), height: Math.max(maxH + 80, 600) };
    }

    function SiftAvatar({ person, size = 52, color }) {
      if (person?.photoUrl) {
        return <img src={person.photoUrl} alt="" className="sift-avatar" style={{ width: size, height: size }} />;
      }
      const initials = getInitials(person?.name);
      return (
        <div className="sift-avatar sift-avatar-fallback" style={{ width: size, height: size, background: color, fontSize: size * 0.34 }}>
          {person?.isTBD ? "?" : initials}
        </div>
      );
    }

    function EditPersonDrawer({ person, teams, meta, onClose, onSave, onDelete, onMove, onMakeHead, onAddPerson, onAddSubteam }) {
      const [draft, setDraft] = useState(() => normalizePerson({ ...person }));
      const teamOptions = flattenTeams(teams).filter(t => t.name !== "NFTY" || true);
      const save = () => { onSave(normalizePerson({ ...draft })); onClose(); };
      return (
        <div className="sift-drawer" onClick={e => e.stopPropagation()}>
          <div className="sift-drawer-head">
            <div>
              <div className="sift-drawer-kicker">{meta?.team?.name || "Person"}</div>
              <div className="sift-drawer-title">{person.isTBD ? "Open role" : person.name}</div>
            </div>
            <button className="sift-icon-btn" onClick={onClose} aria-label="Close"><X size={16} /></button>
          </div>
          <div className="sift-drawer-body">
            <label>Name<input value={draft.name} onChange={e => setDraft({ ...draft, name: e.target.value })} /></label>
            <label>Title<input value={draft.title || ""} onChange={e => setDraft({ ...draft, title: e.target.value })} /></label>
            <label>Working hours<input value={draft.workingHours || ""} onChange={e => setDraft({ ...draft, workingHours: e.target.value || null })} placeholder="Mon–Fri 9am–5pm" /></label>
            <label className="sift-check"><input type="checkbox" checked={!!draft.isTBD} onChange={e => setDraft({ ...draft, isTBD: e.target.checked })} /> Open / TBD role</label>
            <div className={`sift-photo-drop ${draft.photoUrl ? "has-photo" : ""}`}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f?.type.startsWith("image/")) { const r = new FileReader(); r.onload = ev => setDraft(d => ({ ...d, photoUrl: ev.target.result })); r.readAsDataURL(f); } }}
              onClick={() => { const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.onchange = e => { const f = e.target.files?.[0]; if (f) { const r = new FileReader(); r.onload = ev => setDraft(d => ({ ...d, photoUrl: ev.target.result })); r.readAsDataURL(f); } }; i.click(); }}>
              {draft.photoUrl ? <><img src={draft.photoUrl} alt="" /><span>Photo added</span><button onClick={e => { e.stopPropagation(); setDraft(d => ({ ...d, photoUrl: null })); }}>Remove</button></> : <span>Drop a photo or click to browse</span>}
            </div>
            <label>Move to team
              <select defaultValue={meta?.team?.id || ""} onChange={e => { if (e.target.value) onMove(person.id, e.target.value); }}>
                {teamOptions.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </label>
            <div className="sift-drawer-actions">
              <button className="sift-btn" onClick={save}>Save</button>
              {!meta?.isHead && meta?.team && <button className="sift-btn ghost" onClick={() => { onMakeHead(person.id, meta.team.id); onClose(); }}>Make team lead</button>}
              {meta?.team && <button className="sift-btn ghost" onClick={() => onAddPerson(meta.team.id)}>Add person</button>}
              {meta?.team && <button className="sift-btn ghost" onClick={() => onAddSubteam(meta.team.id)}>Add team</button>}
              <button className="sift-btn danger" onClick={() => { if (confirm("Delete " + person.name + "?")) { onDelete(); onClose(); } }}>Delete</button>
            </div>
          </div>
        </div>
      );
    }

    function SiftPersonCard({ node, selected, focused, collapsed, draggingId, dropTargetId, onSelect, onToggle, onExpandAll, onFocusHere, onDragStart, onDropPerson, onDropHead }) {
      const person = node.person;
      const title = person.title || person.role || "";
      const hex = colorHex(node.color);
      const reports = (node.children || []).length;
      const isCollapsed = collapsed.has(node.id);
      return (
        <div
          className={`sift-card ${person.isTBD ? "is-open" : ""} ${selected ? "is-selected" : ""} ${focused ? "is-focused" : ""} ${dropTargetId === node.id ? "is-drop" : ""}`}
          style={{ width: CARD_W, height: CARD_H, borderColor: hex }}
          data-node-id={node.id}
          draggable
          onDragStart={e => { e.dataTransfer.setData("personId", person.id); e.dataTransfer.effectAllowed = "move"; onDragStart(person.id); }}
          onDragOver={e => { e.preventDefault(); e.stopPropagation(); }}
          onDrop={e => {
            e.preventDefault(); e.stopPropagation();
            const pid = e.dataTransfer.getData("personId");
            if (!pid || pid === person.id) return;
            if (e.shiftKey && node.isHead) onDropHead(pid, node.teamId);
            else onDropPerson(pid, node.teamId);
          }}
          onClick={e => { e.stopPropagation(); onSelect(person.id); }}
        >
          <div className="sift-card-accent" style={{ background: hex }} />
          <SiftAvatar person={person} color={hex} />
          <div className="sift-card-dept" style={{ color: hex }}>{node.teamName}</div>
          <div className={`sift-card-name ${person.isTBD ? "is-open" : ""}`}>{person.isTBD ? (person.name === "TBD" || person.name === "Open" ? "Open role" : person.name) : person.name}</div>
          <div className="sift-card-title">{person.isTBD ? (title || "Open role") : (title || "Team member")}</div>
          {person.workingHours && <div className="sift-card-hours"><Clock size={11} />{person.workingHours}</div>}
          <div className="sift-card-foot">
            {reports > 0 ? (
              <button className="sift-reports" onClick={e => { e.stopPropagation(); onToggle(node.id); }}>
                <Users size={13} />
                <span>{reports} {reports === 1 ? "report" : "reports"}</span>
                {isCollapsed ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
              </button>
            ) : <span className="sift-reports muted">No reports</span>}
            <button className="sift-icon-btn" onClick={e => { e.stopPropagation(); onSelect(person.id); }} aria-label="Card actions"><MoreVertical size={14} /></button>
          </div>
          {selected && (
            <div className="sift-card-menu" onClick={e => e.stopPropagation()}>
              {reports > 0 && <button onClick={() => onExpandAll(node.id)}>Expand all reports</button>}
              <button onClick={() => onFocusHere(node.id)}>Start from here</button>
            </div>
          )}
        </div>
      );
    }

    function SiftOrgCard({ node, selected, collapsed, dropTargetId, onSelectTeam, onToggle, onDropPerson }) {
      const hex = colorHex(node.color);
      const reports = (node.children || []).length;
      const isCollapsed = collapsed.has(node.id);
      return (
        <div
          className={`sift-org-card ${selected ? "is-selected" : ""} ${dropTargetId === node.id ? "is-drop" : ""}`}
          style={{ width: CARD_W, height: ORG_H, borderColor: hex }}
          data-node-id={node.id}
          onDragOver={e => { e.preventDefault(); e.stopPropagation(); }}
          onDrop={e => {
            e.preventDefault(); e.stopPropagation();
            const pid = e.dataTransfer.getData("personId");
            if (pid) onDropPerson(pid, node.teamId);
          }}
          onClick={e => { e.stopPropagation(); onSelectTeam(node.teamId); }}
        >
          <div className="sift-card-accent" style={{ background: hex }} />
          <div className="sift-org-kicker">Team</div>
          <div className="sift-org-name">{node.teamName}</div>
          <div className="sift-card-foot">
            {reports > 0 ? (
              <button className="sift-reports" onClick={e => { e.stopPropagation(); onToggle(node.id); }}>
                <Users size={13} />
                <span>{reports} {reports === 1 ? "person" : "people"}</span>
                {isCollapsed ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
              </button>
            ) : <span className="sift-reports muted">Empty team</span>}
          </div>
        </div>
      );
    }

    function buildPrintRows(teams, dept = "", reportsTo = "", rows = []) {
      teams.forEach(t => {
        const deptName = dept || t.name;
        if (t.head && !t.head.isTBD) {
          rows.push({ name: t.head.name, title: t.head.title || t.head.role || "", dept: t.name, reportsTo, isHead: true });
        }
        (t.people || []).filter(p => !p.isTBD).forEach(p => {
          rows.push({ name: p.name, title: p.title || p.role || "", dept: t.name, reportsTo: t.head ? t.head.name : reportsTo, isHead: false });
        });
        buildPrintRows(t.subteams || [], deptName, t.head ? t.head.name : reportsTo, rows);
      });
      return rows;
    }

    function PrintLayout({ teams }) {
      const grouped = useMemo(() => {
        const map = {};
        const walkTop = (list, topDept) => list.forEach(t => {
          const key = topDept || t.name;
          if (t.head && !t.head.isTBD) { (map[key] = map[key] || []).push({ name: t.head.name, title: t.head.title || t.head.role || "", team: t.name, reportsTo: "", isHead: true }); }
          (t.people || []).filter(p => !p.isTBD).forEach(p => { (map[key] = map[key] || []).push({ name: p.name, title: p.title || p.role || "", team: t.name, reportsTo: t.head?.name || "", isHead: false }); });
          walkTop(t.subteams || [], key);
        });
        teams.forEach(div => walkTop(div.subteams || [], ""));
        return map;
      }, [teams]);

      const depts = Object.keys(grouped);

      return (
        <div className="print-only p-6">
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, borderBottom: "2px solid #1e3a5f", paddingBottom: 10 }}>
            <div style={{ fontWeight: 700, fontSize: 20, color: "#1e3a5f", letterSpacing: 1 }}>NFTY — Aug 26, 2026</div>
            <div style={{ marginLeft: "auto", fontSize: 10, color: "#666" }}>{new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px 16px" }}>
            {depts.map(dept => (
              <div key={dept} style={{ breakInside: "avoid", marginBottom: 4 }}>
                <div style={{ background: "#1e3a5f", color: "white", fontWeight: 700, fontSize: 8, letterSpacing: 0.5, padding: "2px 6px", borderRadius: "3px 3px 0 0", textTransform: "uppercase" }}>{dept}</div>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 7.5 }}>
                  <thead>
                    <tr style={{ background: "#f0f4f8" }}>
                      <th style={{ padding: "1px 4px", textAlign: "left", fontWeight: 600, color: "#444", borderBottom: "1px solid #ddd", width: "55%" }}>Name</th>
                      <th style={{ padding: "1px 4px", textAlign: "left", fontWeight: 600, color: "#444", borderBottom: "1px solid #ddd", width: "45%" }}>Team</th>
                    </tr>
                  </thead>
                  <tbody>
                    {grouped[dept].map((r, i) => (
                      <tr key={i} style={{ background: r.isHead ? "#eef4ff" : (i % 2 === 0 ? "#fff" : "#fafafa"), borderBottom: "1px solid #eee" }}>
                        <td style={{ padding: "1px 4px", fontWeight: r.isHead ? 700 : 400, color: r.isHead ? "#1e3a5f" : "#222" }}>{r.isHead ? "★ " : ""}{r.name}</td>
                        <td style={{ padding: "1px 4px", color: "#555" }}>{r.team}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 14, fontSize: 8, color: "#999", textAlign: "center", borderTop: "1px solid #eee", paddingTop: 6 }}>
            NFTYDoor Organization Chart · ★ · Printed {new Date().toLocaleString()}
          </div>
        </div>
      );
    }

    function PasswordGate({ children }) {
      const [authed, setAuthed] = useState(() => {
        try { return sessionStorage.getItem(AUTH_KEY) === "1"; } catch { return false; }
      });
      const [pw, setPw] = useState("");
      const [err, setErr] = useState(false);

      const submit = (e) => {
        e.preventDefault();
        if (pw === SITE_PASSWORD) {
          try { sessionStorage.setItem(AUTH_KEY, "1"); } catch { /* ignore */ }
          setAuthed(true);
          setErr(false);
        } else {
          setErr(true);
        }
      };

      if (authed) return children;

      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
          <form onSubmit={submit} className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 w-full max-w-sm space-y-4">
            <div className="flex flex-col items-center gap-3">
              <NFTYDoorLogo size={48} />
              <h1 className="text-xl font-bold text-gray-800">NFTY — Aug 26, 2026</h1>
              <p className="text-sm text-gray-500 text-center">Team access — anyone with the password can view and edit. Changes save for everyone.</p>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="password" autoFocus className={`w-full pl-9 pr-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${err ? "border-red-300" : "border-gray-200"}`} placeholder="Password" value={pw} onChange={e => { setPw(e.target.value); setErr(false); }} />
            </div>
            {err && <p className="text-xs text-red-600 text-center">Incorrect password. Please try again.</p>}
            <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition">Unlock</button>
          </form>
        </div>
      );
    }

    function NFTYOrgChart() {
      const [teams, setTeams] = useState(loadSavedData);
      const [search, setSearch] = useState("");
      const [searchOpen, setSearchOpen] = useState(false);
      const [exportMsg, setExportMsg] = useState("");
      const [showOpenRoles, setShowOpenRoles] = useState(true);
      const [saveStatus, setSaveStatus] = useState("saved");
      const [cloudState, setCloudState] = useState("loading");
      const [collapsed, setCollapsed] = useState(null);
      const [collapseReady, setCollapseReady] = useState(false);
      const [selectedId, setSelectedId] = useState(null);
      const [selectedTeamId, setSelectedTeamId] = useState(null);
      const [focusId, setFocusId] = useState(null);
      const [rootFocusId, setRootFocusId] = useState(null);
      const [draggingId, setDraggingId] = useState(null);
      const [dropTargetId, setDropTargetId] = useState(null);
      const [zoomLabel, setZoomLabel] = useState(100);
      const [unallocatedOpen, setUnallocatedOpen] = useState(false);
      const saveTimer = useRef(null);
      const teamsRef = useRef(teams);
      teamsRef.current = teams;
      const viewportRef = useRef(null);
      const canvasRef = useRef(null);
      const viewRef = useRef({ x: 40, y: 20, scale: 0.9 });
      const panRef = useRef(null);
      const layoutRef = useRef({ positions: [], width: 800, height: 600 });

      const applyView = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const { x, y, scale } = viewRef.current;
        canvas.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
        setZoomLabel(Math.round(scale * 100));
      };

      useEffect(() => {
        let cancelled = false;
        (async () => {
          try {
            const res = await fetchCloudState();
            if (cancelled) return;
            if (res.status === 503) {
              setTeams(loadSavedData());
              setCloudState("off");
              return;
            }
            if (res.status === 404) {
              const local = teamsRef.current || loadSavedData();
              setTeams(prev => prev || local);
              const up = await saveCloudState(local);
              if (cancelled) return;
              setCloudState(up.ok ? "ready" : "error");
              return;
            }
            if (!res.ok) {
              setTeams(loadSavedData());
              setCloudState("error");
              return;
            }
            const data = await res.json();
            if (data && data.payload != null) {
              setTeams(normalizeTeams(data.payload));
              try {
                if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(data.payload));
              } catch { /* ignore */ }
              setCloudState("ready");
              return;
            }
            const local = teamsRef.current || loadSavedData();
            setTeams(prev => prev || local);
            const up = await saveCloudState(local);
            if (cancelled) return;
            setCloudState(up.ok ? "ready" : "error");
          } catch {
            if (cancelled) return;
            setTeams(loadSavedData());
            setCloudState("off");
          }
        })();
        return () => { cancelled = true; };
      }, []);

      useEffect(() => {
        if (!teams) return;
        setSaveStatus("saving");
        if (saveTimer.current) clearTimeout(saveTimer.current);
        saveTimer.current = setTimeout(() => {
          const normalized = normalizeTeams(teams);
          try {
            if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
            setSaveStatus("saved");
          } catch {
            setSaveStatus("error");
          }
          if (cloudState === "ready") {
            saveCloudState(normalized).then((res) => {
              if (!res.ok) console.warn("Shared cloud save failed:", res.status);
            }).catch((err) => {
              console.warn("Shared cloud save failed:", err);
            });
          }
        }, 600);
      }, [teams, cloudState]);

      const set = fn => setTeams(prev => fn(prev));

      const handleMovePerson = (personId, targetTeamId) => {
        setTeams(prev => {
          const meta = findPersonMeta(prev, personId);
          if (meta?.team?.id === targetTeamId && !meta.isHead) return prev;
          const [stripped, person] = excisePerson(prev, personId);
          if (!person) return prev;
          return injectPersonPeople(stripped, targetTeamId, person);
        });
      };

      const handleMakeHead = (personId, targetTeamId) => {
        setTeams(prev => {
          const [stripped, person] = excisePerson(prev, personId);
          if (!person) return prev;
          let next = stripped;
          const findHead = (list) => {
            for (const t of list) {
              if (t.id === targetTeamId) return t.head;
              const found = findHead(t.subteams || []);
              if (found) return found;
            }
            return null;
          };
          const existingHead = findHead(next);
          if (existingHead) {
            next = injectPersonPeople(next, targetTeamId, existingHead);
            next = updateTeamR(next, targetTeamId, { head: null });
          }
          return injectPersonHead(next, targetTeamId, person);
        });
      };

      const forest = useMemo(() => teams ? buildChartForest(teams, showOpenRoles) : [], [teams, showOpenRoles]);
      const collapsedSet = collapsed || collectDefaultCollapsed(forest);

      useEffect(() => {
        if (!forest.length) return;
        setCollapsed(prev => {
          if (prev && [...prev].some(id => findChartNode(forest, id))) return prev;
          return collectDefaultCollapsed(forest);
        });
        setCollapseReady(true);
      }, [forest]);

      const visibleForest = useMemo(() => {
        if (!rootFocusId) return forest;
        const node = findChartNode(forest, rootFocusId);
        return node ? [node] : forest;
      }, [forest, rootFocusId]);

      const layout = useMemo(() => layoutForest(visibleForest, collapsedSet), [visibleForest, collapsedSet]);
      layoutRef.current = layout;

      const searchMatches = useMemo(() => {
        if (!teams || !search.trim()) return [];
        const q = search.toLowerCase();
        return flattenPeople(teams).filter(p => {
          const title = p.title || p.role || "";
          return p.name.toLowerCase().includes(q) || title.toLowerCase().includes(q) || (p.workingHours || "").toLowerCase().includes(q);
        }).slice(0, 12);
      }, [search, teams]);

      const openRoles = useMemo(() => teams ? collectOpenRoles(teams) : [], [teams]);
      const totalPeople = useMemo(() => {
        if (!teams) return 0;
        let c = 0;
        const walk = list => list.forEach(t => { if (t.head && (showOpenRoles || !t.head.isTBD)) c++; c += (t.people || []).filter(p => showOpenRoles || !p.isTBD).length; walk(t.subteams || []); });
        walk(teams);
        return c;
      }, [teams, showOpenRoles]);

      const unallocatedTeam = teams?.find(t => t.name === "Unallocated");
      const selectedMeta = selectedId && teams ? findPersonMeta(teams, selectedId) : null;
      const selectedTeam = selectedTeamId && teams ? findTeamById(teams, selectedTeamId) : null;

      const fitView = () => {
        const vp = viewportRef.current;
        if (!vp) return;
        const { width, height } = layoutRef.current;
        const pad = 48;
        const fitted = Math.min(1.05, Math.max(0.1, Math.min((vp.clientWidth - pad) / Math.max(width, 1), (vp.clientHeight - pad) / Math.max(height, 1))));
        const narrow = vp.clientWidth < 720;
        const scale = narrow ? Math.max(fitted, 0.82) : fitted;
        const root = layoutRef.current.positions[0];
        if (narrow && root && scale > fitted + 0.01) {
          viewRef.current = {
            scale,
            x: vp.clientWidth / 2 - (root.x + root.w / 2) * scale,
            y: 28,
          };
        } else {
          viewRef.current = {
            scale,
            x: (vp.clientWidth - width * scale) / 2,
            y: 24,
          };
        }
        applyView();
      };

      const focusNode = (id) => {
        const pos = layoutRef.current.positions.find(p => p.node.id === id);
        const vp = viewportRef.current;
        if (!pos || !vp) return;
        const scale = Math.max(viewRef.current.scale, 0.85);
        viewRef.current = {
          scale,
          x: vp.clientWidth / 2 - (pos.x + pos.w / 2) * scale,
          y: vp.clientHeight / 2 - (pos.y + pos.h / 2) * scale,
        };
        applyView();
        setFocusId(id);
      };

      const revealPerson = (personId) => {
        const ancestors = ancestorIdsFor(forest, personId) || [];
        setRootFocusId(null);
        setCollapsed(prev => {
          const next = new Set(prev || collectDefaultCollapsed(forest));
          ancestors.forEach(id => next.delete(id));
          return next;
        });
        setSelectedId(null);
        setSearchOpen(false);
        setTimeout(() => focusNode(personId), 40);
      };

      useEffect(() => {
        if (!collapseReady) return;
        const t = setTimeout(fitView, 30);
        const onResize = () => fitView();
        window.addEventListener("resize", onResize);
        return () => { clearTimeout(t); window.removeEventListener("resize", onResize); };
      }, [collapseReady, rootFocusId]);

      useEffect(() => {
        const vp = viewportRef.current;
        if (!vp) return;
        const onWheel = (e) => {
          e.preventDefault();
          const rect = vp.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          const my = e.clientY - rect.top;
          const old = viewRef.current.scale;
          const next = Math.min(1.8, Math.max(0.1, old * (e.deltaY > 0 ? 0.92 : 1.08)));
          viewRef.current = {
            scale: next,
            x: mx - (mx - viewRef.current.x) * (next / old),
            y: my - (my - viewRef.current.y) * (next / old),
          };
          applyView();
        };
        vp.addEventListener("wheel", onWheel, { passive: false });
        return () => vp.removeEventListener("wheel", onWheel);
      }, [collapseReady]);

      const zoomBy = (factor) => {
        const vp = viewportRef.current;
        if (!vp) return;
        const old = viewRef.current.scale;
        const next = Math.min(1.8, Math.max(0.1, old * factor));
        const mx = vp.clientWidth / 2;
        const my = vp.clientHeight / 2;
        viewRef.current = {
          scale: next,
          x: mx - (mx - viewRef.current.x) * (next / old),
          y: my - (my - viewRef.current.y) * (next / old),
        };
        applyView();
      };

      const onPointerDown = (e) => {
        if (e.button !== 0) return;
        if (e.target.closest(".sift-card, .sift-org-card, .sift-drawer, .sift-zoom, .sift-minimap, button, input, select, a")) return;
        panRef.current = { x: e.clientX, y: e.clientY, vx: viewRef.current.x, vy: viewRef.current.y };
        e.currentTarget.setPointerCapture?.(e.pointerId);
      };
      const onPointerMove = (e) => {
        if (!panRef.current) return;
        viewRef.current = {
          ...viewRef.current,
          x: panRef.current.vx + (e.clientX - panRef.current.x),
          y: panRef.current.vy + (e.clientY - panRef.current.y),
        };
        applyView();
      };
      const onPointerUp = () => { panRef.current = null; };

      const toggleNode = (id) => {
        setCollapsed(prev => {
          const next = new Set(prev || collectDefaultCollapsed(forest));
          if (next.has(id)) next.delete(id); else next.add(id);
          return next;
        });
      };

      const expandAllUnder = (id) => {
        const node = findChartNode(forest, id);
        if (!node) return;
        setCollapsed(prev => {
          const next = new Set(prev || collectDefaultCollapsed(forest));
          walkChart([node], n => next.delete(n.id));
          return next;
        });
      };

      const handleExport = () => {
        navigator.clipboard.writeText(JSON.stringify(teams, null, 2)).then(() => { setExportMsg("Copied!"); setTimeout(() => setExportMsg(""), 2000); }).catch(() => setExportMsg("Copy failed"));
      };
      const handleExportCSV = () => {
        const rows = [["Name", "Title", "Working Hours", "Team", "Reports To", "Status"]];
        const walk = (list, reportsTo) => list.forEach(t => {
          const mgr = t.head ? t.head.name : reportsTo;
          if (t.head) rows.push([t.head.name, t.head.title || t.head.role || "", t.head.workingHours || "", t.name, reportsTo || "", t.head.isTBD ? "Open Role" : "Filled"]);
          (t.people || []).forEach(p => rows.push([p.name, p.title || p.role || "", p.workingHours || "", t.name, mgr || "", p.isTBD ? "Open Role" : "Filled"]));
          walk(t.subteams || [], mgr);
        });
        walk(teams, "");
        const csv = rows.map(r => r.map(c => `"${(c || "").replace(/"/g, '""')}"`).join(",")).join("\n");
        const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "NFTYDoor-Org-Chart.csv"; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
      };
      const handleImport = () => {
        const json = prompt("Paste JSON org data:"); if (!json) return;
        try { setTeams(JSON.parse(json)); setCollapseReady(false); } catch { alert("Invalid JSON"); }
      };
      const handlePrint = () => {
        setTeams(ts => {
          const ex = expandAllR(ts);
          setTimeout(() => {
            try {
              window.print();
            } catch (e) {
              alert("Print failed. Try Ctrl+P (or Cmd+P) to open the print dialog.");
            }
          }, 400);
          return ex;
        });
      };

      const savePerson = (person) => {
        if (!selectedMeta) return;
        if (selectedMeta.isHead) set(ts => updateTeamR(ts, selectedMeta.team.id, { head: person }));
        else set(ts => updatePersonR(ts, selectedMeta.team.id, person));
      };
      const deleteSelected = () => {
        if (!selectedMeta) return;
        if (selectedMeta.isHead) set(ts => updateTeamR(ts, selectedMeta.team.id, { head: null }));
        else set(ts => deletePersonR(ts, selectedMeta.team.id, selectedMeta.person.id));
        setSelectedId(null);
      };

      return (
        <div className="sift-app">
          <style>{`
            @media print {
              body{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}
              .no-print{display:none!important}
              .print-only{display:block!important}
              @page{size:landscape;margin:0.5in}
            }
            .print-only{display:none}
            .sift-app{height:100vh;display:flex;flex-direction:column;background:#eef1f5;color:#1f2937;font-family:Inter,system-ui,sans-serif;overflow:hidden}
            .sift-top{background:#fff;border-bottom:1px solid #e5e7eb;z-index:40}
            .sift-top-row{display:flex;align-items:center;gap:12px;padding:10px 16px;flex-wrap:wrap}
            .sift-brand{display:flex;align-items:center;gap:10px;min-width:180px}
            .sift-brand h1{font-size:16px;font-weight:700;margin:0;letter-spacing:-0.02em}
            .sift-brand p{margin:0;font-size:11px;color:#6b7280}
            .sift-search{position:relative;flex:1;min-width:220px;max-width:420px}
            .sift-search input{width:100%;border:1px solid #d1d5db;border-radius:8px;padding:8px 12px 8px 34px;font-size:13px;background:#f9fafb}
            .sift-search input:focus{outline:2px solid #93c5fd;background:#fff}
            .sift-search .sift-search-icon{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:#9ca3af}
            .sift-search-menu{position:absolute;top:calc(100% + 4px);left:0;right:0;background:#fff;border:1px solid #e5e7eb;border-radius:10px;box-shadow:0 12px 30px rgba(15,23,42,.12);max-height:320px;overflow:auto;z-index:50}
            .sift-search-menu button{display:flex;flex-direction:column;align-items:flex-start;width:100%;padding:8px 12px;border:0;background:transparent;text-align:left;cursor:pointer}
            .sift-search-menu button:hover{background:#eff6ff}
            .sift-search-menu strong{font-size:13px}
            .sift-search-menu span{font-size:11px;color:#6b7280}
            .sift-actions{display:flex;align-items:center;gap:8px;margin-left:auto;flex-wrap:wrap}
            .sift-pill{font-size:11px;padding:4px 8px;border-radius:999px;font-weight:600}
            .sift-btn,.sift-tool{border:1px solid #d1d5db;background:#fff;border-radius:8px;padding:6px 10px;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:#374151}
            .sift-btn:hover,.sift-tool:hover{background:#f3f4f6}
            .sift-btn.primary,.sift-tool.primary{background:#2563eb;border-color:#2563eb;color:#fff}
            .sift-btn.ghost{background:#f8fafc}
            .sift-btn.danger{color:#b91c1c;border-color:#fecaca}
            .sift-hint{padding:6px 16px;background:#f8fafc;border-top:1px solid #f1f5f9;font-size:12px;color:#64748b}
            .sift-stage{flex:1;position:relative;overflow:hidden;background-color:#f4f6f8;background-image:radial-gradient(#d7dee7 1px, transparent 1px);background-size:18px 18px;cursor:grab}
            .sift-stage:active{cursor:grabbing}
            .sift-canvas{position:absolute;left:0;top:0;transform-origin:0 0}
            .sift-lines{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
            .sift-card,.sift-org-card{position:relative;background:#fff;border:1.5px solid #cbd5e1;border-radius:12px;box-shadow:0 1px 2px rgba(15,23,42,.06);padding:18px 12px 10px;cursor:pointer;user-select:none}
            .sift-card:hover,.sift-org-card:hover{box-shadow:0 8px 20px rgba(15,23,42,.1)}
            .sift-card.is-selected,.sift-org-card.is-selected,.sift-card.is-focused{box-shadow:0 0 0 3px rgba(37,99,235,.28),0 8px 20px rgba(15,23,42,.1)}
            .sift-card.is-focused{animation:siftPulse 1.2s ease}
            .sift-card.is-drop,.sift-org-card.is-drop{outline:2px dashed #2563eb;background:#eff6ff}
            .sift-card.is-open{border-style:dashed;background:#fffbeb}
            .sift-card-accent{position:absolute;left:0;right:0;top:0;height:4px;border-radius:12px 12px 0 0}
            .sift-avatar{position:absolute;top:-18px;left:50%;transform:translateX(-50%);border-radius:999px;object-fit:cover;border:3px solid #fff;box-shadow:0 1px 4px rgba(15,23,42,.15);background:#fff}
            .sift-avatar-fallback{display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700}
            .sift-card-dept{margin-top:18px;font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
            .sift-card-name{font-size:15px;font-weight:700;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
            .sift-card-name.is-open{color:#b45309}
            .sift-card-title,.sift-card-hours{font-size:12px;color:#6b7280;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px}
            .sift-card-hours{display:flex;align-items:center;gap:4px;margin-top:2px}
            .sift-card-foot{display:flex;align-items:center;justify-content:space-between;margin-top:10px;gap:8px}
            .sift-reports{display:inline-flex;align-items:center;gap:5px;border:0;background:transparent;color:#2563eb;font-size:11px;font-weight:600;cursor:pointer;padding:0;min-width:0}
            .sift-reports.muted,.sift-reports .muted{color:#94a3b8;font-weight:500}
            .sift-icon-btn{border:0;background:transparent;color:#94a3b8;cursor:pointer;padding:2px;border-radius:6px}
            .sift-icon-btn:hover{background:#f1f5f9;color:#334155}
            .sift-org-kicker{margin-top:8px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#94a3b8;font-weight:700}
            .sift-org-name{font-size:14px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
            .sift-card-menu{position:absolute;right:8px;bottom:36px;background:#fff;border:1px solid #e5e7eb;border-radius:8px;box-shadow:0 10px 24px rgba(15,23,42,.12);display:flex;flex-direction:column;min-width:150px;z-index:5}
            .sift-card-menu button{border:0;background:transparent;text-align:left;padding:8px 10px;font-size:12px;cursor:pointer}
            .sift-card-menu button:hover{background:#f8fafc}
            .sift-zoom{position:absolute;right:16px;bottom:16px;display:flex;flex-direction:column;gap:6px;z-index:20}
            .sift-zoom button{width:36px;height:36px;border-radius:8px;border:1px solid #d1d5db;background:#fff;cursor:pointer;font-weight:700}
            .sift-minimap{position:absolute;right:60px;bottom:16px;width:160px;height:100px;background:rgba(255,255,255,.92);border:1px solid #d1d5db;border-radius:8px;overflow:hidden;z-index:20}
            .sift-minimap svg{width:100%;height:100%}
            .sift-drawer{position:absolute;top:0;right:0;width:min(360px,100%);height:100%;background:#fff;border-left:1px solid #e5e7eb;box-shadow:-12px 0 30px rgba(15,23,42,.08);z-index:30;display:flex;flex-direction:column}
            .sift-drawer-head{display:flex;justify-content:space-between;align-items:flex-start;padding:16px;border-bottom:1px solid #f1f5f9}
            .sift-drawer-kicker{font-size:11px;color:#64748b;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
            .sift-drawer-title{font-size:18px;font-weight:700}
            .sift-drawer-body{padding:16px;display:flex;flex-direction:column;gap:10px;overflow:auto}
            .sift-drawer-body label{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:600;color:#475569}
            .sift-drawer-body input,.sift-drawer-body select{border:1px solid #d1d5db;border-radius:8px;padding:8px;font-size:13px;font-weight:500;color:#111827}
            .sift-check{flex-direction:row!important;align-items:center;gap:8px!important}
            .sift-photo-drop{border:1.5px dashed #cbd5e1;border-radius:10px;padding:12px;text-align:center;font-size:12px;color:#64748b;cursor:pointer}
            .sift-photo-drop.has-photo{display:flex;align-items:center;justify-content:center;gap:8px;border-color:#86efac;background:#f0fdf4;color:#166534}
            .sift-photo-drop img{width:36px;height:36px;border-radius:999px;object-fit:cover}
            .sift-drawer-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
            .sift-unalloc{position:absolute;left:16px;right:16px;bottom:16px;max-width:720px;background:#fff;border:1px solid #d1d5db;border-radius:12px;box-shadow:0 10px 24px rgba(15,23,42,.08);z-index:18}
            .sift-unalloc-head{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;cursor:pointer;font-size:12px;font-weight:700}
            .sift-unalloc-body{display:flex;gap:8px;flex-wrap:wrap;padding:0 12px 12px;max-height:140px;overflow:auto}
            .sift-chip{display:flex;align-items:center;gap:6px;border:1px solid #e5e7eb;border-radius:999px;padding:4px 8px;background:#f8fafc;font-size:12px;cursor:grab}
            .sift-team-panel{position:absolute;top:12px;left:12px;background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:10px 12px;z-index:19;box-shadow:0 8px 20px rgba(15,23,42,.08);font-size:12px}
            @keyframes siftPulse{0%{box-shadow:0 0 0 0 rgba(37,99,235,.45)}100%{box-shadow:0 0 0 12px rgba(37,99,235,0)}}
            @media (max-width:720px){
              .sift-minimap{display:none}
              .sift-unalloc{left:8px;right:56px;bottom:8px}
              .sift-zoom{right:8px;bottom:64px}
              .sift-drawer{width:100%}
              .sift-brand h1{font-size:14px}
              .sift-hint{font-size:11px}
            }
          `}</style>

          <div className="no-print sift-top">
            <div className="sift-top-row">
              <div className="sift-brand">
                <NFTYDoorLogo size={32} />
                <div>
                  <h1>NFTY Org Chart</h1>
                  <p>{totalPeople} people · {openRoles.length} open roles</p>
                </div>
              </div>
              <div className="sift-search">
                <span className="sift-search-icon"><Search size={15} /></span>
                <input
                  placeholder="Search people, titles, or hours"
                  value={search}
                  onChange={e => { setSearch(e.target.value); setSearchOpen(true); }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={e => {
                    if (e.key === "Enter" && searchMatches[0]) revealPerson(searchMatches[0].id);
                    if (e.key === "Escape") { setSearch(""); setSearchOpen(false); }
                  }}
                />
                {searchOpen && search.trim() && (
                  <div className="sift-search-menu">
                    {searchMatches.length === 0 && <button type="button">No matches</button>}
                    {searchMatches.map(p => (
                      <button type="button" key={p.id} onClick={() => revealPerson(p.id)}>
                        <strong>{p.name}</strong>
                        <span>{p.title || "Team member"}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="sift-actions">
                {cloudState === "loading" && <span className="sift-pill" style={{ background: "#f1f5f9", color: "#475569" }}>Cloud…</span>}
                {cloudState === "ready" && <span className="sift-pill" style={{ background: "#e0e7ff", color: "#3730a3" }}>Shared</span>}
                {cloudState === "off" && <span className="sift-pill" style={{ background: "#f1f5f9", color: "#64748b" }}>Local only</span>}
                {cloudState === "error" && <span className="sift-pill" style={{ background: "#fee2e2", color: "#b91c1c" }}>Cloud error</span>}
                <span className="sift-pill" style={{ background: saveStatus === "saved" ? "#dcfce7" : saveStatus === "saving" ? "#fef3c7" : "#fee2e2", color: saveStatus === "saved" ? "#166534" : saveStatus === "saving" ? "#92400e" : "#b91c1c" }}>
                  {saveStatus === "saved" ? "Saved" : saveStatus === "saving" ? "Saving…" : "Save failed"}
                </span>
                <button className="sift-tool" onClick={() => setShowOpenRoles(v => !v)}>{showOpenRoles ? <Eye size={14} /> : <EyeOff size={14} />}{openRoles.length} Open</button>
                {rootFocusId && <button className="sift-tool" onClick={() => setRootFocusId(null)}>Show full org</button>}
                <button className="sift-tool" onClick={() => set(ts => [...ts, makeTeam("New Division")])}><Plus size={14} />Division</button>
                <button className="sift-tool primary" onClick={handlePrint}><Printer size={14} />Print</button>
                <button className="sift-tool" onClick={handleExportCSV}><Download size={14} />Excel</button>
                <button className="sift-tool" onClick={handleExport}><Copy size={14} />{exportMsg || "JSON"}</button>
                <button className="sift-tool" onClick={handleImport}>Import</button>
              </div>
            </div>
            <div className="sift-hint">Drag the canvas to pan · scroll to zoom · search jumps to a person · drop a card on a manager to reassign · Shift-drop on a lead to make them the team lead</div>
          </div>

          <div
            className="no-print sift-stage"
            ref={viewportRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            onClick={() => { setSelectedId(null); setSelectedTeamId(null); setSearchOpen(false); }}
            onDragOver={e => e.preventDefault()}
          >
            <div className="sift-canvas" ref={canvasRef} style={{ width: layout.width, height: layout.height }}>
              <svg className="sift-lines" width={layout.width} height={layout.height}>
                {layout.links.map((link, i) => {
                  const midY = link.fromY + V_GAP / 2;
                  const xs = link.children.map(c => c.x);
                  const minX = Math.min(...xs);
                  const maxX = Math.max(...xs);
                  return (
                    <g key={i} stroke="#94a3b8" strokeWidth="1.6" fill="none">
                      <path d={`M ${link.fromX} ${link.fromY} V ${midY}`} />
                      {link.children.length > 1 && <path d={`M ${minX} ${midY} H ${maxX}`} />}
                      {link.children.map((c, ci) => <path key={ci} d={`M ${c.x} ${midY} V ${c.y}`} />)}
                    </g>
                  );
                })}
              </svg>
              {layout.positions.map(pos => pos.node.kind === "person" ? (
                <div key={pos.node.id} style={{ position: "absolute", left: pos.x, top: pos.y }}>
                  <SiftPersonCard
                    node={pos.node}
                    selected={selectedId === pos.node.id}
                    focused={focusId === pos.node.id}
                    collapsed={collapsedSet}
                    draggingId={draggingId}
                    dropTargetId={dropTargetId}
                    onSelect={id => { setSelectedId(id); setSelectedTeamId(null); }}
                    onToggle={toggleNode}
                    onExpandAll={expandAllUnder}
                    onFocusHere={id => { setRootFocusId(id); setCollapsed(prev => { const n = new Set(prev || collectDefaultCollapsed(forest)); n.delete(id); return n; }); }}
                    onDragStart={setDraggingId}
                    onDropPerson={handleMovePerson}
                    onDropHead={handleMakeHead}
                  />
                </div>
              ) : (
                <div key={pos.node.id} style={{ position: "absolute", left: pos.x, top: pos.y }}>
                  <SiftOrgCard
                    node={pos.node}
                    selected={selectedTeamId === pos.node.teamId}
                    collapsed={collapsedSet}
                    dropTargetId={dropTargetId}
                    onSelectTeam={id => { setSelectedTeamId(id); setSelectedId(null); }}
                    onToggle={toggleNode}
                    onDropPerson={handleMovePerson}
                  />
                </div>
              ))}
            </div>

            <div className="sift-zoom">
              <button type="button" onClick={() => zoomBy(1.15)} aria-label="Zoom in">+</button>
              <button type="button" onClick={() => zoomBy(0.87)} aria-label="Zoom out">−</button>
              <button type="button" onClick={fitView} aria-label="Fit chart" title={`${zoomLabel}%`}><Maximize size={14} /></button>
            </div>

            <div className="sift-minimap" onClick={e => e.stopPropagation()}>
              <svg viewBox={`0 0 ${layout.width} ${layout.height}`} preserveAspectRatio="xMidYMid meet">
                {layout.positions.map(p => (
                  <rect key={p.node.id} x={p.x} y={p.y} width={p.w} height={p.h} rx="8" fill={p.node.id === focusId ? "#2563eb" : "#cbd5e1"} />
                ))}
              </svg>
            </div>

            {selectedMeta && (
              <EditPersonDrawer
                person={selectedMeta.person}
                teams={teams}
                meta={selectedMeta}
                onClose={() => setSelectedId(null)}
                onSave={savePerson}
                onDelete={deleteSelected}
                onMove={handleMovePerson}
                onMakeHead={handleMakeHead}
                onAddPerson={(id) => set(ts => addPersonR(ts, id))}
                onAddSubteam={(id) => set(ts => addSubteamR(ts, id))}
              />
            )}

            {selectedTeam && !selectedMeta && (
              <div className="sift-team-panel" onClick={e => e.stopPropagation()}>
                <strong>{selectedTeam.name}</strong>
                <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                  <button className="sift-btn" onClick={() => set(ts => addPersonR(ts, selectedTeam.id))}>Add person</button>
                  <button className="sift-btn" onClick={() => set(ts => addSubteamR(ts, selectedTeam.id))}>Add team</button>
                  <button className="sift-btn danger" onClick={() => { if (confirm("Delete team '" + selectedTeam.name + "' and all contents?")) { set(ts => deleteTeamR(ts, selectedTeam.id)); setSelectedTeamId(null); } }}>Delete</button>
                </div>
              </div>
            )}

            {unallocatedTeam && (
              <div className="sift-unalloc" onClick={e => e.stopPropagation()}
                onDragOver={e => e.preventDefault()}
                onDrop={e => { e.preventDefault(); const pid = e.dataTransfer.getData("personId"); if (pid) handleMovePerson(pid, unallocatedTeam.id); }}>
                <div className="sift-unalloc-head" onClick={() => setUnallocatedOpen(v => !v)}>
                  <span>Unallocated · {(unallocatedTeam.people || []).filter(p => showOpenRoles || !p.isTBD).length}</span>
                  <span>{unallocatedOpen ? "Hide" : "Show"}</span>
                </div>
                {unallocatedOpen && (
                  <div className="sift-unalloc-body">
                    {(showOpenRoles ? (unallocatedTeam.people || []) : (unallocatedTeam.people || []).filter(p => !p.isTBD)).map(p => (
                      <div key={p.id} className="sift-chip" draggable
                        onDragStart={e => { e.dataTransfer.setData("personId", p.id); e.dataTransfer.effectAllowed = "move"; }}
                        onClick={() => setSelectedId(p.id)}>
                        {p.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <PrintLayout teams={teams} />
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<PasswordGate><NFTYOrgChart /></PasswordGate>);