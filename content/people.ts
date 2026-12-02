export type Person = {
  name: string;
  role: string;
  initials: string;
  summary: string;
};

export const board: Person[] = [
  {
    name: "Sudarshan Sharma Pyakurel",
    role: "Chair, Board of Directors",
    initials: "SP",
    summary:
      "Community leader and social justice advocate working across refugee empowerment, mental health, and peacebuilding.",
  },
  {
    name: "Suraj Budathoki",
    role: "Board Member",
    initials: "SB",
    summary:
      "New Hampshire state representative, former Bhutanese refugee, business owner, and student of conflict transformation.",
  },
  {
    name: "Kailash Mishra",
    role: "Board Member",
    initials: "KM",
    summary:
      "Bhutanese American community leader engaged in organizing, youth development, advocacy, and legal education.",
  },
  {
    name: "Puspa Tiwari",
    role: "Board Member",
    initials: "PT",
    summary:
      "Community advocate supporting peacebuilding, reconciliation, and Bhutanese American civic engagement.",
  },
  {
    name: "Aarati Chapagai",
    role: "Board Member",
    initials: "AC",
    summary:
      "Bhutanese American professional active in community initiatives, youth empowerment, and civic participation.",
  },
];

export const advisors: Person[] = [
  { name: "Dr. Anneloes Smitsman", role: "Advisor", initials: "AS", summary: "Systems scientist, futurist, author, and founder of the EARTHwise Centre." },
  { name: "Theo-Spanos Dunfey", role: "Advisor", initials: "TD", summary: "Nonprofit and higher-education leader serving Global Citizens Circle." },
  { name: "Dr. Cora Quisumbing-King", role: "Advisor", initials: "CQ", summary: "Social and organizational psychologist and advocate for racial equity and immigrant rights." },
  { name: "Beena Sarwar", role: "Advisor", initials: "BS", summary: "Journalist, filmmaker, editor, and peace activist; founder and editor of Sapan News Network." },
  { name: "Dr. Daniel Chidubem Gbujie", role: "Advisor", initials: "DG", summary: "Global health consultant, climate advocate, and founder of Team 54 Project International." },
  { name: "Bill Gillett", role: "Advisor", initials: "BG", summary: "Public-policy and immigration advocate with the International Institute of New England." },
  { name: "Dr. Uzma Gul", role: "Advisor", initials: "UG", summary: "Human-rights advocate advancing gender equality and social justice." },
];

export const team: Person[] = [
  { name: "Kailash Mishra", role: "Research & Communication", initials: "KM", summary: "Supports research, public communication, and community engagement." },
  { name: "Aarati Chapagai", role: "Treasurer", initials: "AC", summary: "Supports financial stewardship and organizational initiatives." },
  { name: "Puspa Tiwari", role: "Administrative Assistant", initials: "PT", summary: "Supports administration and coordination across the initiative." },
  { name: "Thakur Kharel", role: "IT Manager", initials: "TK", summary: "Supports digital systems and technology for PIB." },
];

