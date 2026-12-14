/** Starter videos from the WAAS Drive share until they add more in Website content. */

function drivePreview(id) {
  return `https://drive.google.com/file/d/${id}/preview`;
}

export const DEFAULT_SERVICES = [
  {
    id: 'wedding-photography',
    name: 'Wedding & Muhurtham Photography',
    summary: 'Sacred rituals and candid love stories',
    description:
      'Multi-camera coverage of muhurtham, traditional rites, bridal portraits, and family candids with cinematic colour and unobtrusive documentary style.',
    image: '',
  },
  {
    id: 'reception-photography',
    name: 'Reception & Sangeet Photography',
    summary: 'Stage, dance floor and guest portraits',
    description:
      'Low-light mastery for evening receptions and sangeet — couple entries, high-energy dance, and guest coverage ready for same-day sharing.',
    image: '',
  },
  {
    id: 'modelling-photography',
    name: 'Modelling & Fashion Photography',
    summary: 'Studio editorial and agency portfolios',
    description:
      'Lookbooks, comp cards, studio lighting, outdoor editorials, posing direction, and magazine-grade retouching for models and brands.',
    image: '',
  },
  {
    id: 'kadhu-kuthu-photography',
    name: 'Ear Piercing Ceremony Photography (Kadhu Kuthu)',
    summary: 'Thaimaman customs and family emotion',
    description:
      'Sensitive coverage of Kadhu Kuthu — maternal uncle rituals, gold studding, toddler expressions, and festive family gatherings.',
    image: '',
  },
  {
    id: 'baby-photography',
    name: 'Baby & Newborn Photography',
    summary: 'Newborn, milestone and cake smash',
    description:
      'Safe studio sets for newborns, 6-month milestones, first birthdays, and family portraits with gentle lighting and high-resolution files.',
    image: '',
  },
  {
    id: 'puberty-photography',
    name: 'Puberty & Traditional Event Photography',
    summary: 'Manjal Neerattu Vizha, half saree, seemantham',
    description:
      'Cultural coverage of puberty ceremonies, half-saree functions, baby showers, and housewarming with respect for ritual and family grouping.',
    image: '',
  },
  {
    id: 'event-photography',
    name: 'Birthday, Anniversary & Event Photography',
    summary: 'Family parties to corporate galas',
    description:
      'Birthdays, anniversaries, housewarmings, and corporate events with candid coverage, stage moments, and a private digital gallery.',
    image: '',
  },
  {
    id: 'prewedding-photography',
    name: 'Pre-Wedding & Couple Photography',
    summary: 'Destination and outdoor couple sessions',
    description:
      'Story-driven couple sessions in natural or urban settings, styled portraits, and cinematic frames for invitations and socials.',
    image: '',
  },
  {
    id: 'wedding-cinematography',
    name: 'Wedding Cinematography & 4K Films',
    summary: 'Feature films, teasers and vows',
    description:
      'Cinema-lens storytelling with gimbal sequences, vows audio, and a 4K teaser plus full feature film of the celebration.',
    image: '',
  },
  {
    id: 'candid-video',
    name: 'Candid Videography',
    summary: 'Unposed documentary films',
    description:
      'Candid video of rituals, laughter, and in-between moments — the same documentary eye as stills, in motion.',
    image: '',
  },
  {
    id: 'reels-video',
    name: 'Reels & Short Films',
    summary: 'Vertical 9:16 cinematic reels',
    description:
      'Instagram reels, highlight teasers, and short films cut for social sharing.',
    image: '',
  },
  {
    id: 'drone-videography',
    name: 'Drone & Aerial Videography',
    summary: 'Licensed 4K aerial coverage',
    description:
      'Aerial establishing shots of venues, processions, and destination locations, paired with ground cinematography.',
    image: '',
  },
];

export const STARTER_VIDEOS = [
  { id: '1Gm8OX82lYSPPBABGV3l8L9Pu4roz9UDS', title: 'Gowtham Reception, Coimbatore', category: 'Candid Video' },
  { id: '1vSps7kpUeoQfN6Rg5Miueh7goo90w9Qd', title: 'Naveen Wedding', category: 'Candid Video' },
  { id: '1gwEQPZIt7Zf4U5ag2LXWTYAgMUPSEC_I', title: 'Praveen Wedding', category: 'Candid Video' },
  { id: '1VB0pPo7smNkELA2pXi1eCXaRv2JiK8dA', title: 'Ranjeeth & Deepika Wedding', category: 'Candid Video' },
  { id: '1QDb_TNbTTKZl3XkDdGokqvM-KnwGbMQh', title: 'Wedding film', category: 'Candid Video' },
  { id: '1C4FyrYD08P9n6y-55Pxp6ZPiAZ8mwGrJ', title: 'Anikith & Karthika Wedding', category: 'Reels' },
  { id: '1CF3DeU8ycrnhXSIwymjNrg-WsAUL9PPM', title: 'Arun Reel', category: 'Reels' },
  { id: '1R7g36V7vc9X0bL3Zf_fu2aKvmx0nUGr-', title: 'EX CM Reels', category: 'Reels' },
  { id: '1CtgLrzNpy3GFzokP3Onnqx628GwIltOS', title: 'Gowtham Reel, Coimbatore', category: 'Reels' },
  { id: '1jpstLwyuPAYaatGzkhK-2oyk_DxiiS4V', title: 'Hari Wedding', category: 'Reels' },
  { id: '1eL0I9JXjtRjd7tkAmFDRPAkhyCPK9rJ_', title: 'Kathir Bharathi', category: 'Reels' },
  { id: '1gjs7I2mHh4dUuo2S0TKmAfGhEpxmUDgP', title: 'Pondy', category: 'Reels' },
  { id: '1HDeOlgMbLDOiNebi5fJ_hQ7vHAsZ5BKq', title: 'Pre-wedding reel', category: 'Reels' },
  { id: '1f7-UTp_pimN_p0anEirDen8vlyFSZzHv', title: 'Sanjay Wedding reel', category: 'Reels' },
  { id: '1qxK_hp2p3nH2BskhmaRijxJWrGNbbP1z', title: 'Surya Engagement', category: 'Reels' },
  { id: '1DRR6F-B9CIuDXfzr6MkSiimQQC77TnB3', title: 'Wedding reel', category: 'Reels' },
].map((row) => ({
  ...row,
  kind: 'video',
  badge: row.category,
  previewUrl: drivePreview(row.id),
}));
