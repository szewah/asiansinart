

window.AIA_SHOW = {
  yt: 'https://www.youtube.com/@AsiansinArt',
  ap: 'https://podcasts.apple.com/us/podcast/asians-in-art/id1848559972',
  sp: 'https://open.spotify.com/show/0KBj2lY0OGjgZAaNEevJ78',

  // Social pages. Paste the full addresses here; a button only appears once
  // its address is filled in.
  fb: 'https://www.facebook.com/profile.php?id=61581717263443',
  ig: 'https://www.instagram.com/aiashow'
};

// Controlled vocabulary for the editorial taxonomy.
// This metadata is independent of the existing display tags and freeform themes.
// For numbered episodes, use taxonomy IDs below, not new spellings of the labels.
// Limits: discipline 1–2; geography 1–3; era 1–2; theme 2–4.
// Geography describes a documented connection in the interview, not inferred ethnicity.
// Era describes the work, historical subject or career discussed, not the release date.
// Use cross-generational for substantial artistic histories or intergenerational connections.
// The existing tags and themes fields continue to serve the current site.
// Bonus episodes are outside the scope of this taxonomy.
window.AIA_TAXONOMY = {
  discipline: {
    'screen': 'Film & TV',
    'music': 'Music',
    'stage': 'Theater & Dance',
    'visual': 'Visual Art',
    'literature': 'Literature',
    'food': 'Food',
    'architecture-design': 'Architecture & Design'
  },
  geography: {
    'hong-kong': 'Hong Kong',
    'japan': 'Japan',
    'korea': 'Korea',
    'china': 'China',
    'taiwan': 'Taiwan',
    'southeast-asia': 'Southeast Asia',
    'south-asia': 'South Asia',
    'uk': 'UK',
    'united-states': 'United States',
    'canada': 'Canada',
    'east-africa': 'East Africa'
  },
  era: {
    '1970s-1980s': '1970s–1980s',
    '1990s-2000s': '1990s–2000s',
    '2010s-present': '2010s–Present',
    '1970s-present' : '1970s-present', 
    'cross-generational': 'Cross-Generational'
  },
  theme: {
    'identity-diaspora': 'Identity & Diaspora',
    'creative-process': 'Creative Process',
    'social-consciousness': 'Social Consciousness',
    'migration-memory': 'Migration & Memory',
    'craft-mastery': 'Craft & Mastery',
    'ai-future-of-art': 'AI & Future of Art',
    'mentorship-lineage': 'Mentorship & Lineage'
  }
};

