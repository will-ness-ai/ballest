// The Campaigns: player-made runs of Workshop Maps that we curate and rank the way the game
// ranks a Circuit season (GLOSSARY.md, "Campaign"). The game knows nothing of them, so this
// list is the only place one exists. Adding one is one entry here (docs/site.md); the
// tests in test/campaigns.test.ts fail on a list that doesn't hold together.
//
// A Campaign's standings are a derived board, OverallCampaign_<slug>, worked out on every
// read from its Maps' boards (db/boards.ts). The Overall prefix makes it a points board to
// isPoints and board_kind with no special case.
import type { WorkshopMap } from "./rows";
import { isPfid, mapBoard, safeImg } from "./rules";

export interface Campaign {
  /* its path, /campaign/<slug>: lowercase words joined by - */
  slug: string;
  title: string;
  /* the maker, as their Workshop name reads */
  creator: string;
  /* the maker's Steam ID */
  creatorId: string;
  /* the Maps by Workshop ID, or an Event board by its id (EVENTS), in the maker's order */
  maps: ReadonlyArray<string>;
  /* listed first wherever Campaigns are, whatever its player count */
  pinned?: boolean;
  /* the Workshop ID of a public Steam collection holding its Maps, whose Subscribe to all is
     the one way Steam subscribes to several Maps at once */
  collection?: string;
}

/* An Event board (GLOSSARY.md) a Campaign can hold as one of its Maps: a one-off event's
   Steam board, which the collector reads once (EVENT_BOARDS in tools/campaign_common.py). */
export interface EventBoard {
  /* how a Campaign's maps and its paths name it: lowercase words joined by - */
  id: string;
  /* its Steam board */
  board: string;
  title: string;
  /* its picture, one of the site's own files, in place of a Map's Workshop preview */
  picture: string | null;
  /* the folder of its own static page beside the site, which its card links in place of a
     Map page (viewerHref) */
  viewer: string;
}

export const EVENTS: ReadonlyArray<EventBoard> = [
  {
    id: "leth-trial-1",
    board: "Map_LethTrial_01",
    title: "Leth Trial #1",
    picture: "/leth/screenshot.jpg",
    viewer: "leth",
  },
];

export const eventOf = (id: string) => EVENTS.find((e) => e.id === id) ?? null;

export const eventOfBoard = (board: string) => EVENTS.find((e) => e.board === board) ?? null;

/* the board of one of a Campaign's Maps: an Event's own, else the Workshop Map's */
export const campaignMapBoard = (id: string) => eventOf(id)?.board ?? mapBoard(id);

/* makers of more than one Campaign, each written once */
const HABIBAL = { creator: "habibal223366977", creatorId: "76561199154600151" };
const RAINCAKE = { creator: "Raincake", creatorId: "76561198324121617" };
const ACTION_JACKSON = { creator: "Action Jackson", creatorId: "76561198008697957" };

