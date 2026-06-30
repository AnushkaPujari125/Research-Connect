// ─── User Profile ──────────────────────────────────────────────────────────
export const userProfile = {
  name: "Dr. Arjun Sharma",
  role: "Scientist",
  initials: "AS",
  email: "arjun.sharma@university.edu",
  institution: "IIT Delhi",
  researchFields: ["Machine Learning", "Computational Biology", "Data Science"],
};

// ─── Academic Metrics ──────────────────────────────────────────────────────
export const academicMetrics = {
  publications: 0,
  citations: 0,
  hIndex: 0,
  i10Index: 0,
};

// ─── Nav Menu Items ────────────────────────────────────────────────────────
export const navItems = [
  { id: "dashboard",       label: "Dashboard",       icon: "MdDashboard",       path: "/",            badge: null },
  { id: "discovery",       label: "Discovery Feed",  icon: "MdExplore",         path: "/discovery",   badge: null },
  { id: "profile",         label: "Profile",         icon: "MdPerson",          path: "/profile",     badge: null },
  { id: "publications",    label: "Publications",    icon: "MdMenuBook",        path: "/publications",badge: null },
  { id: "projects",        label: "Projects",        icon: "MdAssignment",      path: "/projects",    badge: null },
  { id: "collaborations",  label: "Collaborations",  icon: "MdGroups",          path: "/collaborations", badge: null },
  { id: "messages",        label: "Messages",        icon: "MdChat",            path: "/messages",    badge: 4   },
  { id: "notifications",   label: "Notifications",   icon: "MdNotifications",   path: "/notifications",badge: 6  },
  { id: "bookmarks",       label: "Bookmarks",       icon: "MdBookmark",        path: "/bookmarks",   badge: null },
  { id: "following",       label: "Following",       icon: "MdPersonAdd",       path: "/following",   badge: null },
  { id: "followers",       label: "Followers",       icon: "MdPeople",          path: "/followers",   badge: null },
  { id: "settings",        label: "Settings",        icon: "MdSettings",        path: "/settings",    badge: null },
];

// ─── Recommended Colleagues ────────────────────────────────────────────────
export const recommendedColleagues = [
  {
    id: 1,
    name: "Dr. Priya Nair",
    role: "Associate Professor",
    institution: "IISc Bangalore",
    fields: ["ML", "NLP"],
    initials: "PN",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    name: "Dr. Rahul Mehta",
    role: "Research Scientist",
    institution: "TIFR Mumbai",
    fields: ["Data Science", "Statistics"],
    initials: "RM",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 3,
    name: "Dr. Sneha Kapoor",
    role: "PhD Scholar",
    institution: "IIT Bombay",
    fields: ["Bioinformatics", "ML"],
    initials: "SK",
    color: "bg-green-100 text-green-700",
  },
];

// ─── Trending Publications ─────────────────────────────────────────────────
export const trendingPublications = [];

// ─── Quick Actions ─────────────────────────────────────────────────────────
export const quickActions = [
  { id: 1, label: "Update Research Fields",      path: "/settings/research" },
  { id: 2, label: "Coordinate Study Workspace",  path: "/projects/workspace" },
];

// ─── Notifications ─────────────────────────────────────────────────────────
export const notifications = [
  { id: 1, text: "Dr. Priya Nair sent you a connection request.", time: "2 min ago", read: false },
  { id: 2, text: "Your paper draft has been saved.",             time: "10 min ago", read: false },
  { id: 3, text: "New trending publication in your field.",      time: "1 hr ago",  read: true  },
];