window.AIA_EPISODES = [
  
{
  n: 27,
  name: 'Emily Yuen',
  title: 'Executive Chef Emily Yuen Will Not Be Bound by Convention',
  role: 'Executive Chef of Yingtao',
  date: '2026-12-18',
  mins: 26,
  tags: ['food'],
  taxonomy: {
    discipline: ['food'],
    geography: ['china', 'canada', 'united-states'],
    era: ['2010s-present'],
    theme: ['identity-diaspora', 'creative-process', 'craft-mastery', 'social-consciousness']
  },

  blurb: 'Michelin-starred restaurant executive chef Emily Yuen discusses reimagining Chinese cuisine, breaking conventions in professional kitchens and the personal experiences that shape her culinary journey.',

  description: `Food occupies an important place on the dining table in many Asian cultures, symbolizing hopes for prosperity, good health, and happiness. And so we end Season 1 of Asians in Art with Emily Yuen, Executive Chef of New York City’s Michelin-starred contemporary Chinese restaurant, Yingtao.

With roots tracing from China to Canada, Emily’s culinary spark ignited early—catching fresh crabs and prawns from the Vancouver ocean and barbecuing them with her family. When traditional high school failed to excite, she dove headfirst into culinary school and found her calling. Emily then spent over a decade mastering French haute cuisine in legendary Michelin-starred kitchens across the globe, including London’s iconic La Gavroche.

Arriving in New York City, Emily made a bold pivot to Japanese cuisine at the acclaimed Michelin-starred kaiseki restaurant, Kajitsu. Her trajectory skyrocketed as she took the helm as Executive Chef at Bessou, followed by Head Chef at Brooklyn’s Japanese American hotspot, Lingo. Under her leadership, Lingo clinched a spot in the Michelin Guide and Emily was named 2025 James Beard Award semifinalist for Best Chef: New York State.

Taking charge at Yingtao in February 2026, Emily channels her rich heritage and international experience into a delectable tasting menu. By reimagining Chinese cuisine through a modern lens, she proves that tradition and innovation can fuse seamlessly in fine dining.

In this episode, Emily reveals her secrets to conquering a male-dominated industry, explains why representation for women of color is non-negotiable in professional kitchens, and shares how her daughter fuels her relentless, uncompromising pursuit of excellence.

Our gratitude to our sponsor JEXSYS.
Special thanks to Yingtao for allowing us to film on location at the restaurant.`,

  links: [
    {
      label: 'Yingtao official website',
      url: 'https://www.yingtaonyc.com/'
    },
    {
      label: 'Emily Yuen on Instagram',
      url: 'https://www.instagram.com/chefemilyyuen/'
    },
    {
      label: 'Bon Appétit: A Day at NYC’s Only Michelin-Star Chinese Restaurant',
      url: 'https://www.bonappetit.com/video/watch/on-the-line-a-day-at-nycs-only-michelin-star-chinese-restaurant'
    }
  ],

  kw: 'Emily Yuen Yingtao Chinese Canadian chef contemporary Chinese cuisine fine dining culinary arts Michelin star James Beard Award La Gavroche Kajitsu Bessou Lingo Vancouver New York Asian cuisine French haute cuisine Japanese cuisine women chefs representation motherhood culinary innovation',

  themes: [
    'reimagining Chinese cuisine through contemporary fine dining',
    'breaking culinary conventions',
    'the influence of French and Japanese culinary traditions',
    'women of color in professional kitchens',
    'overcoming barriers in a male-dominated industry',
    'motherhood and artistic ambition'
  ],

  goodFor: 'Chefs, aspiring culinary professionals, food enthusiasts and anyone interested in the evolution of Chinese cuisine, cultural identity and representation in the culinary arts.',

  moments: [],

  yt: 'https://www.youtube.com/watch?v=F9gxnT0w8l4',
  ap: 'https://podcasts.apple.com/us/podcast/executive-chef-emily-yuen-will-not-be-bound-by-convention/id1848559972?i=1000808258853',
  sp: 'https://open.spotify.com/episode/3iRjZXpaOSLmJPON98NHlj'
},

  
{
  n: 26,
  name: 'Dan Kuramoto',
  title: 'Dan Kuramoto and the Ideas That Shaped Hiroshima’s Music',
  role: 'Musician, composer and co-founder of Hiroshima',
  date: '2026-12-04',
  mins: 44,
  tags: ['music'],
  taxonomy: {
    discipline: ['music'],
    geography: ['japan', 'united-states'],
    era: ['1970s-present', 'cross-generational'],
    theme: ['identity-diaspora', 'creative-process', 'social-consciousness', 'craft-mastery']
  },

  blurb: 'Hiroshima co-founder Dan Kuramoto explores the cultural influences, musical experimentation and social consciousness behind the band’s distinctive sound and five decades of breaking musical boundaries.',

  description: `For more than five decades, Hiroshima has brought together jazz, pop, rock, salsa and traditional Japanese instrumentation to create a distinctive musical sound.

In the final episode of our Los Angeles series, we speak with Hiroshima’s co-founder, principal composer and producer Dan Kuramoto about the ideas and experiences that shaped his music.

Raised in the multicultural neighborhood of Boyle Heights in East Los Angeles, Dan became the first chair of the Asian American Studies Program at Cal State Long Beach before leaving academia to pursue his artistic ambitions.

In 1974, he founded Hiroshima with koto virtuoso June Okida Kuramoto. The band went on to release 22 studio albums, sell millions of records worldwide and tour with musicians including Miles Davis and Japanese jazz-fusion group T-Square.

Central to Dan’s artistic journey is his commitment to cultural diversity, community and social equality. His work explores how music can bring different cultural traditions together and contribute to a broader understanding of the Asian American experience.

Special thanks to John Oshima. Our gratitude to our sponsor JEXSYS.`,

  links: [
    {
      label: 'Hiroshima official website',
      url: 'https://www.hiroshimamusic.com'
    },
    {
      label: 'June Kuramoto: NEA National Heritage Fellowship Tribute Video',
      url: 'https://www.youtube.com/watch?v=Kv-RjsQTZP0'
    },
    {
      label: 'Hiroshima recipes',
      url: 'https://www.hiroshimamusic.com/content/recipe/recipe.html'
    }
  ],

  kw: 'Dan Kuramoto June Okida Kuramoto Hiroshima Japanese American Asian American music jazz fusion koto shakuhachi saxophone flute Boyle Heights Los Angeles Asian American Studies Miles Davis T-Square cultural heritage musical experimentation social consciousness activism community diversity',

  themes: [
    'the cultural and musical influences behind Hiroshima',
    'developing a distinctive musical language',
    'the relationship between culture and ethnicity',
    'social consciousness in music',
    'the Asian American experience',
    'building communities through music'
  ],

  goodFor: 'Musicians, composers, jazz enthusiasts and anyone interested in Asian American cultural history, musical experimentation and the relationship between art and society.',

  moments: [],

  yt: 'https://www.youtube.com/watch?v=dZ7f8zqS_fE',
  ap: 'https://podcasts.apple.com/us/podcast/asians-in-art/id1848559972?i=1000805689656',
  sp: 'https://open.spotify.com/episode/0GmpT6z84lr498QU0G7euP'
},

  
{
  n: 25,
  name: 'Kit Fan',
  title: 'Kit Fan: Food Is an Expression of What Goes Unsaid',
  role: 'Novelist, poet and critic',
  date: '2026-11-20',
  mins: 32,
  tags: ['literature', 'food'],
  taxonomy: {
    discipline: ['literature', 'food'],
    geography: ['hong-kong', 'uk'],
    era: ['2010s-present'],
    theme: ['identity-diaspora', 'migration-memory', 'creative-process', 'ai-future-of-art']
  },

  blurb: 'Award-winning novelist and poet Kit Fan discusses Goodbye Chinatown, the unspoken language of food, Hong Kong identity, AI and the courage to create.',

  description: `Hong Kong-born novelist, poet, and critic Kit Fan joins Asians in Art to discuss his latest novel, Goodbye Chinatown, a story of food, family, migration, and belonging set in London's Chinatown. The conversation also explores the role of food in storytelling, the impact of AI on human creativity, and why artistic courage matters in turbulent times.

From childhood afternoons spent reading in a Hong Kong library to becoming a fellow of the UK's Royal Society of Literature, Fan has built an acclaimed literary career. His debut novel, Diamond Hill, won the Northern Writers' Award for Fiction, while his poetry collection The Ink Cloud Reader was shortlisted for the T.S. Eliot and Forward Prizes.

A regular contributor to The Guardian, Times Literary Supplement, and The Telegraph, Fan also advocates for writers' rights as vice-chair of the Authors' Licensing and Collecting Society and co-chair of the Copyright Licensing Agency.`,

  links: [  {
    label: 'Kit Fan\'s novels and poems',
    url: 'https://www.kitfan.net'
  }],

  kw: 'Kit Fan Goodbye Chinatown Diamond Hill The Ink Cloud Reader Hong Kong novelist poet fiction literature writing food migration belonging diaspora AI copyright creativity Royal Society of Literature',

  themes: [
    'food as a language of love and family',
    'migration and belonging',
    'memories of Hong Kong',
    'writing fiction and poetry',
    'AI and writers rights',
    'artistic courage'
  ],

  goodFor: 'Poets, writers, and anyone interested in food, family, migration, and home.',

  moments: [],

  yt: 'https://www.youtube.com/watch?v=MINUEx9ha_Q',
  ap: 'https://podcasts.apple.com/us/podcast/kit-fan-food-is-an-expression-of-what-goes-unsaid/id1848559972?i=1000803163727',
  sp: 'https://open.spotify.com/episode/4YHWPrJjL4cfeabuOXtCQM'
},

{
  n: 24,
  name: 'Insook Chappell',
  title: 'The Roles Didn\'t Exist. So Insook Chappell Wrote Them',
  role: 'Playwright and screenwriter',
  date: '2026-11-06',
  mins: 27,
  tags: ['stage', 'screen'],
  taxonomy: {
    discipline: ['stage', 'screen'],
    geography: ['korea', 'uk'],
    era: ['1990s-2000s', '2010s-present'],
    theme: ['identity-diaspora', 'migration-memory', 'social-consciousness', 'creative-process']
  },

  blurb: 'British-Korean playwright and screenwriter Insook Chappell talks about her journey from dance and acting to writing for stage and screen. From her award-winning debut This Isn\'t Romance to Disney+\'s A Thousand Blows, she discusses finding her voice through a visit to South Korea and her interest in Angela Carter and Korean shamanism.',

  description: `Our next guest on Asians in Art is British-Korean playwright and screenwriter Insook Chappell, whose work spans theatre, film and television. Her television credits include the Disney+ historical drama A Thousand Blows, created by Peaky Blinders writer Steven Knight.

Insook isn't afraid to tackle difficult subjects — from identity and family separation to the impact of government policies on individual lives. Born in South Korea and raised in Essex, England, she trained as a dancer at New York's Alvin Ailey School before pursuing acting. She began writing between acting jobs, and her debut play, This Isn't Romance, won the prestigious Verity Bargate Award.

Premiering at London's Soho Theatre in 2009, This Isn't Romance tells the story of a Korean adoptee who returns to her birth country in search of the younger brother she left behind. The play examines the painful legacy of South Korea's international adoption system and raises questions about government-sponsored "Motherland" programs intended to reconnect overseas adoptees with a country where they may still feel like outsiders. It was later staged in Korean by the National Theatre Company of Korea.

Her subsequent works include P'yongyang (2016), a love story set in North Korea; Mountains: The Dreams of Lily Kwok (2018), adapted from Helen Tse's memoir Sweet Mandarin; and The Free9 (2018), inspired by nine North Korean teenagers attempting to escape to South Korea, now part of the British GCSE Drama syllabus.

As more international stories found their way onto film and television, Insook turned to screenwriting, contributing to A Thousand Blows while developing her own projects.

We caught up with Insook in London, and spoke to her about her journey from dance and acting to writing for stage and screen, the trip that led to This Isn't Romance, the growing opportunities for international storytelling, and her fascination with British writer Angela Carter and Korean shamanism.

Filmed at @apparitionlab UK`,

  links: [
    {
      label: 'Learn more about Insook Chappell',
      url: 'https://theagency.co.uk/the-clients/insook-chappell/'
    }
  ],

  kw: 'Insook Chappell British Korean playwright screenwriter South Korea adoption adoptee This Isnt Romance Soho Theatre Verity Bargate Award Pyongyang North Korea Mountains Dreams of Lily Kwok Helen Tse Sweet Mandarin The Free9 A Thousand Blows Disney Plus Steven Knight Peaky Blinders Angela Carter Korean shamanism Alvin Ailey dance acting international storytelling',

  themes: [
    'from dance and acting to playwriting',
    'the legacy of South Korean international adoption',
    'writing about North Korea and family separation',
    'moving from theatre to television and screenwriting',
    'Angela Carter and Korean shamanism'
  ],

  goodFor: 'Playwrights, screenwriters, actors and anyone interested in Korean history, adoption, theatre and international storytelling.',

  moments: [],

  yt: 'https://www.youtube.com/watch?v=g4HCU8v2hq8',

  ap: 'https://podcasts.apple.com/us/podcast/the-roles-didnt-exist-so-insook-chappell-wrote-them/id1848559972?i=1000800280320',

  sp: 'https://open.spotify.com/episode/5R97BGDc0WQ6stdS2L8rhT'
},


  {
    n: 23,
    name: 'Kelvin Han Yee',
    title: 'Acting Saved Kelvin Han Yee\'s Life',
    role: 'Actor',
    date: '2026-10-23',
    mins: 28,
    tags: ['screen'],
    taxonomy: {
      discipline: ['screen', 'stage'],
      geography: ['united-states', 'china'],
      era: ['1970s-1980s', 'cross-generational'],
      theme: ['mentorship-lineage', 'craft-mastery', 'creative-process']
    },
    blurb: 'After more than 40 years in film, television and theater, Kelvin Han Yee talks about the setback that nearly ended his acting career, the mentor who helped him return, and playing General Gao opposite Steve Carell in Netflix\'s Space Force.',
    description: `Our next guest on Asians in Art, filmed in Los Angeles, is veteran dramatic and comedic actor Kelvin Han Yee. His latest feature, “The Only Living Pickpocket in New York,” co-starring John Turturro, is in theaters nationwide this month.

Over a career spanning more than 40 years in film, television, and theater, the San Francisco native has appeared in Peter Wang’s groundbreaking “A Great Wall” (1986), the first U.S. movie shot in China, as well as “9-1-1,” Todd Haynes’ “May December,” and the indie short “Mushroom Dad.”

But the road there wasn’t a straight line. In this episode, Kelvin opens up about the unexpected detour that almost ended his acting career, the mentor who brought him back, why he believes substance matters more than stardom, and what really went into that unforgettable General Gao scene with Steve Carell in Netflix’s “Space Force.”`,
    links: [
      { label: 'Watch Michael Yuchen Lei\'s Mushroom Dad', url: 'https://www.mikelei.com/film' },
      { label: 'Watch Peter Wang\'s "A Great Wall"', url: 'https://letterboxd.com/film/a-great-wall/' }
    ],
    kw: 'space force netflix mentor tv television comeback Steve Carell General Gao Space Force John Turturro Only Living Pickpocket May December Todd Haynes A Great Wall Peter Wang 9-1-1 Mushroom Dad San Francisco Los Angeles comeback',
    themes: ['a 40-year career on stage and screen', 'the detour that almost ended his career', 'the mentor who brought him back', 'substance over stardom', 'comedy with Steve Carell in Space Force'],
    goodFor: 'Actors who have wondered whether to keep going, and anyone who loves a comeback story.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=_98mq4rjQTM',
    ap: 'https://podcasts.apple.com/us/podcast/acting-saved-kelvin-han-yees-life/id1848559972?i=1000797807973',
    sp: '' // TODO: add Spotify link
  },
  {
    n: 22,
    name: 'Judith Hill',
    title: 'Center Stage with Music Powerhouse Judith Hill',
    role: 'Singer and multi-instrumentalist',
    date: '2026-10-09',
    mins: 33,
    tags: ['music'],
    taxonomy: {
      discipline: ['music'],
      geography: ['united-states', 'japan'],
      era: ['2010s-present', 'cross-generational'],
      theme: ['identity-diaspora', 'creative-process', 'social-consciousness', 'mentorship-lineage']
    },
    blurb: 'Judith Hill grew up in a musical household and went on to work with Prince and Michael Jackson. She talks about confronting online harassment through her album Letters from a Black Widow, and the demands of life as a touring musician.',
    description: `Judith Hill is a vocalist, composer, and multi-instrumentalist. She grew up in Los Angeles in a house full of music, the daughter of Japanese jazz pianist Michiko Hill and African American funk bassist Robert “Peewee” Hill, with legends like Sly Stone part of family life. Her parents remain a constant in her music, and today they play in her band.

After studying music composition at university, Judith tried everything to find her footing as a singer-songwriter. Sought out by Spike Lee, she wrote ten original tracks for his film Red Hook Summer (2012). She was among the Grammy winners for the documentary 20 Feet From Stardom (2015). That same year, she released her debut solo album, Back in Time, which she co-produced with Prince at Paisley Park.

When Michael Jackson and Prince, both her collaborators, died, online trolls branded her the “Black Widow.” Judith confronted them head-on in her fourth studio album, Letters from a Black Widow (2024). A defiant soul, funk, and gospel record, it became her catharsis, and AllMusic called it “exceptional in its writing and production.”

We caught up with Judith in between tours to discuss:
◼️ Growing up in a musical family
◼️ Her music
◼️ BTS’s view on the “Asian” Grammy category
◼️ Coming to terms with social media
◼️ Finding work-life balance on the road
◼️ Her next album`,
    links: [
      { label: 'See Judith\'s tour dates', url: 'https://www.judithhill.com/tour' }
    ],
    kw: 'singer vocalist composer letters from a black widow album tour soul funk Prince Michael Jackson Spike Lee Red Hook Summer 20 Feet From Stardom Grammy Back in Time Paisley Park Letters from a Black Widow soul funk gospel Sly Stone BTS trolls',
    themes: ['growing up in a musical Japanese and Black family', 'working with Prince and Michael Jackson', 'standing up to online trolls', 'turning pain into an album', 'life on tour and work-life balance', 'the debate over an "Asian" Grammy category'],
    goodFor: 'Musicians, anyone who has faced online hate, and fans of soul, funk and gospel.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=z6IxqzT8hCA',
    ap: 'https://podcasts.apple.com/us/podcast/center-stage-with-music-powerhouse-judith-hill/id1848559972?i=1000794076527',
    sp: '' // TODO: add Spotify link
  },
  {
    n: 21,
    name: 'Jason Chu',
    title: 'Jason Chu\'s Couch Has Become a Stage for Asian American Storytelling',
    role: 'Musician and storyteller',
    date: '2026-09-25',
    mins: 34,
    tags: ['music'],
    taxonomy: {
      discipline: ['music'],
      geography: ['united-states', 'china'],
      era: ['1990s-2000s', '2010s-present'],
      theme: ['identity-diaspora', 'creative-process', 'social-consciousness', 'migration-memory']
    },
    blurb: 'A summer in Beijing introduced Jason Chu to China\'s underground hip-hop scene. He talks about his faith, discovering his Asian American identity at university, and how he came to make videos about Asian American history and culture from his living-room couch.',
    description: `Jason Chu didn't grow up thinking much about being Asian American — that came later, in college. And then, during a study abroad summer in Beijing, a chance encounter with a local rapper pulled him into China's underground hip-hop scene. Those threads, his sense of identity and his love of hip-hop, as well as his faith, ended up shaping everything that came after.

His music has landed on Warrior (HBO/Cinemax), Snowpiercer (TNT), Mayans M.C. (FX), and Wu-Assassins (Netflix), and his latest album, We Were the Seeds, dropped in 2023. Today, he's known to millions online for the short, informative videos on Asian American history and culture he films from his couch.

In the course of his journey, Jason has become a cultural figure: he's read his poetry at the Obama WhiteHouse, he's served on the LA Mayor's Office 1871 Memorial Subcommittee, held a 2022 Artists at Work Fellowship at the Japanese American National Museum, and spoken for organizations such as the National Academy of Medicine and the National Center for the Preservation of Democracy. His work has been covered by the Huffington Post, the LA Times, BBC, and NBC Asian America, South China Morning Post, among others.

In this interview, we talk to Jason about how religion pulled him through depression, how he discovered his identity in college, what drew him to hip-hop in Beijing in the 2000s, and how that path led him to the storytelling work he's known for today.

Jason Chu 小时候并没怎么想过自己作为亚裔美国人的身份，这件事是上了大学才开始琢磨的。大学期间，他到北京参加暑期留学项目，偶然结识了一位本地说唱歌手，就这么一头扎进了中国的地下嘻哈圈。身份认同、对嘻哈的热爱，再加上他的信仰，这几条线交织在一起，塑造了他此后的人生道路。

他的音乐曾出现在《战士》（HBO/Cinemax）、《雪国列车》（TNT）、《玛雅帮》（FX）和《五行刺客》（Netflix）等剧集中，最新专辑《We Were the Seeds》（《我们曾是种子》）于2023年发行。如今，他在网上拥有数百万粉丝。他常常坐在自家沙发上拍摄短视频，讲述亚裔美国人的历史与文化。

一路走来，Jason 已成为一位颇具影响力的文化人物。他曾在奥巴马时期的白宫朗诵自己的诗作，担任洛杉矶市长办公室"1871年洛杉矶华人屠杀事件"纪念小组委员会成员，2022年入选日裔美国人国家博物馆"Artists at Work"艺术家驻留项目，还曾受邀在美国国家医学院、美国国家民主保护中心等机构发表演讲。《赫芬顿邮报》《洛杉矶时报》、BBC、NBC Asian America、《南华早报》等多家媒体都曾报道过他的作品。

在这次访谈中，我们和 Jason 聊了聊信仰如何帮他走出抑郁，他如何在大学里找到自己的身份认同，21世纪初的北京嘻哈为什么吸引了他，以及这条路又如何把他引向今天让他广为人知的叙事创作。`,
    links: [],
    kw: 'hip hop rap beijing videos history asian american identity couch rap rapper hip hop Beijing China faith religion depression mental health Warrior Snowpiercer We Were the Seeds poetry Obama White House 1871 Los Angeles Chinese massacre videos TikTok Chinese 中文 亚裔美国人',
    themes: ['discovering Asian American identity in college', 'faith and getting through depression', 'underground hip-hop in Beijing', 'Asian American history', 'telling stories online from his couch'],
    goodFor: 'Anyone exploring their identity, people who have struggled with depression, and hip-hop fans.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=Invx5yp8w14',
    ap: 'https://podcasts.apple.com/us/podcast/jason-chus-couch-has-become-a-stage-for-asian/id1848559972?i=1000791671526',
    sp: '' // TODO: add Spotify link
  },
  {
    n: 20,
    name: 'Keiko Matsui',
    title: 'How Keiko Matsui Turned Her Life Into Music',
    role: 'Pianist and composer',
    date: '2026-09-10',
    mins: 32,
    tags: ['music'],
    taxonomy: {
      discipline: ['music'],
      geography: ['japan', 'united-states'],
      era: ['1970s-1980s', '1990s-2000s', '2010s-present', 'cross-generational'],
      theme: ['creative-process', 'craft-mastery', 'social-consciousness']
    },
    blurb: 'Keiko Matsui never intended to become a professional musician. Four decades and 30 albums later, the pianist looks back on her career, the demands of touring, and why a rice cooker was essential during her early years on the road.',
    description: `Our first guest on Asians in Art filmed in Los Angeles, California is internationally acclaimed pianist, composer, and humanitarian Keiko Matsui. Her music has been described as “passionate, emotive, and timeless anthems with rich harmonies and global rhythms.” Touring now for some four decades with a whopping 30 albums of original compositions under her belt, Keiko continues to draw devoted fans to her shows worldwide.

Yet, becoming a professional musician was not something she initially aspired to growing up in Japan, despite showing signs of genius early on. Keiko, who began her piano studies at five years old, composed a soundtrack for the 1981 movie "Abandoned", directed by Shirô Moritani, when she was just a teenager. She went on to study at Yamaha Music Foundation and then eventually moved to the United States to release her debut album “A Drop of Water” in 1987 to critical acclaim. Since then, she has continued to shine as a solo artist, as well as worked with countless music legends, including Chaka Khan, Miles Davis, Stevie Wonder, Bob James, and Hugh Masekela. A firm believer in building bridges through music, Keiko is also passionate about lending a hand to many humanitarian causes, including early breast cancer detection and bone marrow donation drives.

Check out Keiko’s episode to find out what inspires her prolific creativity, why a rice cooker was necessary on tours in the early days, and how her music affects even butterflies!`,
    links: [],
    kw: 'piano pianist composer japan jazz touring recording piano smooth jazz Yamaha A Drop of Water Chaka Khan Miles Davis Stevie Wonder Bob James Hugh Masekela breast cancer bone marrow rice cooker butterflies Los Angeles',
    themes: ['four decades of touring', '30 albums of original music', 'never planning to be a musician', 'from Japan to the US', 'music for humanitarian causes', 'what feeds her creativity'],
    goodFor: 'Piano and smooth-jazz fans, and anyone curious how a creative career lasts for decades.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=Z_c5F899YYs',
    ap: 'https://podcasts.apple.com/us/podcast/how-keiko-matsui-turned-her-life-into-music/id1848559972?i=1000788876009',
    sp: '' // TODO: add Spotify link
  },
  {
    n: 19,
    name: 'Cindy Cheung',
    title: 'She Almost Built F-14 Jets — Cindy Cheung\'s Unlikely Journey to Acting',
    role: 'Actor',
    date: '2026-08-28',
    mins: 41,
    tags: ['stage', 'screen'],
    taxonomy: {
      discipline: ['stage', 'screen'],
      geography: ['united-states'],
      era: ['1990s-2000s', '2010s-present'],
      theme: ['creative-process', 'craft-mastery', 'social-consciousness', 'mentorship-lineage']
    },
    blurb: 'Before becoming an actor, Cindy Cheung studied applied mathematics and was offered a job working on F-14 fighter jets. She talks about leaving acting, finding her way back to it, and discovering another creative outlet in painting.',
    description: `Award-winning actor Cindy Cheung’s path to the stage and screen was not a linear one. Raised in California, Cindy studied applied mathematics at university and was even offered a job as a systems engineer to build F-14 fighter jets. But a workshop at an Asian American theater group convinced her that acting was a possible career option. After studying at American Conservatory Theater in the late 90s, Cindy headed to New York City to further pursue her craft. But a year in, doubts about the industry and herself led her to walk away from it all.

Eventually, Cindy found her way back to acting, amassing a multitude of memorable performances in theater, film, and tv, including the 2025 revival of Bus Stop, M. Night Shyamalan’s Lady in the Water, and Netflix’s 13 Reasons Why and The Sinner. Cindy is a recipient of a Tony honor and OBIE citation for her contributions to theater and advocacy for Asian American performers.

The versatile actor spoke to Asians in Art about how she rediscovered her joy of acting and how painting is now taking center stage in her artistic journey.`,
    links: [
      { label: 'Cindy\'s IMDb', url: 'https://www.imdb.com/name/nm0156461/' },
      { label: 'Cindy\'s paintings', url: 'https://thewildproject.org/galleries/cindy-cheung/' }
    ],
    kw: 'f-14 jets math mathematics applied acting painting painter comeback F-14 fighter jets engineer math mathematics quit quitting Bus Stop Lady in the Water M. Night Shyamalan 13 Reasons Why The Sinner Tony OBIE painting painter paintings',
    themes: ['from applied math to acting', 'quitting acting, then going back', 'life isn\'t a straight line', 'advocacy for Asian American performers', 'taking up painting', 'advice for new actors'],
    goodFor: 'Career changers, actors starting out, and anyone who walked away from their art and wants back in.',
    moments: [
      { at: '01:30', text: 'Growing up' },
      { at: '15:33', text: 'First time in New York' },
      { at: '19:32', text: 'Quitting acting' },
      { at: '21:33', text: 'Life isn’t a linear progression' },
      { at: '23:32', text: 'Going back to acting' },
      { at: '26:09', text: 'The first show' },
      { at: '34:12', text: 'Taking up painting' },
      { at: '39:04', text: 'Advice for newcomers to acting' }
    ],
    yt: 'https://www.youtube.com/watch?v=MoVi-LkXx9Q',
    ap: 'https://podcasts.apple.com/us/podcast/she-almost-built-f-14-jets-cindy-cheungs-unlikely-journey/id1848559972?i=1000786524432',
    sp: '' // TODO: add Spotify link
  },
  {
    n: 18,
    name: 'Daniel Corpuz',
    title: 'The Chocolate Artistry of Daniel Corpuz',
    role: 'Pastry chef and chocolatier',
    date: '2026-08-14',
    mins: 14,
    tags: ['food'],
    taxonomy: {
      discipline: ['food'],
      geography: ['united-states', 'southeast-asia'],
      era: ['2010s-present'],
      theme: ['identity-diaspora', 'creative-process', 'craft-mastery', 'social-consciousness']
    },
    blurb: 'Chocolatier Daniel Corpuz began baking after watching Cupcake Wars on television. At his Chinatown shop, he talks about working in New York\'s restaurant kitchens, competing on Netflix\'s School of Chocolate, and bringing Filipino flavors to his handmade chocolates.',
    description: `This episode of Asians in Art dips into the delectable world of chocolate. Born and raised on Staten Island in New York City, pastry chef and chocolatier, Daniel Corpuz, got hooked on baking in middle school after seeing Cupcake Wars on television. Armed with a degree from the prestigious Culinary Institute of America, Corpuz went on to dazzle in pastry kitchens at two Michelin-starred restaurant The Modern, The Clocktower, and One White Street. But when the pandemic hit, Corpuz shifted gears to focus on chocolate. From his own kitchen, he started posting his exquisite handcrafted bon bons, bursting with Filipino and Asian flavors, on social media. Netflix took notice and made him, at just 22, the youngest Asian American contestant on their nail biting reality competition series “School of Chocolate”. Corpuz, who is now the Creative Director of the Chocolate Lab at the Culinary Institute of America, invited us to his namesake shop in New York’s Chinatown. We got to witness the expertise behind his artistic confections as well as understand his deep commitment to sustainability through ethical sourcing of cacao, especially from Southeast Asia.`,
    links: [
      { label: 'Daniel\'s Instagram', url: 'https://www.instagram.com/danielcorpuz' },
      { label: 'Jimmy and Indonesia Premium Cacao\'s Instagram', url: 'https://www.instagram.com/indonesiapremiumcacao' }
    ],
    kw: 'chocolate chocolatier pastry chef baking dessert bonbons cacao filipino netflix school of chocolate culinary institute of america cia staten island chinatown sustainability chocolate chocolatier pastry chef baking bonbons cacao dessert sweets Filipino Netflix School of Chocolate Cupcake Wars Culinary Institute of America The Modern Michelin Staten Island Chinatown Indonesia sustainability',
    themes: ['chocolate and pastry', 'Filipino and Asian flavors', 'a pandemic pivot to social media', 'Netflix\'s School of Chocolate at 22', 'ethical cacao from Southeast Asia', 'his shop in Chinatown'],
    goodFor: 'Food lovers, home bakers, and young creatives just starting out. A short one, about 14 minutes.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=-0VSZHdJQ3Q',
    ap: '', // TODO: add Apple Podcasts link
    sp: '' // TODO: add Spotify link
  },
  {
    n: 17,
    name: 'Violet Du Feng',
    title: 'Emmy Winner Violet Du Feng: China’s Dating Game & 30M Eligible Men (PBS)',
    role: 'Documentary filmmaker',
    date: '2026-07-31',
    mins: 38,
    tags: ['screen'],
    taxonomy: {
      discipline: ['screen'],
      geography: ['china'],
      era: ['2010s-present'],
      theme: ['creative-process', 'social-consciousness', 'craft-mastery', 'migration-memory']
    },
    blurb: 'What does dating look like in a country with millions more men than women? Filmmaker Violet Du Feng follows three rural bachelors through a matchmaking camp in The Dating Game. She also discusses Hidden Letters and the ancient and secret women\'s script Nüshu.',
    description: `Shanghai native Violet Du Feng is known for creating multifaceted, intimate films that explore China's deeply complex social issues. A 2025 Guggenheim Fellow and Adjunct Professor at Columbia University, her credits include Harbor from the Holocaust and Please Remember Me, which led to China’s first documentary impact campaign and government policy improvements for senior dementia care.

In this episode of Asians in Art, we discuss her latest film, The Dating Game. The movie premiered at Sundance 2025 as a Grand Jury Prize nominee and is now streaming on PBS. The documentary follows three rural bachelors on an intensive dating camp against the backdrop of China’s gender imbalance—a legacy of the one-child policy. We also explore Hidden Letters, her Oscar-shortlisted and Peabody-nominated film about Nüshu, the secret script created by women in Hunan, and what it reveals about female identity in China today.`,
    links: [
      { label: 'Watch The Dating Game on PBS (US only)', url: 'https://www.pbs.org/pov/films/the-dating-game/' },
      { label: 'Violet\'s Instagram', url: 'https://www.instagram.com/violetfengdoc' }
    ],
    kw: 'documentary emmy pbs dating game hidden letters nushu china film director documentary The Dating Game Hidden Letters Nushu PBS Sundance Guggenheim Columbia Shanghai one-child policy dating bachelors gender dementia Please Remember Me Harbor from the Holocaust Emmy Oscar Peabody AI',
    themes: ['documentary filmmaking', 'what isn\'t talked about in China', 'women\'s progress and the secret script Nüshu', 'love, dating and China\'s gender imbalance', 'the one-child policy', 'AI dating apps'],
    goodFor: 'Documentary fans, and anyone interested in women\'s lives and social change in China.',
    moments: [
      { at: '00:00', text: 'Finding your voice' },
      { at: '01:09', text: 'Beginnings' },
      { at: '01:54', text: 'Shanghai urbanization' },
      { at: '05:32', text: 'Studying journalism' },
      { at: '09:07', text: 'What\'s not talked about in China' },
      { at: '10:41', text: 'Know yourself' },
      { at: '13:02', text: 'Why Hidden Letters was made' },
      { at: '14:13', text: 'Progress for women in China has stalled' },
      { at: '15:50', text: 'Getting films seen in China' },
      { at: '18:32', text: 'Intention and motivation' },
      { at: '24:05', text: 'The Dating Game' },
      { at: '27:50', text: 'The gender divide' },
      { at: '28:58', text: 'AI dating apps' },
      { at: '31:00', text: 'Earning trust' },
      { at: '32:19', text: 'The risks of being in a documentary' },
      { at: '35:24', text: 'One Child Policy and rural men' },
      { at: '36:08', text: 'Making films is a brilliant way to live' }
    ],
    yt: 'https://www.youtube.com/watch?v=B17W61HBs1U',
    ap: 'https://podcasts.apple.com/us/podcast/emmy-winner-violet-du-feng-chinas-dating-game-30m-eligible/id1848559972?i=1000779299804',
    sp: '' // TODO: add Spotify link
  },
  {
    n: 16,
    name: 'Tannishtha Chatterjee',
    title: 'Tannishtha Chatterjee — Actor, Director, Cancer Survivor',
    role: 'Actor and director',
    date: '2026-07-10',
    mins: 36,
    tags: ['screen'],
    taxonomy: {
      discipline: ['screen'],
      geography: ['south-asia'],
      era: ['2010s-present'],
      theme: ['creative-process', 'craft-mastery']
    },
    blurb: 'After more than 50 films, Indian actor Tannishtha Chatterjee has moved behind the camera. She discusses her second feature as director, Full Plate, her love of acting, and what kept her grounded during treatment for stage-four cancer.',
    description: `We caught up with one of India's most acclaimed independent film actors and directors, Tannishtha Chatterjee, following the New York premiere of her latest film, Full Plate — her second feature as director, starring Kirti Kulhari, Sharib Hashmi, Indraneil Sengupta, and Monica Dogra.

A Trained Hindustani classical vocalist and a graduate of India's prestigious National School of Drama, Tannishtha became known to the world for her roles in the German film Shadows of Time and Brick Lane. She's been in over 50 movies, and has starred alongside Abhay Deol in Road, Movie, and Nawazuddin Siddiqui in Dekh Indian Circus. Siddiqui played the lead role in her directorial debut, Roam Rome Mein.

Her accolades include:

- Best Actress nomination for a British Independent Film Award (Brick Lane)
- Best Actress at the Pune International Film Festival and the Rajasthan International Film Festival (Doctor Rakhmabai)
- Best Actress at the Indian Film Festival of Los Angeles (Parched)
- The Asia Star Award at the Busan International Film Festival for her directorial debut, Roam Rome Mein
- The Visionary Director Award at the Busan International Film Festival for Full Plate
- Recognition by BAFTA for her contribution to Asian Cinema

In this interview, we talk about Full Plate, her love of acting, her move into directing, and what grounded Tannishtha during Stage 4 oligometastatic cancer treatment.`,
    links: [],
    kw: 'india indian bollywood parallel cinema full plate director film cancer India Indian Bollywood independent cinema Full Plate Roam Rome Mein Brick Lane Parched Road Movie Busan BAFTA National School of Drama cancer survivor illness singing Lion',
    themes: ['from acting to directing', 'Indian independent cinema', 'Hindustani classical singing', 'facing stage 4 cancer', 'what keeps you grounded'],
    goodFor: 'Film lovers, and anyone facing a serious illness while still making work.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=5fr6xACODHw',
    ap: 'https://podcasts.apple.com/us/podcast/tannishtha-chatterjee-director-actor-princess-of/id1848559972?i=1000776271927',
    sp: '' // TODO: add Spotify link
  },
  {
    n: 15,
    name: 'Radhika Vekaria',
    title: 'Radhika Vekaria — The Power of Sound, Devotion and the Sacred',
    role: 'Vocalist and composer',
    date: '2026-06-26',
    mins: 46,
    tags: ['music'],
    taxonomy: {
      discipline: ['music'],
      geography: ['south-asia', 'uk', 'east-africa'],
      era: ['2010s-present'],
      theme: ['creative-process', 'craft-mastery']
    },
    blurb: 'Radhika Vekaria draws on Sanskrit hymns and Vedic traditions to make contemporary music. The Grammy-nominated vocalist discusses the role of devotion in her work, why she sees music as medicine, and her album Warriors of Light.',
    description: `In this deeply personal conversation on the Asians in Art Podcast, we sit down with Radhika Vekaria — Grammy-nominated British Indian–East African vocalist, composer, sensory artist and speaker whose work explores the transformative power of sound.

Drawing on Sanskrit narratives, Vedic hymns and the science of sound, her music bridges thousands of years of tradition with the contemporary world. Her album Warriors of Light received a 2025 GRAMMY® nomination. Rolling Stones called the album a "a deeply personal rendition that yearns for inner strength and peace of mind."

Other critics have describe her music as "spellbinding", calling her one of the "most compelling performers active today" who has captured "something universally human."

She has performed at The Grammy Museum and Harvard University, collaborated with NASA-JPL for her immersive astrophysical experience 'I AM', and performed for spiritual leaders including Sri Sri Ravi Shankar and Sai Maa. Her philosophy is simple: music is medicine.

In this episode we cover:
✨ Radhika's life journey and the moments that shaped her
✨ Singing Sanskrit Vedic hymns and the devotion behind her art
✨ The spirituality and mindset behind her creative process
✨ Her message for anyone finding their own voice`,
    links: [],
    kw: 'grammy singer sanskrit vedic hymns mantra spiritual warriors of light Grammy Warriors of Light Sanskrit Vedic hymns mantra chant spiritual healing meditation calm NASA I AM British Indian East African sound',
    themes: ['music as medicine', 'Sanskrit and Vedic hymns', 'spirituality and devotion', 'finding your own voice', 'a Grammy nomination'],
    goodFor: 'People looking for calm, healing or spiritual music, and singers finding their voice.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=0RymiPKGJ8k',
    ap: 'https://podcasts.apple.com/us/podcast/radhika-vekaria-the-power-of-sound-devotion-and-the-sacred/id1848559972?i=1000774367118',
    sp: '' // TODO: add Spotify link
  },
  {
    n: 14,
    name: 'maura nguyễn donohue',
    title: 'From Saigon to NYC: maura nguyễn donohue\'s Dance Journey & The Future of Contemporary Dance',
    role: 'Choreographer and dance educator',
    date: '2026-06-19',
    mins: 35,
    tags: ['stage'],
    taxonomy: {
      discipline: ['stage'],
      geography: ['southeast-asia', 'united-states'],
      era: ['1990s-2000s', '2010s-present'],
      theme: ['identity-diaspora', 'creative-process', 'migration-memory', 'mentorship-lineage']
    },
    blurb: 'Born in Saigon, maura nguyễn donohue has spent more than three decades making and teaching contemporary dance in New York. She discusses returning to Asia as an artist, her Vietnamese-Irish American identity, and where she thinks American dance is heading.',
    description: `The Village Voice has called her work "enormously powerful, alternately voluptuous and frenetic." maura nguyễn donohue has spent over 30 years as one of New York City's most distinctive voices in avant-garde dance performance — as a choreographer, curator, producer, and advocate for the art form. She is now Chair of Dance at Hunter College, one of the city's leading public colleges.

Born in Vietnam, maura's reach extends well beyond New York. She's taken her work across the US, Europe, and Asia — and from 1999 to 2004, she served as artistic advisor for Dance Theater Workshop's Mekong Project, a Rockefeller Foundation-backed initiative that brought US choreographers into creative exchanges with artists in Cambodia, Thailand, and Vietnam.

In this conversation, we get into her beginnings, what it meant to find her voice as a Vietnamese-Irish American, her return to Asia as an artist, where dance in the US is heading — and what's next for her.`,
    links: [],
    kw: 'dance dancer choreographer contemporary saigon vietnam vietnamese new york dance dancer choreographer choreography contemporary avant-garde Hunter College Saigon Vietnam Vietnamese Irish mixed Mekong Project Cambodia Thailand Laos',
    themes: ['avant-garde dance in New York', 'Vietnamese-Irish American identity', 'returning to Asia as an artist', 'where US dance is heading', 'leading a college dance program'],
    goodFor: 'Dancers, dance students, and anyone of mixed heritage finding their voice.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=Az6sn276u0g',
    ap: 'https://podcasts.apple.com/us/podcast/from-saigon-to-nyc-maura-nguy%E1%BB%85n-donohues-dance-journey/id1848559972?i=1000773435202',
    sp: '' // TODO: add Spotify link
  },
  {
    n: 13,
    name: 'Perry Yung',
    title: 'Perry Yung — Bruce Lee\'s Warriors, the Three Body Problem & Working with Soderbergh',
    role: 'Actor, musician, activist',
    date: '2026-05-29',
    mins: 49,
    tags: ['screen', 'music'],
    taxonomy: {
      discipline: ['screen', 'music'],
      geography: ['united-states', 'hong-kong', 'japan'],
      era: ['2010s-present', 'cross-generational'],
      theme: ['identity-diaspora', 'creative-process', 'craft-mastery', 'mentorship-lineage']
    },
    blurb: 'Perry Yung opens the conversation by playing the shakuhachi. The Oakland-born actor reflects on Bruce Lee\'s influence, working with Steven Soderbergh on The Knick, and a memorable moment on the set of Netflix\'s 3 Body Problem.',
    description: `In this episode we sit down with actor, musician, and activist Perry Yung.
Perry opens with his own composition, "Offering" on the shakuhachi. We trace his Oakland upbringing, where Bruce Lee was a beacon of hope for an entire generation, to landing a role in Warriors, the HBO series based on a script Lee wrote decades before.

Perry explores cinema as a visual language and what defines a great director — drawing on his collaborations with Steven Soderbergh on The Knick, his short film Hodgepodge (shot entirely in Cantonese and Russian), and his opening scene for Netflix's Three Body Problem, directed by Derek Tsang. That role Perry describes as one of the most significant of his career, and where Tsang's decision to open filming with an ancestor ceremony brought the entire cast and crew into a profound moment.

Plus, we cover his upcoming projects — Lucky Lu, East of Eden, and Avatar: The Last Airbender Season 3 — and his theater group Slant's show Lucky FM 2 in New York City (May 27–31).`,
    links: [
      { label: 'Perry on Instagram', url: 'https://www.instagram.com/perryyungofficial' }
    ],
    kw: 'bruce lee be water oakland warrior the knick three body problem soderbergh slant Bruce Lee Warrior HBO The Knick Soderbergh Three Body Problem Netflix Derek Tsang shakuhachi flute Hodgepodge Cantonese Avatar Last Airbender Lucky Lu East of Eden Slant Oakland Martha Graham modern dance Ping Wu Father Jun Ye Zhetai Liu Cixin SLANT Performance Group',
    themes: ['Bruce Lee as a beacon of hope', 'growing up in Oakland', 'what makes a great director', 'an ancestor ceremony on the 3 Body Problem set', 'playing the shakuhachi', 'community theater with Slant'],
    goodFor: 'Bruce Lee fans, actors, film buffs, and anyone navigating change.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=Vftci549gek',
    ap: 'https://podcasts.apple.com/us/podcast/perry-yung-bruce-lees-warriors-the-three-body-problem/id1848559972?i=1000770210307',
    sp: 'https://open.spotify.com/episode/01K1Bhv4nc9QgJ3Nj04918'
  },
  {
    n: 12,
    name: 'Aya Ogawa',
    title: 'Writing Plays About Grief, Motherhood & Being Caught Between Two Cultures | Aya Ogawa',
    role: 'Playwright, director, translator',
    date: '2026-05-15',
    mins: 39,
    tags: ['stage'],
    taxonomy: {
      discipline: ['stage'],
      geography: ['japan', 'united-states'],
      era: ['2010s-present'],
      theme: ['identity-diaspora', 'migration-memory', 'creative-process', 'social-consciousness']
    },
    blurb: 'Aya Ogawa\'s Obie-winning play The Nosebleed grew out of a personal story about family and grief. The Tokyo-born playwright discusses bringing the work to Japan, the chaos of motherhood, and what it means to translate theater between Japanese and English.',
    description: `Multi-award winning playwright, director, and translator, Aya Ogawa knows what it's like to live in many worlds and in between.

Born in Tokyo and based in Brooklyn, their work centers women and non-binary perspectives and uses the stage as a space for exploring cultural identity and the immigrant experience.

In this conversation, Aya opens up about the deeply personal journey behind their Obie Award-winning play The Nosebleed — and the profound emotion of bringing that story back to Tokyo. They talk candidly about motherhood as a glorious, chaotic shitshow, the inspiration behind their latest work Meat Suit, and what it truly means to translate — not just words, but entire worlds — from Japanese to English.

Recipient of the 2025 Doris Duke Artist Award, the 2023 Helen Merrill Award for Playwriting, and the 2023 Obie Award for the conception, writing and direction of The Nosebleed, Aya Ogawa is one of the most energizing voices in theatre today.`,
    links: [
      { label: 'Aya on Instagram', url: 'https://www.instagram.com/ayagwa/' },
      { label: 'Aya\'s next show and other works', url: 'https://www.ayaogawa.com/' }
    ],
    kw: 'playwright plays director translator grief motherhood japanese The Nosebleed Meat Suit Obie Doris Duke Tokyo Brooklyn Japan translation translator grief mother motherhood parenting immigrant non-binary',
    themes: ['grief', 'motherhood as glorious chaos', 'living between Japan and the US', 'translation', 'the immigrant experience', 'women and non-binary stories'],
    goodFor: 'Parents, anyone dealing with loss, theater makers, and anyone caught between two cultures.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=s2xyZ3cuVMs',
    ap: 'https://podcasts.apple.com/us/podcast/one-stage-many-worlds-aya-ogawa-on-motherhood-translation/id1848559972?i=1000767978426',
    sp: 'https://open.spotify.com/episode/65KrmtyjX5fSxtZ9MEiQHg'
  },
  {
    n: 11,
    name: 'Wen-Ting Wu',
    title: 'Wen-Ting Wu — Drumming with Jazz legend Frank Lacy, touring with Sunset Roller Coaster',
    role: 'Drummer, composer, educator',
    date: '2026-05-01',
    mins: 30,
    tags: ['music'],
    taxonomy: {
      discipline: ['music'],
      geography: ['taiwan', 'united-states'],
      era: ['2010s-present'],
      theme: ['creative-process', 'craft-mastery', 'social-consciousness', 'migration-memory']
    },
    blurb: 'Taiwanese drummer Wen-Ting Wu performs with New York jazz musicians and has toured internationally with indie-pop band Sunset Rollercoaster. She talks about finding her place in jazz, working in a male-dominated profession, and the spiritual importance of drumming in her life.',
    description: `Wen-Ting Wu is a drummer, composer, and educator from Taiwan, now at the heart of New York City's jazz scene. From the moment she felt the swing, she followed it — across genres, across oceans, and deep into the spiritual heart of the drum. She has performed at some of New York City's most iconic venues — including Jazz at Lincoln Center's Dizzy's Club, Smalls, Smoke, and at large festivals across the US and Taiwan. She is a regular member of Frank Lacy's Septet & Classical Jazz Ensemble, and the AAPI Jazz Collective and has shared the stage with notable artists such as Ed Cherry, Mimi Jones, Charenee Wade, Helen Sung, and Lonnie Plaxico. Wu’s diverse musical career also includes international tours with the indie-pop band Sunset Rollercoaster.

For Wen-Ting, drumming is more than a career — it's something deeply spiritual. In this interview, she opens up about that profound connection to her craft, what it means to be a woman behind the kit in a male-dominated world, and what's next for one of jazz's most compelling drummers.

Wen-Ting is part of a new generation of female jazz drummers stepping into the light — bringing not just extraordinary technique, but a depth of feeling and philosophy that is reshaping what it means to sit behind the kit.`,
    links: [
      { label: 'Wen-Ting on Instagram', url: 'https://www.instagram.com/wentingating' }
    ],
    kw: 'jazz drums drummer taiwan new york swing percussion jazz drums drummer Frank Lacy Sunset Rollercoaster indie pop AAPI Jazz Collective Dizzy\'s Smalls Smoke Taiwan women female',
    themes: ['jazz drumming', 'a woman in a male-dominated world', 'from Taiwan to New York', 'the spiritual side of music', 'touring with an indie-pop band'],
    goodFor: 'Jazz fans, women working in male-dominated fields, and musicians who moved abroad.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=P9DNkUfWnQY',
    ap: 'https://podcasts.apple.com/us/podcast/following-the-groove-wen-ting-wu-on-jazz-and-drumming/id1848559972?i=1000765592621',
    sp: 'https://open.spotify.com/episode/5pwPVJ3yaGApJtZcoH7066'
  },
  {
    n: null,
    name: 'Tharanga Goonetilleke',
    title: 'Bonus: Tharanga on teaching, valuing her creativity and creative barriers',
    role: 'Bonus: more from our conversation',
    date: '2026-04-10',
    mins: 6,
    tags: ['music'],
    blurb: 'In this six-minute extra, opera singer Tharanga Goonetilleke talks about teaching, learning to value her own creativity, and the obstacles artists face when they work beyond familiar boundaries.',
    description: `We couldn't fit everything into the main episode — so here's the bonus from the conversation where Tharanga Goonetilleke talks about her role as teacher, valuing her creativity and why issues should never have the final say on pushing artistic boundaries.`,
    links: [],
    kw: 'bonus opera soprano teaching teacher creativity creative barriers',
    themes: ['teaching', 'valuing your own creativity', 'creative barriers', 'pushing artistic boundaries'],
    goodFor: 'Teachers and artists who doubt their own creativity. About 6 minutes.',
    moments: [],
    yt: '',
    ap: 'https://podcasts.apple.com/us/podcast/bonus-tharanga-on-teaching-valuing-her-creativity-and/id1848559972?i=1000760711623',
    sp: ''
  },
  {
    n: 10,
    name: 'Ariel Estrada',
    title: 'From Alaska to New York — Actor Ariel Estrada, Champion for Asian American Artists',
    role: 'Actor, theater maker, founder of Leviathan Lab',
    date: '2026-04-17',
    mins: 28,
    tags: ['stage'],
    taxonomy: {
      discipline: ['stage'],
      geography: ['southeast-asia', 'united-states'],
      era: ['2010s-present'],
      theme: ['identity-diaspora', 'social-consciousness', 'mentorship-lineage']
    },
    blurb: 'Ariel Estrada grew up Filipino American in rural Alaska, then spent twenty years in a martial arts cult. He discusses finding his way into New York theater, confronting industry barriers, and founding Leviathan Lab to support Asian and Asian American performers.',
    description: `Growing up Filipino American in rural Alaska, Ariel Estrada learned early that he existed at the edges. Raised in a strict Asian household, he carried those pressures with him when he set his sights on New York's acting scene, only to find new walls waiting: class barriers, industry gatekeeping. Searching for empowerment, he spent twenty years inside a brutal martial arts cult before finding his way out — and his way forward.

Today, Ariel is an actor, theater maker, producer, and the founder of Leviathan Lab, an award-winning nonprofit creative studio dedicated to advancing Asian and Asian American performing artists. In this episode, Ariel talks about the journey that shaped him and the community he built because he needed it to exist.`,
    links: [
      { label: 'Ariel\'s website', url: 'https://www.arielestrada.com/' },
      { label: 'Leviathan Lab on Instagram', url: 'https://www.instagram.com/leviathanlab/' }
    ],
    kw: 'leviathan lab nonprofit community acting producer performing arts Alaska Filipino Filipino American martial arts cult gatekeeping class Leviathan Lab nonprofit',
    themes: ['growing up Filipino American in rural Alaska', 'a strict Asian household', 'class barriers and industry gatekeeping', 'twenty years in a martial arts cult, and getting out', 'building the community you need'],
    goodFor: 'Anyone who has felt on the edges, theater makers, and people rebuilding after a hard chapter.',
    moments: [],
    yt: '', // TODO: add YouTube link
    ap: 'https://podcasts.apple.com/us/podcast/from-alaska-to-new-york-actor-ariel-estrada-champion/id1848559972?i=1000762021375',
    sp: 'https://open.spotify.com/episode/0YSsJAChm4icSXHElQbTlz'
  },
  {
    n: 9,
    name: 'Tharanga Goonetilleke',
    title: 'The Voice that Crosses Worlds — Tharanga Goonetilleke on Opera and the Meaning of Art',
    role: 'Opera singer',
    date: '2026-04-03',
    mins: 37,
    tags: ['music'],
    taxonomy: {
      discipline: ['music', 'visual'],
      geography: ['south-asia', 'united-states'],
      era: ['2010s-present'],
      theme: ['creative-process', 'craft-mastery', 'mentorship-lineage']
    },
    blurb: 'Sri Lankan soprano Tharanga Goonetilleke talks about the teachers who shaped her and a career that has taken her from opera stages to classrooms and TED Talks. She also asks a larger question: what is artistic expression for?',
    description: `Tharanga Goonetilleke is one of opera's most distinctive voices — and one of its most thoughtful minds. We talk to her about her origins, the teachers who changed everything, taking her gift and passion to global audiences on stage, in TED talks and in classrooms, and a question that sits at the heart of art: what is the point of artistic expression?`,
    links: [
      { label: 'Tharanga\'s website', url: 'https://www.tharangagoonetilleke.com' },
      { label: 'Her music and TED Talks', url: 'https://www.tharangagoonetilleke.com/listen' },
      { label: 'Her artwork', url: 'https://www.tharangagoonetilleke.com/art-gallery' }
    ],
    kw: 'opera soprano singer voice classical ted talk teachers sri lanka opera soprano singer Juilliard Sri Lanka TED talk teacher painting artwork',
    themes: ['opera', 'teachers who change everything', 'what art is for', 'teaching and TED talks', 'Sri Lankan roots', 'her visual art'],
    goodFor: 'Singers, and anyone asking what art is really for.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=miYVR7N9a0c',
    ap: 'https://podcasts.apple.com/us/podcast/the-voice-that-crosses-worlds-tharanga-goonetilleke/id1848559972?i=1000759063087',
    sp: 'https://open.spotify.com/episode/0l9amo9OdBht5c69nvODq1'
  },
  {
    n: 8,
    name: 'Peter Lin',
    title: 'Peter Lin — The Jazz Trombonist on Playing Final Fantasy and Studio Ghibli',
    role: 'Trombonist, producer, educator',
    date: '2026-03-20',
    mins: 35,
    tags: ['music'],
    taxonomy: {
      discipline: ['music'],
      geography: ['taiwan', 'united-states', 'japan'],
      era: ['2010s-present'],
      theme: ['identity-diaspora', 'creative-process', 'craft-mastery', 'mentorship-lineage']
    },
    blurb: 'Trombonist Peter Lin grew up with classical music and Christian rock at home, but found his way to jazz. He talks about his Taiwanese heritage, his love of anime and video-game music, and how those influences enter his work.',
    description: `Peter Lin is a Taiwanese-American trombonist, producer, and educator based in New Jersey & New York City. He was born in Baton Rouge, Louisiana and raised in northern New Jersey. His parents love classical and Christian rock music. So how did he find his way into jazz?

In this episode of Asians in Art, we unpack Peter's story – from school band to quartet – exploring what jazz means to him, his love of Anime and how his cultural heritage became a source of inspiration.`,
    links: [
      { label: 'Sweet as Honey, from the album With Respect', url: 'https://peterlin.bandcamp.com/album/with-respect' },
      { label: 'Alishan, with the AAPI Jazz Collective, from the album Identity', url: 'https://peterlin.bandcamp.com/album/identity' },
      { label: 'Peter\'s music and upcoming shows', url: 'https://www.peterlinmusic.com/' }
    ],
    kw: 'jazz trombone taiwanese american new jersey baton rouge jazz trombone Final Fantasy Studio Ghibli anime video games cosplay Teresa Teng Taiwan Taiwanese AAPI Jazz Collective With Respect Identity Alishan',
    themes: ['finding jazz', 'from school band to quartet', 'anime, video game and Studio Ghibli music', 'Taiwanese heritage as inspiration', 'teaching music'],
    goodFor: 'Jazz fans, anime and video game music lovers, and music students.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=0HjhLWfukb4',
    ap: 'https://podcasts.apple.com/us/podcast/peter-lin-jazz-trombonist-teresa-teng-and-anime/id1848559972?i=1000756376822',
    sp: 'https://open.spotify.com/episode/3ay9NX0r1dGOqy5gfFQ2XE'
  },
  {
    n: 7,
    name: 'David Lee Huynh',
    title: 'David Lee Huynh — From stage to DC\'s All-Star Superman and D&D: Encounter Party',
    role: 'Actor, writer, narrator',
    date: '2026-03-06',
    mins: 41,
    tags: ['stage', 'screen'],
    taxonomy: {
      discipline: ['stage', 'screen'],
      geography: ['united-states', 'southeast-asia'],
      era: ['2010s-present'],
      theme: ['identity-diaspora', 'social-consciousness', 'craft-mastery']
    },
    blurb: 'From Shakespeare to more than 100 audiobooks, David Lee Huynh has built a career across stage and voice performance. The Louisiana-born actor discusses the challenges of working as an Asian American and narrating DC\'s All-Star Superman.',
    description: `David started his journey into acting in Lafayette, Louisiana. How did he make his way onto the New York stage and go on to become an award winning audiobook narrator, with over 100 book titles under his belt?

In this episode of Asians in Art, we speak to David about the challenges he faced as an Asian American, his path to acting, and how his early focus on forging a sustainable career ultimately led to a SOVAS Voice Arts award for his narrations, including DC's All-Star Superman audiobook.`,
    links: [],
    kw: 'shakespeare merchant of venice henry iv tom hanks superman dc all-star narrator audiobook audiobook narrator narration voice acting SOVAS DC All-Star Superman Dungeons and Dragons D&D Encounter Party Louisiana Lafayette Shakespeare Vietnamese immigrants Merchant of Venice Henry IV Tom Hanks',
    themes: ['growing up in Louisiana as a child of Vietnamese immigrants', 'challenges as an Asian American actor', 'building a sustainable career', 'narrating more than 100 audiobooks', 'DC\'s All-Star Superman'],
    goodFor: 'Actors thinking long-term, voice actors, and audiobook lovers.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=1ingZ1s9k3Q',
    ap: 'https://podcasts.apple.com/us/podcast/david-lee-huynh-from-stage-to-dcs-all-star-superman/id1848559972?i=1000753671795',
    sp: 'https://open.spotify.com/episode/7BMFZmuJiYxGieDgq5Lv6u'
  },
  {
    n: null,
    name: 'Catch Up Corner',
    title: '',
    role: 'Bonus: news from past guests',
    date: '2026-03-03',
    mins: 6,
    tags: [],
    blurb: 'A six-minute update on former Asians in Art guests, including new books, music awards and exhibitions since their conversations with us.',
    description: `What have our guests been up to since we last spoke with them? From books to music awards to exhibitions, we give you the latest.`,
    links: [],
    kw: 'bonus update news past guests books awards exhibitions',
    themes: ['updates from past guests', 'new books', 'music awards', 'exhibitions'],
    goodFor: 'Regular listeners who want to know what past guests are up to. Only about 6 minutes.',
    moments: [],
    yt: '',
    ap: 'https://podcasts.apple.com/us/podcast/catch-up-corner/id1848559972?i=1000752899358',
    sp: ''
  },
  {
    n: 6,
    name: 'Lauren Yee',
    title: 'Lauren Yee — Steinberg Playwright Awardee on Cambodian Psych-Rock, 1980s China & Post-Soviet Life',
    role: 'Playwright',
    date: '2026-02-20',
    mins: 34,
    tags: ['stage'],
    taxonomy: {
      discipline: ['stage'],
      geography: ['united-states', 'china', 'southeast-asia'],
      era: ['1970s-1980s', '1990s-2000s'],
      theme: ['creative-process', 'migration-memory', 'social-consciousness', 'mentorship-lineage']
    },
    blurb: 'A Cambodian psychedelic-rock record, a basketball game in 1989 Beijing, and life after the Soviet Union: playwright Lauren Yee finds stories in unusual corners of history. She discusses her plays and the importance of finding a community as a writer.',
    description: `It's said that history is written in stone, but playwright Lauren Yee finds it in the ordinary, whether in the groove of a Cambodian psych-rock record, at a basketball game in Beijing 1989 or in post-Soviet Union in the 1990s.

San Francisco-born Yee has made a career of exploring the crossover of the personal and the political, finding humor in the heart of great historical change.

In this episode of Asians in Art, we trace her trajectory from a childhood interest in storytelling to her position as one of the most vital voices in US theater.

Inside the Episode:

- Yee's childhood in San Francisco and how it fostered a unique perspective on identity.
- The stories behind her acclaimed plays, from The Great Leap's exploration of US-China relations at a critical juncture to Mother Russia's portrait of post-Soviet change.
- Advice for up-and-coming writers on cultivating community.`,
    links: [
      { label: 'Lauren\'s plays', url: 'https://laurenyee.com' }
    ],
    kw: 'playwright plays san francisco cambodian rock band psych rock chinese basketball great leap playwright plays Cambodian Rock Band psych rock The Great Leap basketball Beijing 1989 Mother Russia Soviet Steinberg San Francisco writing Dengue Fever Central Asia',
    themes: ['playwriting', 'history found in ordinary things', 'US-China relations', 'post-Soviet life', 'humor in big historical change', 'advice on building a writing community'],
    goodFor: 'Writers, theater lovers and history buffs.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=RVd5C3I3JNE',
    ap: 'https://podcasts.apple.com/us/podcast/lauren-yee-cambodian-psych-rock-chinese-basketball/id1848559972?i=1000750682865',
    sp: 'https://open.spotify.com/episode/5sIspotoHBZQsL7a4h0kMn'
  },
  {
    n: 5,
    name: 'Jo Mei & Kenneth Lee',
    title: 'Jo Mei and Kenneth Lee — An Obie Award, a COVID Rehearsal and the Reality of Being an Actor',
    role: 'Actors',
    date: '2026-01-30',
    mins: 64,
    tags: ['screen', 'stage'],
    taxonomy: {
      discipline: ['screen', 'stage'],
      geography: ['united-states'],
      era: ['2010s-present'],
      theme: ['identity-diaspora', 'social-consciousness', 'craft-mastery']
    },
    blurb: 'Actors Jo Mei and Kenneth Lee know the realities of making a living on stage and screen. They discuss their craft, the barriers Asian American performers still face, and what has—and hasn\'t—changed in the industry.',
    description: `In this episode, actors Jo Mei and Kenneth Lee discuss a life devoted to acting, the essence of acting and the drive for greater representation of Asian Americans in movies, television, and theater productions.

Kenneth Lee is an accomplished actor and advocate known for his versatility across major international stages and television. He famously originated the leading role of Hsu in Matt Charman’s The Machine, performing at the Park Avenue Armory, Donmar Warehouse, and the Manchester International Festival. His extensive theater credits range from classical turns in Hamlet and Henry IV Parts 1 & 2 at The Shakespeare Theatre to contemporary works like Snow in Midsummer at Classic Stage Company and The Great Leap at Portland Center Stage. A familiar face on screen, Kenneth has appeared in critically acclaimed series such as Mr. Robot, Search Party, The Blacklist, and Power Book III: Raising Kanan. Beyond his performance work, he is a founding member of the Asian American Performers’ Action Coalition (AAPAC), a recipient of a Tony Honor for Excellence in the Theatre.

Jo Mei is an OBIE Award-winning actress currently appearing in Compagnia de’ Colombari’s production of King Lear at The Ellen Stewart Theatre (January 23 – February 8, 2026). She is widely celebrated for her work in the world-premiere of Salesman之死 with Yangtze Rep, and her notable New York stage credits include Anatomy of a Suicide at the Atlantic Theater, The World of Extreme Happiness at Manhattan Theatre Club, and Lunch Bunch with PlayCo/Clubbed Thumb. On the regional circuit, she has appeared in acclaimed productions such as The Great Wave at Berkeley Rep, King of Hell’s Palace at The Goodman, and Fingersmith at A.R.T.`,
    links: [
      { label: 'Jo Mei\'s website', url: 'https://www.jomei.com' }
    ],
    kw: 'acting actor actress grit representation television tv movies asian american acting actor actress Obie COVID AAPAC Tony The Machine Hamlet King Lear Mr. Robot The Blacklist Salesman Yangtze Rep representation',
    themes: ['the reality of being a working actor', 'rehearsing through COVID', 'representation on stage and screen', 'advocacy for Asian American performers', 'an Obie Award'],
    goodFor: 'Actors, and anyone starting out in a tough business.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=OO3fCEte46M',
    ap: 'https://podcasts.apple.com/us/podcast/jo-mei-and-kenneth-lee-on-grit-and-acting/id1848559972?i=1000747374480',
    sp: 'https://open.spotify.com/episode/2CWo3Dt73V7YGdoMsj1Ol0'
  },
  {
    n: 4,
    name: 'Xyza Cruz Bacani',
    title: 'Xyza Cruz Bacani — From Hong Kong Streets to the Magnum Foundation and New York',
    role: 'Photographer and interdisciplinary artist',
    date: '2026-01-16',
    mins: 54,
    tags: ['visual'],
    taxonomy: {
      discipline: ['visual'],
      geography: ['southeast-asia', 'hong-kong', 'united-states'],
      era: ['2010s-present'],
      theme: ['identity-diaspora', 'migration-memory', 'social-consciousness', 'craft-mastery']
    },
    blurb: 'At 19, Xyza Cruz Bacani left the Philippines to work as a nanny in Hong Kong. A camera changed her path. We meet her at The Diaspora is Home in New York to discuss photography, migrant labor and belonging.',
    description: `For this episode of Asians in Art, we spoke with interdisciplinary artist Xyza Cruz Bacani at her most recent installation, The Diaspora is Home, at Flux IV in New York.

At the age of 19, Xyza travelled from Bambang, Nueva Vizcaya to join her mother in Hong Kong, to work as a nanny for an affluent family. Bacani started taking casual photographs after purchasing her first digital single-lens reflex camera with a loan from her employer.

She is known for her black-and-white photographs of Hong Kong and documentary projects about migration and the intersections of labor and human rights. She is one of the Magnum Foundation's Human Rights Fellows and a winner of multiple awards for her works. She has been recognized as one of Asia Society’s Asia 21 Young Leaders, Artpil’s 30 Under 30 Women Photographers, Forbes’s 30 Under 30 Asia, and BBC’s 100 Women of the World. Her artistic accomplishments are documented by the Philippines House of Representatives under ‘House Resolution No. 1969’.`,
    links: [
      { label: 'Xyza\'s website', url: 'https://www.xyzacruzbacani.com' }
    ],
    kw: 'photography photographer documentary migration labor human rights magnum lens filipino photography photographer camera Hong Kong Philippines Filipino nanny domestic worker migration diaspora Magnum human rights Forbes BBC 100 Women Diaspora is Home',
    themes: ['from nanny to photographer', 'following her mother to Hong Kong', 'migration and diaspora', 'labor and human rights', 'black-and-white street photography'],
    goodFor: 'Photographers, self-taught artists, and anyone who cares about migrant workers.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=h7CNdCw7Ocs',
    ap: 'https://podcasts.apple.com/us/podcast/xyza-cruz-bacani-beyond-the-lens/id1848559972?i=1000745439858',
    sp: 'https://open.spotify.com/episode/5LbB9baX2mMd5pMxjHa7pv'
  },
  {
    n: 3,
    name: 'Nancy Matsumoto',
    title: 'Nancy Matsumoto — James Beard Award Winner on the Women Fixing Our Food System',
    role: 'Author',
    date: '2025-12-19',
    mins: 27,
    tags: ['food'],
    taxonomy: {
      discipline: ['literature', 'food'],
      geography: ['japan', 'united-states'],
      era: ['2010s-present', 'cross-generational'],
      theme: ['identity-diaspora', 'migration-memory', 'social-consciousness', 'craft-mastery']
    },
    blurb: 'Why are women at the forefront of efforts to change the way food is grown and sold? James Beard Award-winning writer Nancy Matsumoto discusses her book Reaping What She Sows, Japanese American family history and her long-standing fascination with food.',
    description: `Nancy Matsumoto is an award-winning author who writes about agroecology, food sovereignty, the vibrant world of food and drink, and Japanese American culture and history.

Her latest book, Reaping What She Sows: How Women Are Rebuilding Our Broken Food System, shares the stories of the female changemakers who are innovating shorter and more transparent food supply chains that prioritize sustainability and equity – against the odds.

A third-generation Japanese American and holder of three sake certifications, she is the co-author of the James Beard award-winning Exploring the World of Japanese Craft Sake (Tuttle Publishing, 2022). Her book, By the Shore of Lake Michigan (UCLA Asian American Studies Center Press, 2024), a translation of a volume of Japanese tanka poetry published in 1960 by her grandparents Tomiko and Ryokuyō Matsumoto, was awarded an American Book Award in 2025.

We talk with Nancy about her latest book, her craft, and how food has been front and center of her life since the very first taste she had as a baby.`,
    links: [
      { label: 'Nancy\'s website and Substack', url: 'https://www.nancymatsumoto.com/' }
    ],
    kw: 'book writer agroecology food sovereignty drink japanese american women reaping what she sows sustainability food farming agroecology sake James Beard Reaping What She Sows tanka poetry American Book Award grandparents Japanese American sustainability women',
    themes: ['women fixing the food system', 'sustainability', 'sake', 'Japanese American family history', 'translating her grandparents\' poetry'],
    goodFor: 'Food and drink lovers, writers, and anyone interested in a fairer food system.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=AUMNh-aDJLs',
    ap: 'https://podcasts.apple.com/us/podcast/nancy-matsumoto-how-women-change-makers-are-reshaping/id1848559972?i=1000742032450',
    sp: 'https://open.spotify.com/episode/6gfxVrqKWc7tQcxH0W8dkE'
  },
  {
    n: 2,
    name: 'Mariko Anraku',
    title: 'Mariko Anraku — Juno Award Winner, Met Opera Harpist on a Life in Music',
    role: 'Harpist, Metropolitan Opera Orchestra',
    date: '2025-11-28',
    mins: 31,
    tags: ['music'],
    taxonomy: {
      discipline: ['music'],
      geography: ['japan', 'united-states'],
      era: ['1990s-2000s', 'cross-generational'],
      theme: ['creative-process', 'craft-mastery', 'mentorship-lineage']
    },
    blurb: 'Mariko Anraku has played harp with the Metropolitan Opera Orchestra since 1995. She reflects on the teachers who shaped her musical life and the collaborations that have taken her beyond the standard classical repertoire, including Kevin Lau\'s ballet score for Kimiko\'s Pearl.',
    description: `Japanese harpist Mariko Anraku and Juno award winner has been hailed as “a masterful artist of intelligence and wit” (New York Times) and “a manifestation of grace and elegance” (Jerusalem Post). Since 1995, she has been the Associate Principal Harpist of the world renowned Metropolitan Opera Orchestra in New York.

Anraku's talent has earned her numerous honors, including first prize at the 1st Nippon Harp Competition and both third prize and the Pearl Chertok Prize for her exceptional performance at the 11th International Harp Contest in Israel.

As an EMI Classics recording artist, she performs at prestigious festivals and venues worldwide, capturing audiences as a soloist, chamber musician and orchestral musician. While deeply rooted in Western classical tradition, Anraku is passionate about pushing the harp into new creative territory through contemporary works. She's collaborated with Japanese composer Toshio Hosokawa and Buddhist monks, and with Canadian composer Kevin Lau on his original ballet score for Kimiko's Pearl.

Beyond performing, Anraku shares her knowledge as a judge at international competitions and teaches at the Manhattan School of Music, Bard Conservatory, and The Pacific Music Festival.

She recently sat down with Asians in Art for a heartfelt conversation about her musical upbringing, her love of opera, and the wisdom she shares with young musicians finding their own paths.`,
    links: [],
    kw: 'harp classical orchestra met opera juno kimiko pearl kevin lau mentors harp harpist Met Opera Metropolitan orchestra classical Juno Kimiko\'s Pearl Kevin Lau Toshio Hosokawa Buddhist monks Manhattan School of Music Juilliard Japan',
    themes: ['the harp', 'life in the Met Opera orchestra', 'growing up in music', 'new music and unusual collaborations', 'advice for young musicians'],
    goodFor: 'Classical music fans and young musicians finding their path.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=UMQRQbc2WnQ',
    ap: 'https://podcasts.apple.com/us/podcast/mariko-anraku-loving-mentors-lifelong-devotion-and/id1848559972?i=1000738781456',
    sp: 'https://open.spotify.com/episode/5slABjIEvyIW4TtY0Cs1cv'
  },
  {
    n: 1,
    name: 'Po Chih Leong',
    title: 'Po-Chih Leong — Filming the Kowloon Walled City & the Film That Earned Chow Yun-Fat an Acting Award',
    role: 'Film director',
    date: '2025-10-25',
    mins: 26,
    tags: ['screen'],
    taxonomy: {
      discipline: ['screen'],
      geography: ['hong-kong', 'uk', 'china'],
      era: ['1970s-present', 'cross-generational'],
      theme: ['identity-diaspora', 'creative-process', 'craft-mastery', 'migration-memory']
    },
    blurb: 'Asians in Art kicks off with British-Chinese film director Po Chih Leong, a pioneer who charted his own filmmaking path and whose films helped reshape Hong Kong\'s cinematic landscape. Karuna, Szewah and Po Chih discuss his films, the diaspora experience and his biggest creative influence.',
    description: `Asians in Art kicks off with British-Chinese film director Po Chih Leong, a pioneer who has charted his own distinct film making path, and whose films helped reshape Hong Kong’s cinematic landscape.
Throughout his career, Leong has used drama and comedy to explore the cultural tensions between East and West and the resilience of humanity amid violence and chaos.

Join Karuna, Szewah and Po Chih as they discuss his films, the diaspora experience and his biggest creative influence.

This podcast features Jumping Ash (1976), Hong Kong 1941 (1986) starring Chow Yun Fat, Cecilia Yip and Alex Man, Ping Pong (1986) starring Lucy Liu and David Yip, and The Jade Pendant (2017), based on the story by L.P. Leung, starring Clara Yee, Tzi Ma, Russell Wong, Godfrey Gao and Mark Boone Junior.`,
    links: [],
    kw: 'cinema movies hong kong british chinese diaspora director Hong Kong cinema film director Chow Yun-fat Kowloon Walled City Hong Kong 1941 Ping Pong Lucy Liu Jumping Ash The Jade Pendant BBC British Chinese diaspora',
    themes: ['Hong Kong cinema', 'East-West cultural tension', 'the diaspora experience', 'filming the Kowloon Walled City', 'working with Chow Yun-fat'],
    goodFor: 'Film lovers, Hong Kong cinema fans, and anyone in the diaspora.',
    moments: [],
    yt: 'https://www.youtube.com/watch?v=HjuYvbBTbdw',
    ap: 'https://podcasts.apple.com/us/podcast/how-po-chih-leong-became-one-of-cinemas-most/id1848559972?i=1000733452021',
    sp: 'https://open.spotify.com/episode/7A76Ul1TfDePedBMae08pZ'
  }

];