export const CAMPAIGNS: ReadonlyArray<Campaign> = [
  {
    slug: "solar-trials",
    title: "Solar Trials",
    ...HABIBAL,
    collection: "3805419594",
    maps: [
      "3805399883",
      "3805394429",
      "3805391903",
      "3805383837",
      "3805286915",
      "3805279771",
      "3805274484",
      "3805269048",
      "3805413302",
    ],
  },
  {
    slug: "velocity-trials",
    title: "Velocity Trials",
    ...HABIBAL,
    collection: "3803939147",
    maps: ["3803908791", "3803910868", "3803919944", "3803929459", "3803937353"],
  },
  {
    slug: "tilted-campaign",
    title: "Tilted Campaign",
    creator: "Helvetica Standard",
    creatorId: "76561198329712885",
    maps: ["3818800453", "3818796364", "3818793772", "3818792773"],
  },
  {
    slug: "miniblack",
    title: "Miniblack",
    ...RAINCAKE,
    maps: [
      "3811078255",
      "3811099010",
      "3811155056",
      "3812300011",
      "3812315670",
      "3812537702",
      "3813953489",
      "3814363275",
      "3814672448",
      "3815119058",
    ],
  },
  {
    slug: "ajc",
    title: "AJC",
    ...ACTION_JACKSON,
    maps: ["3646349274", "3737890903", "3744752972", "3762695115", "3788055152"],
  },
  {
    slug: "aj",
    title: "AJ",
    ...ACTION_JACKSON,
    maps: [
      "3619755748",
      "3595665408",
      "3591825761",
      "3592062662",
      "3591823909",
      "3591813905",
      "3604397166",
      "3620234858",
      "3624133638",
      "3642850471",
    ],
  },
  {
    slug: "hydro",
    title: "Hydro",
    ...ACTION_JACKSON,
    maps: ["3594957354", "3595338265", "3598520302", "3628579558", "3802390659"],
  },
  {
    slug: "ancient",
    title: "Ancient",
    ...ACTION_JACKSON,
    maps: ["3602760496", "3603850726", "3609081915", "3637508568"],
  },
  {
    slug: "madhouse",
    title: "Madhouse",
    ...ACTION_JACKSON,
    maps: ["3619178150", "3626117259", "3631235757", "3746019892"],
  },
  {
    slug: "neon",
    title: "Neon",
    ...ACTION_JACKSON,
    maps: ["3613242012", "3620833811", "3626852353", "3748587455"],
  },
  {
    slug: "ninja",
    title: "Ninja",
    ...ACTION_JACKSON,
    maps: ["3605138459", "3607096927", "3612357898"],
  },
  {
    slug: "minitower",
    title: "MiniTower",
    ...ACTION_JACKSON,
    maps: ["3622417599", "3623062895", "3623920896"],
  },
  {
    slug: "speedway",
    title: "Speedway",
    ...ACTION_JACKSON,
    maps: ["3627401234", "3627753428", "3629139384"],
  },
  {
    slug: "8p",
    title: "8p",
    ...ACTION_JACKSON,
    maps: ["3640116850", "3640654366", "3640866380", "3642152991", "3642195386"],
  },
  {
    slug: "escape",
    title: "Escape",
    creator: "Slati Jnr",
    creatorId: "76561198047392190",
    maps: ["3603923125", "3605632707", "3614673281"],
  },
  {
    slug: "numbers",
    title: "Numbers",
    creator: "Acehole Viscunty",
    creatorId: "76561199344200746",
    maps: [
      "3802885119",
      "3802896653",
      "3802928235",
      "3802938803",
      "3802951860",
      "3803134364",
      "3803232786",
      "3803242804",
      "3803265605",
      "3803278949",
    ],
  },
  {
    slug: "3-piece",
    title: "3 Piece",
    creator: "NeM™",
    creatorId: "76561198004413594",
    maps: [
      "3803993639",
      "3803996533",
      "3803998516",
      "3804003840",
      "3804005195",
      "3804008300",
      "3804009819",
      "3804013160",
      "3804016296",
      "3804018504",
    ],
  },
  {
    slug: "u10s",
    title: "U10s",
    creator: "larsandreas2010",
    creatorId: "76561199800498989",
    maps: ["3807433356", "3807445665", "3807494763", "3807762066", "3807797202"],
  },
  {
    slug: "avg-circuit",
    title: "AVG Circuit",
    creator: "AvgRon",
    creatorId: "76561198216876299",
    maps: ["3797182398", "3798819807", "3803569863", "3808529641"],
  },
  {
    slug: "mind-trials",
    title: "Mind Trials",
    ...HABIBAL,
    collection: "3821607033",
    maps: ["3821602774", "3821588330", "3821590642", "3821598041", "3821600974"],
  },
  {
    slug: "stoxys-mini-golf",
    title: "Stoxy's mini golf",
    creator: "stoxy999",
    creatorId: "76561198055494306",
    maps: [
      "3821644937",
      "3821647288",
      "3821649079",
      "3821651434",
      "3821655060",
      "3821661000",
      "3821663568",
      "3821666331",
      "3821669040",
    ],
  },
  {
    slug: "limbo",
    title: "Limbo campaign",
    creator: "DanielProp",
    creatorId: "76561198042310114",
    maps: [
      "3820698656",
      "3820723299",
      "3820815874",
      "3821054361",
      "3821401093",
      "3821580151",
      "3821631254",
      "3821808619",
    ],
  },
  {
    slug: "leth-trials",
    title: "Leth Trials",
    creator: "Lethamyr",
    creatorId: "76561198184322235",
    maps: ["leth-trial-1"],
    pinned: true,
  },
  {
    slug: "ball-heaven-hell",
    title: "Ball Heaven and Hell",
    creator: "Mountain Dude",
    creatorId: "76561198143330287",
    maps: ["3826632790", "3826634012"],
  },
  {
    slug: "ember",
    title: "Ember",
    creator: "It’s RushiN",
    creatorId: "76561198787399085",
    maps: ["3822796847", "3823858008", "3824394514", "3825066883", "3826860369", "3833436227"],
  },
  {
    slug: "extravaganza",
    title: "Extravaganza",
    creator: "R23",
    creatorId: "76561198841036162",
    maps: ["3833648606", "3835679449", "3838047967"],
  },
  {
    slug: "ball-town",
    title: "Ball Town",
    creator: "salamanderslander",
    creatorId: "76561197998401445",
    maps: [
      "3839132075",
      "3839133296",
      "3839134316",
      "3839136670",
      "3839138284",
      "3839139536",
      "3839140852",
      "3839142633",
      "3839145159",
      "3839147032",
      "3839148612",
      "3839150609",
    ],
  },
  {
    slug: "bigblue",
    title: "Bigblue",
    ...RAINCAKE,
    collection: "3828884310",
    maps: [
      "3823875925",
      "3823913624",
      "3824440878",
      "3824526057",
      "3825257580",
      "3827613535",
      "3828291958",
      "3828880527",
    ],
  },
  {
    slug: "flux-flow",
    title: "Flux/Flow",
    creator: "CoS",
    creatorId: "76561198040723250",
    maps: [
      "3856258210",
      "3856252674",
      "3856247556",
      "3856244380",
      "3855250340",
      "3855247787",
      "3855243653",
      "3810099846",
      "3811667347",
      "3811099578",
      "3809565573",
      "3817464513",
      "3813683379",
    ],
  },
  {
    slug: "nc",
    title: "NC",
    creator: "Nickster",
    creatorId: "76561198239742404",
    maps: ["3854704261", "3854708833", "3854717076", "3854718476", "3854721031"],
  },
];

