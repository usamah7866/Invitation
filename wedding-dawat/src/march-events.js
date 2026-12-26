const eventDetails = {
  barat: {
    title: "Barat",
    date: "2027-03-20",
    weekday: "Saturday",
    day: 20,
    host: "Hosted by the bride’s family",
    venue: "Windsor Banquet Hall",
    address: "Hall # 6 | Garrison Country Club Halls, Cantt, Lahore Pakistan",
    mapUrl: "https://maps.app.goo.gl/Y2qVfrDE4RgfcPcs5",
  },
  walima: {
    title: "Walima",
    date: "2027-03-22",
    weekday: "Monday",
    day: 22,
    host: "Hosted by the groom’s family",
    venue: "Al-Jannat Royale Hall",
    address: "Adda plot, Raiwind Rd, Eden Park, Lahore, Pakistan",
    mapUrl: "https://maps.app.goo.gl/KADZWysCD34Vse1H7?g_st=aw",
  },
};

/** @param {"barat" | "walima" | "both"} invitation */
export function invitedEvents(invitation) {
  return invitation === "both" ? Object.values(eventDetails) : [eventDetails[invitation]];
}