/* what is wrong with a list of Campaigns, in words; empty when it holds together */
export function campaignProblems(list: ReadonlyArray<Campaign>): Array<string> {
  const out: Array<string> = [];
  const slugs = new Set<string>();
  const homes = new Map<string, string>();
  for (const c of list) {
    if (slugs.has(c.slug)) out.push(`slug "${c.slug}" is used twice`);
    slugs.add(c.slug);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug))
      out.push(`slug "${c.slug}" is not lowercase words joined by -`);
    if (!c.maps.length) out.push(`"${c.slug}" has no Maps`);
    if (c.collection !== undefined && !isPfid(c.collection))
      out.push(`"${c.slug}" names collection "${c.collection}", which is not a Workshop ID`);
    for (const pfid of c.maps) {
      if (!isPfid(pfid) && !eventOf(pfid))
        out.push(`"${c.slug}" lists "${pfid}", which is not a Workshop ID or an Event`);
      const home = homes.get(pfid);
      if (home !== undefined) out.push(`Map ${pfid} is in "${home}" and "${c.slug}"`);
      homes.set(pfid, c.slug);
    }
  }
  return out;
}

/* how many Map previews at most a Campaign's picture lays side by side: its first Maps',
   in its order, on its banners and its share card; a Campaign of fewer Maps has a panel
   for each */
export const CAMPAIGN_MAX_PICTURES = 5;

/* a listed Campaign as a line names it (the header's sub-tabs, the site search and its jump-to
   links): its slug, title and maker, how many Maps it curates, how many players its board
   ranks, its first Map's picture, and whether the list pins it */
export interface CampaignSummary {
  slug: string;
  title: string;
  creator: string;
  maps: number;
  players: number;
  preview: string | null;
  pinned: boolean;
}

export const campaignSummary = ({
  c,
  players,
  previews,
}: {
  c: Campaign;
  players: number;
  previews: ReadonlyArray<string | null>;
}): CampaignSummary => ({
  slug: c.slug,
  title: c.title,
  creator: c.creator,
  maps: c.maps.length,
  players,
  preview: previews.find(Boolean) ?? null,
  pinned: !!c.pinned,
});

const PREFIX = "OverallCampaign_";

/* a Campaign's standings, as a board name */
export const campaignBoard = (c: Campaign) => PREFIX + c.slug;

export const campaignOf = (slug: string) => CAMPAIGNS.find((c) => c.slug === slug) ?? null;

export const campaignOfBoard = (name: string) =>
  name.startsWith(PREFIX) ? campaignOf(name.slice(PREFIX.length)) : null;

/* what an Overall board adds up, one of them, as its copy names it: a Campaign's Maps, or a
   season's Tracks */
export const unitOf = (board: string) => (campaignOfBoard(board) ? "map" : "track");

/* the Campaign a Map is in and its place there (0-based), or null; a Map is in one at most */
export function campaignOfMap(pfid: string): { campaign: Campaign; index: number } | null {
  for (const campaign of CAMPAIGNS) {
    const index = campaign.maps.indexOf(pfid);
    if (index >= 0) return { campaign, index };
  }
  return null;
}

/* a Map's number in its Campaign, as a Track's is in its season: its place in the maker's
   order, counting from 1 */
export const mapNumber = (c: Campaign, pfid: string) => c.maps.indexOf(pfid) + 1;

/* that number as the rail shows it, two digits */
export const mapNo = (c: Campaign, pfid: string) => String(mapNumber(c, pfid)).padStart(2, "0");

/* a Map's name inside its Campaign: its title after the Campaign's name, when it starts
   with it ("Solar Trials Mercury" is Mercury), else the whole title; or null when that is
   only its number ("Miniblack 01", "AJC1", or "Limbo campaign 1 of 8", which counts the Maps,
   even with one letter before the number, as in the maker's "A08 of 8"), which its label
   already gives. A dash or colon after its number, or a space before a word, leaves the name
   ("Ball Town 01 - Sunrise Garden" is Sunrise Garden, "NC01 Urban Flow" is Urban Flow). When
   what is left starts with a number that isn't its place ("Ninja0", "AJ26"), it stays whole, so
   the label doesn't read "01 0", and so does one where the Campaign's name runs on into a longer
   word ("Embers Edge", "Ember's Fury") */
export function mapName(c: Campaign, pfid: string, title: string): string | null {
  const prefix = c.title.toLowerCase();
  if (!title.toLowerCase().startsWith(prefix)) return title;
  const rest = title.slice(prefix.length);
  if (/^[\p{L}'’]/u.test(rest)) return title;
  const name = rest.trim() || title;
  const counted = /^[a-z]?(\d+) of (\d+)$/i.exec(name);
  if (counted && Number(counted[1]) === mapNumber(c, pfid) && Number(counted[2]) === c.maps.length)
    return null;
  const lead = /^\d+/.exec(name);
  if (lead === null) return name;
  if (Number(lead[0]) !== mapNumber(c, pfid)) return title;
  const named = /^(?:\s*[-–—:]\s*|\s+(?=\p{L}))(\S.*)$/u.exec(name.slice(lead[0].length));
  if (named) return named[1];
  return lead[0] === name ? null : name;
}

/* a Map's label inside its Campaign, wherever the Campaign's frame names it (the rail's
   card, the tally, the page's title): its number, then its name when it has one */
export function mapLabel(c: Campaign, pfid: string, title: string) {
  const name = mapName(c, pfid, title);
  return name === null ? mapNo(c, pfid) : `${mapNo(c, pfid)} ${name}`;
}

/* a row of a Campaign's Get the Maps checklist (components/campaign/GetMaps.tsx) */
export interface GetMapRow {
  pfid: string;
  /* its number and name as the rail gives them */
  no: string;
  name: string | null;
  pic: string;
}

/* the rows of the checklist: the page's Maps (getCampaign's, in the Campaign's order) that
   are on the Workshop, since an Event board has no Workshop page to subscribe on */
export const getMapRows = (c: Campaign, maps: ReadonlyArray<WorkshopMap>): Array<GetMapRow> =>
  maps
    .filter((m) => !eventOf(m.pfid))
    .map((m) => ({
      pfid: m.pfid,
      no: mapNo(c, m.pfid),
      name: mapName(c, m.pfid, m.title),
      pic: safeImg(m.preview),
    }));
