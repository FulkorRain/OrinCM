const THREAD_PAGE = "thread.html";
const FORUM_404_PATH = new URL("404pages/bulletinbytes404.html", window.location.href).pathname;

const PAGINATION = {
  totalPages: 10,
  currentPage: 1,
  prevLabel: "< Previous",
  nextLabel: "Next >",
  defaultRedirect: FORUM_404_PATH,
}

const PUBLIC_THREADS = [
  {
    id: "weird-mall-ads",
    title: "Weird Mall Ads",
    author: "Butterfly♡Kisser",
    posts: 7,
    views: 212,
    lastPost: "12-04-1999",
    type: "thread",
    content: [
      {
        author: "Butterfly♡Kisser",
        userTitle: "Lurker",
        joinDate: "Nov 1998",
        postCount: 4,
        location: "The Internet",
        avatar: "../../public/images/user-icon.png",
        date: "12-04-1999, 01:12 PM",
        signature: "Pretty High (for a Butterfly)",
        text: `Does anyone remember those weird ads for that mall in Alberta? I forgot the name but always found the ads so odd lol like they kinda gave me a funny feeling whenever they came on. Does anyone else remember this?`
      },
      {
        author: "de0rdra",
        userTitle: "Lurker",
        joinDate: "Mar 1999",
        postCount: 16,
        location: "Nice try",
        avatar: "../../public/images/user-icon.png",
        date: "12-04-1999, 01:44 PM",
        signature: "...",
        text: `Blast from the past lol, yeah super weird vibe I don’t know the name either but I remember what you’re talking about. MINI GOOOLF`
      },
      {
        author: "Cringe_Lizard",
        userTitle: "Admin",
        joinDate: "Jun 1998",
        postCount: 87,
        location: "Montana",
        avatar: "../../public/images/user-icon.png",
        date: "12-04-1999, 02:20 PM",
        signature: "Hangin' loose.",
        text: `I believe you mean Myriad Mall which was being built in Hartsorn Creek Alberta. It did not get finished, for obvious reasons. Kinda sad because from the photos we do have it looks pretty sick lol`
      },
      {
        author: "Butterfly♡Kisser",
        userTitle: "Lurker",
        joinDate: "Nov 1998",
        postCount: 4,
        location: "The Internet",
        avatar: "../../public/images/user-icon.png",
        date: "12-04-1999, 02:31 PM",
        signature: "Pretty High (for a Butterfly)",
        text: `Yes that’s the one! Amazing!`
      },
      {
        author: "omelio",
        userTitle: "Poster Boy",
        joinDate: "Feb 1998",
        postCount: 108,
        location: "Spain",
        avatar: "../../public/images/user-icon.png",
        date: "12-04-1999, 03:05 PM",
        signature: "How do you like your eggs?",
        text: `Here’s some <a href="../html/hartsorngazette.html#mall-advert" id="mall-link">more info</a> on it if you are curious. I agree it is too bad they couldn’t finish.`
      },
      {
        author: "gherKen",
        userTitle: "Lurker",
        joinDate: "Apr 1998",
        postCount: 33,
        location: "Brine",
        avatar: "../../public/images/user-icon.png",
        date: "12-04-1999, 03:47 PM",
        signature: "Feelin fine",
        text: `I remember reading something that the main architect was like a total freak and delayed the construction a bunch with unreasonable demands and whatnot, so maybe wouled never have opened anyway…`
      },
      {
        author: "mike83",
        userTitle: "Poster Boy",
        joinDate: "Jan 1999",
        postCount: 148,
        location: "Alberta",
        avatar: "../../public/images/user-icon.png",
        date: "12-04-1999, 04:19 PM",
        signature: "IT Professional",
        text: `Yo man I remember these too! I always thought the popcorn one was so weird like I don’t need to drive three hours to some hick town for popcorn lol we have plenty of that here in civilization.`
      }
    ]
  },
  {
    id: "vietnamese-coffee",
    title: "Vietnamese Coffee",
    author: "Britney_Baby1",
    posts: 11,
    views: 249,
    lastPost: "11-03-1999",
    type: "thread",
    content: [
      {
        author: "Britney_Baby1",
        userTitle: "Poster Girl",
        joinDate: "Mar 1988",
        postCount: 183,
        location: "Possibly in Michigan",
        avatar: "../../public/images/user-icon.png",
        date: "11-01-1999, 07:15 PM",
        signature: "Springtime Soul",
        text: `I tried Vietnamese coffee for the first time yesterday and I love it! Does anyone know a good source near Lansing?`
      },
      {
        author: "hedgehog420",
        userTitle: "Lurker",
        joinDate: "Feb 1999",
        postCount: 14,
        location: "Green Zone",
        avatar: "../../public/images/user-icon.png",
        date: "11-01-1999, 08:02 PM",
        signature: "AOL Instant Messenger: hedgehog_420",
        text: `Not sure but I have seen canned condensed milk at Wrigley’s, that’s the main ingredient.`
      },
      {
        author: "Gabr1EL",
        userTitle: "Admin",
        joinDate: "Mar 1999",
        postCount: 144,
        location: "San Fran",
        avatar: "../../public/images/user-icon.png",
        date: "11-01-1999, 08:40 PM",
        signature: "Think Different",
        text: `That is not the main ingredient lol. The important ingredient is the coffee and specifically robusta beans, might as well be drinking a latte otherwise.`
      },
      {
        author: "hedgehog420",
        userTitle: "Lurker",
        joinDate: "Feb 1999",
        postCount: 14,
        location: "Green Zone",
        avatar: "../../public/images/user-icon.png",
        date: "11-01-1999, 08:52 PM",
        signature: "AOL Instant Messenger: hedgehog_420",
        text: `Hey don’t knock a good latte ;)`
      },
      {
        author: "Gabr1EL",
        userTitle: "Admin",
        joinDate: "Mar 1999",
        postCount: 144,
        location: "San Fran",
        avatar: "../../public/images/user-icon.png",
        date: "11-01-1999, 09:01 PM",
        signature: "Think Different",
        text: `Watch me, bitch.`
      },
      {
        author: "Xx_Legatus_xX",
        userTitle: "Lurker",
        joinDate: "Aug 1999",
        postCount: 66,
        location: "Manitoba",
        avatar: "../../public/images/user-icon.png",
        date: "11-02-1999, 10:18 AM",
        signature: "Alea iacta est",
        text: `Did you know Vietnamese coffee plantations only started like 10 years ago? It was a because East Germany couldn’t get decent coffee, and they were cutting it with stuff like pea flower (hard on the ol’ coffee maker lol), so they massively invested in Vietnamese plantations with the promise of a bunch of free coffee, but then the USSR fell apart so the contracts were void and Vietnam basically got a free coffee industry!`
      },
      {
        author: "Alondra69",
        userTitle: "Poster Girl",
        joinDate: "Dec 1997",
        postCount: 182,
        location: "Vancouver",
        avatar: "../../public/images/user-icon.png",
        date: "11-02-1999, 11:05 AM",
        signature: "We leave the whole club jazzy, Why the CIA wanna watch us?",
        text: `This thread is giving me Nam flashbacks (to my vacation last spring)`
      },
      {
        author: "Debora_Miller",
        userTitle: "Lurker",
        joinDate: "Sep 1999",
        postCount: 8,
        location: "USA",
        avatar: "../../public/images/user-icon.png",
        date: "11-02-1999, 12:30 PM",
        signature: "Always Learning",
        text: `It is a beautiful country. We bussed around Hanoi a couple years ago, did the Mua cave tour, and also saw this temple that had preserved monks that had undergone a process of self-mummification, eating next to nothing for years then drinking a tea containing basically wood varnish that would preserve their body and keep bugs away. Really something to imagine, painstakingly turning yourself into something that transcends humanity in a way. I don’t really know what to think about it but the image sticks with me, even if I could never do something like this.`
      },
      {
        author: "Gabr1EL",
        userTitle: "Admin",
        joinDate: "Mar 1999",
        postCount: 144,
        location: "San Fran",
        avatar: "../../public/images/user-icon.png",
        date: "11-02-1999, 01:15 PM",
        signature: "Think Different",
        text: `This is actually misinformation, while there are mummified monks in Vietnam the process of ritual self-mummification you are describing was only practiced in Japan.`
      },
      {
        author: "Debora_Miller",
        userTitle: "Lurker",
        joinDate: "Sep 1999",
        postCount: 8,
        location: "USA",
        avatar: "../../public/images/user-icon.png",
        date: "11-02-1999, 01:48 PM",
        signature: "Always Learning",
        text: `Well were you there? They looked self-mummified to us.`
      },
      {
        author: "gl0rk",
        userTitle: "Lurker",
        joinDate: "Oct 1988",
        postCount: 74,
        location: "A Strange Land",
        avatar: "../../public/images/user-icon.png",
        date: "11-03-1999, 09:40 AM",
        signature: "down too long in the midnight sea",
        text: `Dude that stuff is so gross, I much prefer Arabica beans.`
      }
    ]
  },
  {
    id: "immortal-dog",
    title: "Immortal Dog",
    author: "beb",
    posts: 10,
    views: 311,
    lastPost: "10-13-1999",
    type: "thread",
    content: [
      {
        author: "beb",
        userTitle: "Lurker",
        joinDate: "Mar 1988",
        postCount: 96,
        location: "Colorado",
        avatar: "../../public/images/user-icon.png",
        date: "10-12-1999, 06:22 PM",
        signature: ".",
        text: `Today I learned that a dog who lived 11,000 years ago got cancer, and that cancer adapted to become a venereal disease that spread to other dogs so that it’s still around to this day. It’s technically still dog cells though, but like a weird immortal dog that infects other dogs?`
      },
      {
        author: "Cntrl_心_Perk",
        userTitle: "Admin",
        joinDate: "Mar 1999",
        postCount: 182,
        location: "Ontario",
        avatar: "../../public/images/user-icon.png",
        date: "10-12-1999, 06:47 PM",
        signature: "Still in bed at ten, And work began at eight",
        text: `Whoa that’s so crazy.`
      },
      {
        author: "Alondra69",
        userTitle: "Poster Girl",
        joinDate: "Dec 1997",
        postCount: 182,
        location: "Vancouver",
        avatar: "../../public/images/user-icon.png",
        date: "10-12-1999, 07:19 PM",
        signature: "We leave the whole club jazzy, Why the CIA wanna watch us?",
        text: `If this cancer counts as a dog, then in a way if you think about it it’s the most successful dog that ever lived. If the “goal” of a cell is to propagate its genes, usually they do this by willfully self-terminating at the right time to serve the higher organism, and the cells that are too selfish and refuse become cancer but then they die anyway. Except this dog cell found a way to be selfish yet outlive the host by becoming a totally new type of dog.`
      },
      {
        author: "Beeblebrox42",
        userTitle: "Lurker",
        joinDate: "Jan 1998",
        postCount: 14,
        location: "Belfast",
        avatar: "../../public/images/user-icon.png",
        date: "10-12-1999, 07:55 PM",
        signature: "Don't Panic",
        text: `Imagine you make a cell and tell it to do its job as part of your kidney, then it’s just like “naw I’m doin’ my own thing.”`
      },
      {
        author: "Cntrl_心_Perk",
        userTitle: "Admin",
        joinDate: "Mar 1999",
        postCount: 182,
        location: "Ontario",
        avatar: "../../public/images/user-icon.png",
        date: "10-12-1999, 08:14 PM",
        signature: "Still in bed at ten, And work began at eight",
        text: `It’s actually kinda crazy so many cells don’t do that to be honest, but thankfully those types of paradigm-rejecting cells aren’t usually good at accomplishing much on their own I guess, or cooperating with other cancer cells.`
      },
      {
        author: "Beeblebrox42",
        userTitle: "Lurker",
        joinDate: "Jan 1998",
        postCount: 14,
        location: "Belfast",
        avatar: "../../public/images/user-icon.png",
        date: "10-12-1999, 08:30 PM",
        signature: "Don't Panic",
        text: `See also: every failed radical political project.`
      },
      {
        author: "XXavier",
        userTitle: "Lurker",
        joinDate: "Jul 1999",
        postCount: 61,
        location: "USA",
        avatar: "../../public/images/user-icon.png",
        date: "10-12-1999, 09:02 PM",
        signature: "talk to the hand ☜☜",
        text: `[broken jpeg]`
      },
      {
        author: "beb",
        userTitle: "Lurker",
        joinDate: "Mar 1988",
        postCount: 96,
        location: "Colorado",
        avatar: "../../public/images/user-icon.png",
        date: "10-12-1999, 09:10 PM",
        signature: ".",
        text: `Dude why?`
      },
      {
        author: "Gabr1EL",
        userTitle: "Admin",
        joinDate: "Mar 1999",
        postCount: 144,
        location: "San Fran",
        avatar: "../../public/images/user-icon.png",
        date: "10-12-1999, 09:31 PM",
        signature: "Think Different",
        text: `XXavier I have warned you twice now about posting graphic images. Your account will be suspended upon the next infraction.`
      },
      {
        author: "e1337_streetmeat",
        userTitle: "Lurker",
        joinDate: "Nov 1997",
        postCount: 95,
        location: "The Feydark",
        avatar: "../../public/images/user-icon.png",
        date: "10-13-1999, 11:48 AM",
        signature: "I have come to chew ass and kick bubblegum... and I'm all out of ass.",
        text: `3 years ago my aunt got a cancer diagnosis. Growing up she was always the person I knew I could talk to about anything, and I guess part of me got just used to this and thought that could continue forever. I started to struggle in school feeling isolated, had a falling out with my friendgroup and sort of hit rock bottom for a while, hiding out in my room all the time just playing online games to drown everything out. Everything just felt pointless to me I guess. And then one day I just kinda looked around at where I was and said fuck it, she wouldn’t want this for me. I started with little things like eating better going for walks, started studying a bit again, and I joined a soccer league and met a lot of really cool people that way. At times things still felt hard, but I felt like I had reasons to keep going now. Two months ago my Aunt saw my graduation ceremony, cancer-free for just over two years now. So I guess I just wanted to say if you are struggling with whatever, health or mental health or other stuff, it’s okay to take time you need and go at your pace, just know that sometimes it really does get better and don’t give up, because there are people cheering for you who care about you and want you to find a path through it (even people like myself out here on the web), even if you maybe can’t see them or they aren’t with you now.`
      }
    ]
  },
];

const SEARCH_THREADS = [
  {
    type: "redirect",
    keywords: ["triptych"],
    redirect: FORUM_404_PATH
  },

  {
    id: "apollo-transcripts-114",
    title: "transcripts page 114",
    type: "thread",
    keywords: ["apollo"],
    author: "apollo-11",
    posts: 1,
    views: 4,
    lastPost: "07-16-1999",
    content: [
      {
        author: "apollo-11",
        userTitle: "Lurker",
        joinDate: "Jul 1999",
        postCount: 114,
        location: "—",
        avatar: "../../public/images/user-icon.png",
        date: "07-16-1999, 10:22 AM",
        signature: "—",
        text: `01 10 22 05 CMP<br>
               Well, it looks like it's probably almost your dinner time down there, Earth. We'll show you our food cabinet here in a second.<br><br>
               01 10 22 14 CC<br>
               11, Roger.<br><br>
               01 10 22 38 CC<br>
               11, Houston. We see a box full of goodies there. Over.<br><br>
               01 10 22 43 CMP<br>
               We really have them, Charlie. We've got all kinds of good stuff. We've got coffee up here in the upper left and various breakfast items, bacon in little small bites, beverages like fruit drink, and over in the center part we have, oh, all kinds of things. Let me pull one out here and see what it is.<br><br>
               01 10 23 04 CC<br>
               Roger.<br><br>
               01 10 23 11 CMP<br>
               Hmm, well this one here says chicken stew but, uh… I think something's off here, the packaging on this one smells sorta like burnt popcorn.`
      }
    ]
  },
  {
    id: "worried-about-y2k",
    title: "Worried about Y2K?",
    type: "thread",
    keywords: ["y2k"],
    author: "i_wok_alone",
    posts: 10,
    views: 489,
    lastPost: "11-17-1999",
    content: [
      {
        author: "i_wok_alone",
        userTitle: "Lurker",
        joinDate: "May 1999",
        postCount: 63,
        location: "Illinois",
        avatar: "../../public/images/user-icon.png",
        date: "11-15-1999, 09:02 AM",
        signature: "We are ☆star-stuff☆",
        text: `Do you think this is all overblown? I get the basic idea off two many chars in the Date and a text overflow error but don’t understand why would that be such a big deal?`
      },
      {
        author: "jim1972",
        userTitle: "Lurker",
        joinDate: "Aug 1999",
        postCount: 3,
        location: "Florida",
        avatar: "../../public/images/user-icon.png",
        date: "11-15-1999, 10:14 AM",
        signature: "Roush 5-car",
        text: `We will be abkle to deal with it but consequences would be pretty bnd if we didn’t lol`
      },
      {
        author: "Barfolomew",
        userTitle: "Lurker",
        joinDate: "May 1998",
        postCount: 89,
        location: "The Web",
        avatar: "../../public/images/user-icon.png",
        date: "11-15-1999, 11:33 AM",
        signature: "There goes the neighborhood.",
        text: `Basically you need to go into the source code on every device and update so there’s enough space for the date change or at least change the way the date updates`
      },
      {
        author: "Tears_in_the_Brain",
        userTitle: "Lurker",
        joinDate: "Sep 1999",
        postCount: 9,
        location: "Manitoba",
        avatar: "../../public/images/user-icon.png",
        date: "11-15-1999, 01:47 PM",
        signature: "Nü metal 4 lyfe",
        text: `Couldn’t they send some kind of update like you said but wirelessly somehow, like beam it into all the computers instead of going door to door?`
      },
      {
        author: "Barfolomew",
        userTitle: "Lurker",
        joinDate: "May 1998",
        postCount: 89,
        location: "The Web",
        avatar: "../../public/images/user-icon.png",
        date: "11-15-1999, 02:10 PM",
        signature: "There goes the neighborhood.",
        text: `Sure wireless beaming. That might be the dumbest thing I have ever read on this site and that is saying something (¬_¬)`
      },
      {
        author: "❀Rosicrucian❊Druid⏾࣪",
        userTitle: "Poster Boy",
        joinDate: "Dec 1997",
        postCount: 513,
        location: '<a href="../html/nightofpan.html">Night of Pan</a>',
        avatar: "../../public/images/user-icon.png",
        date: "11-16-1999, 12:05 AM",
        signature: "Citizen of Starship Earth",
        text: `The Millennium will be a time of great transformation! Echoes of our past lives will be reaching out at this time to help align human consciousness towards a more harmonious future.`
      },
      {
        author: "TruthWolf23",
        userTitle: "Poster Boy",
        joinDate: "Nov 1997",
        postCount: 744,
        location: '<a href="../html/spark.html">The Irreplaceable Spark</a>',
        avatar: "../../public/images/user-icon.png",
        date: "11-16-1999, 12:41 AM",
        signature: "SOVEREIGN",
        text: `Or just maybe they are using the Y2K SCAM to control YOUR life? Couldn’t be that, must be a bunch of hippy shit…`
      },
      {
        author: "❀Rosicrucian❊Druid⏾࣪",
        userTitle: "Poster Boy",
        joinDate: "Dec 1997",
        postCount: 513,
        location: '<a href="../html/nightofpan.html">Night of Pan</a>',
        avatar: "../../public/images/user-icon.png",
        date: "11-16-1999, 01:03 AM",
        signature: "Citizen of Starship Earth",
        text: `You are stuck in the old paradigms. We don’t need to worry about all these petty political arguments when the future is so much bigger than politics. Join with me, for my party and project is the HUMAN project!`
      },
      {
        author: "TruthWolf23",
        userTitle: "Poster Boy",
        joinDate: "Nov 1997",
        postCount: 744,
        location: '<a href="../html/spark.html">The Irreplaceable Spark</a>',
        avatar: "../../public/images/user-icon.png",
        date: "11-16-1999, 01:22 AM",
        signature: "SOVEREIGN",
        text: `How about you put down the reefer for ONE SECOND and OPEN your EYES. You think all they want with your computer is to ADD an extra DIGIT in the SOURCE CODE? If your brain isn’t completely cooked from Pynchon and Microdots you need to WAKE UP!`
      },
      {
        author: "Potemkin_prince",
        userTitle: "Admin",
        joinDate: "Oct 1998",
        postCount: 277,
        location: "Right here, right now",
        avatar: "../../public/images/user-icon.png",
        date: "11-17-1999, 08:50 AM",
        signature: "Praise loudly, blame quietly.",
        text: `This thread has been locked by the moderator. Please review our forum rules and keep things civil.
Yes, you. If you want to keep your account don’t make me explain this again.`
      }
    ]
  },
  {
    id: "horrors-of-the-space-race",
    title: "Horrors of the Space Race?",
    type: "thread",
    keywords: ["apollo"],
    author: "_aco1Yte_",
    posts: 9,
    views: 212,
    lastPost: "05-27-1999",
    content: [
      {
        author: "_aco1Yte_",
        userTitle: "Lurker",
        joinDate: "Nov 1998",
        postCount: 49,
        location: "wouldn't you like to know",
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 11:14 AM",
        signature: "A naked blade is reckoned to be less obscene than a naked woman.",
        text: `hey, I've been trying to keep up with the Triptych file drops, and a couple of the declassified documents refer offhandedly to the "horrors of the space race." Does anyone know what these are referring to? For example: [www.cia.gov/readingroom/triptych/apollo11]`
      },
      {
        author: "Cyrano-de-Bergerac",
        userTitle: "Poster Boy",
        joinDate: "Feb 1998",
        postCount: 206,
        location: "17th Century France",
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 12:30 PM",
        signature: "Who knows her smile has known a perfect thing.",
        text: `What always confused me is the official timeline. How could they go from first Apollo lunar landings to fully operational moon bases within a few years? I know the official narrative is "concrete from moonrock" plus that molecular bonding stuff, if that's even real science.`
      },
      {
        author: "i_wok_alone",
        userTitle: "Lurker",
        joinDate: "May 1999",
        postCount: 63,
        location: "Illinois",
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 01:45 PM",
        signature: "We are ☆star-stuff☆",
        text: `Or maybe the bases were already there when we arrived?...`
      },
      {
        author: "✴︎blacklight✴︎",
        userTitle: "Lurker",
        joinDate: "Oct 1998",
        postCount: 91,
        location: "cyberspace",
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 02:10 PM",
        signature: "The freedom of other men, far from negating or limiting my freedom, is, on the contrary, its necessary premise and confirmation.",
        text: `My theory is that all of that is a misdirection. Search for the alias "Matador." Whoever he was, apparently he was head of this Meridian group, but he was also involved in the velvet massacre? Seems kinda like the CIA casually murdered a few thousand Czech communists and assumes we won't notice…`
      },
      {
        author: "TruthWolf23",
        userTitle: "Poster Boy",
        joinDate: "Nov 1997",
        postCount: 744,
        location: "SOVEREIGN",
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 03:00 PM",
        signature: "SOVEREIGN",
        text: `Hmm I guess you SHEEP PEOPLE still haven't figured out that "COMMUNISM" is a CIA PSYOP, yet you gobble up every file drop like TEAT MILK. Disappointing yet expected. If any of you are thirsty for an actual breakdown of what the "government" is doing to us, including the covered-up dosing of AMERICAN ASTRONAUTS in the 1970s by a ROGUE CIA ASSET and how the "nonexistent" drug found its way onto the books of a civilian ARCHITECTURAL FIRM, I explain it all on THE IRREPLACEABLE SPARK. Follow the TRUTH at the link in my signature.`
      },
      {
        author: "❀Rosicrucian❊Druid⏾࣪",
        userTitle: "Poster Boy",
        joinDate: "Dec 1997",
        postCount: 513,
        location: '<a href="../html/nightofpan.html">Night of Pan</a>',
        avatar: "https://placehold.co/80x80",
        date: "11-16-1999, 01:03 AM",
        signature: "Citizen of Starship Earth",
        text: `Governments and kings control only those thoughts which we give to them. Yet you continually divert discussions towards these terrestrial topics. Truly we are sad for you.`
      },
      {
        author: "_aco1Yte_",
        userTitle: "Lurker",
        joinDate: "Nov 1998",
        postCount: 49,
        location: "wouldn't you like to know",
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 03:44 PM",
        signature: "A naked blade is reckoned to be less obscene than a naked woman.",
        text: `Matador? I'll look into that, thanks.`
      },
      {
        author: "<i>Profile no longer exists.</i>",
        userTitle: "",
        joinDate: "",
        postCount: 0,
        location: "",
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 04:12 PM",
        signature: "",
        text: `<i>This post removed by moderator.</i>`
      },
      {
        author: "Barfolomew",
        userTitle: "Lurker",
        joinDate: "May 1998",
        postCount: 89,
        location: "The Web",
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 05:00 PM",
        signature: "There goes the neighborhood.",
        text: `Is someone taking down Triptych posts? I'm searching stuff that I know was on here a few days ago and I'm getting weird errors.`
      },
      {
        author: "Potemkin_prince",
        userTitle: "Admin",
        joinDate: "Oct 1998",
        postCount: 277,
        location: "Right here, right now",
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 05:30 PM",
        signature: "Praise loudly, blame quietly.",
        text: `No, we aren't. Triptych files and related discussion is allowed so long as usual guidelines are adhered to.`
      }
    ]
  },

  {
    id: "vintage-musical-theatre-review",
    title: "Vintage Musical Theatre Review",
    type: "thread",
    keywords: ["matador"],
    author: "Daaé",
    posts: 1,
    views: 17,
    lastPost: "02-19-1998",
    content: [
      {
        author: "Daaé",
        userTitle: "Lurker",
        joinDate: "Jan 1998",
        postCount: 9,
        location: "Germany",
        avatar: "../../public/images/user-icon.png",
        date: "02-19-1998, 08:44 PM",
        signature: "The opposite of war isn't peace, it's creation.",
        text: `<a href="../../index.html?tab=super-villains"><img src="../../video/playbill.gif"/ height=400> </a> <br/>
              Dear reader, there were a great many aspects of last night's premiere performance of Triptych which I found quite baffling:<br><br>
               <p style="text-indent: 40px;">the choice to premiere on a remote yet kitschy low-caliber vacation haunt;</p><br>
               <p style="text-indent: 40px;">the questionable choice of lead soprano Leola Paolini and composer Arrigo Zann, both of whom have in defense done respectable work together with Rigoletto without the need to cross an ocean to debase themselves in experimental genre dreck (to bury my own lead);</p><br>
               <p style="text-indent: 40px;">the uneven mix of normal spoken dialogue and recitative, interspersed occasionally with a custom-built glass armonica in a manner which seemed to follow no known human aural logic;</p><br>
               <p style="text-indent: 40px;">the bizarre and tonally-uneven script and storyline, which I struggle to even recall now despite the many infuriating inconsistencies that so vexed me in the moment and so thoroughly tormented my slumber;</p><br>
               <p style="text-indent: 40px;">the choice of source material, selected solely for the associated controversies I'm sure and inelegantly contorted across the titular three acts;</p><br>
               <p style="text-indent: 40px;">the obtuse and unattractive playbills (of which I have shared a photograph, to spite specific prohibitions on doing so, as I feel the perpetrators of last evening's debacle owe me this much);</p><br>
               <p style="text-indent: 40px;">and to top it all off, the final sickly-yellow cherry on the black-spotted banana split, the privilege of being sat next to someone ostentatiously going by the moniker "Matador" who I did later learn to be a bona fide ex-convict on prison transfer, most likely consigned to view this dreadful musical theatre debacle as part of repaying their debt to society.</p><br>
               <p style="text-indent: 40px;">Perhaps I should count myself lucky that this dangerous individual never even arrived at their seat. Profoundly understandable, though if they had arrived and begun a murder spree then perhaps I and others could have been spared this entire war crime against the arts.</p><br>
               2 out of 7 stars<br>`
      }
    ]
  },

  {
    id: "anyone-heard-from-victoria-byatt",
    title: "Anyone heard from Victoria Byatt?",
    type: "thread",
    keywords: ["ambr051a"],
    author: "Elinor__Dashwood",
    posts: 3,
    views: 6,
    lastPost: "03-20-2000",
    content: [
      {
        author: "Elinor__Dashwood",
        userTitle: "Lurker",
        joinDate: "Mar 2000",
        postCount: 1,
        location: "__",
        avatar: "../../public/images/user-icon.png",
        date: "03-20-2000, 02:15 PM",
        signature: "",
        text: `Probably a long shot but a good friend of mine hasn't responded in a few weeks, last talked to her in January, wondering if anyone on here happens to know her. We played Anachrony Online almost daily, then she just stopped logging on. I've been watching the news, including Alberta news, and nothing. Wondering if maybe someone has a family contact? All I have is her MSN login and the recent chat log is really weird, I don't know who abr051a is but I'm kinda starting to get freaked out. <a href="../html/conversation-log.html">Click here to download.</a>`
      },
      {
        author: "gherKen",
        userTitle: "Lurker",
        joinDate: "Apr 1998",
        postCount: 33,
        location: "Brine",
        avatar: "../../public/images/user-icon.png",
        date: "03-20-2000, 03:02 PM",
        signature: "Feelin fine",
        text: `lol is this a prank?`
      },
      {
        author: "Elinor__Dashwood",
        userTitle: "Lurker",
        joinDate: "Mar 2000",
        postCount: 1,
        location: "__",
        avatar: "../../public/images/user-icon.png",
        date: "03-20-2000, 03:18 PM",
        signature: "",
        text: `The hell is wrong with you? Asshole`
      }
    ]
  },

  {
    id: "the-statue-in-hartsorn-creek",
    title: "The Statue in Hartsorn Creek",
    type: "thread",
    keywords: ["emet", "emmet"],
    author: "millenium_bug",
    posts: 3,
    views: 2,
    lastPost: "12-12-1999",
    content: [
      {
        author: "millenium_bug",
        userTitle: "Lurker",
        joinDate: "Mar 2000",
        postCount: 70,
        location: "Alberta",
        avatar: "../../public/images/user-icon.png",
        date: "12-12-1999, 07:34 PM",
        signature: "",
        text: `I don't think it's a statue of Emet Elkins, I think that thing is Emmet himself.`
      },
      {
        author: "millenium_bug",
        userTitle: "Lurker",
        joinDate: "Mar 2000",
        postCount: 70,
        location: "Alberta",
        avatar: "../../public/images/user-icon.png",
        date: "12-12-1999, 07:41 PM",
        signature: "",
        text: `I don't understand everything, but I think the website clock is there to keep him like that, to keep him "dead" like it says.`
      },
      {
        author: "millenium_bug",
        userTitle: "Lurker",
        joinDate: "Mar 2000",
        postCount: 70,
        location: "Alberta",
        avatar: "../../public/images/user-icon.png",
        date: "12-12-1999, 07:55 PM",
        signature: "",
        text: `The thing that's really freaking me out is that timer doesn't have space for a 13th digit, so then my question is what happens in January?`
      }
    ]
  },
  {
    id: "important-warning",
    title: "IMPORTANT!!",
    type: "thread",
    keywords: ["ra1nger"],
    author: "ulangershovich",
    posts: 5,
    views: 19,
    lastPost: "11-06-1999",
    content: [
      {
        author: "ugersh",
        userTitle: "Lurker",
        joinDate: "Dec 1998",
        postCount: 18,
        location: "Alberta",
        avatar: "../../public/images/user-icon.png",
        date: "11-06-1999, 04:00 PM",
        signature: "-RA1NGER",
        text: `If someone contacts you from a parallel timeline and tries to get you to do anything like alter code or build any machines, don't trust them. They say they are trying to stabilize and stop the spread, but their world is lost to the mall already. Now they are trying to send people through to colonize our unspoilt world. I've been doing what I can working on taking down the machines and neutralizing the colonists they send through, just hoping someone will see this warning and understand in time their true intentions. They are desperate.`
      },
      {
        author: "mike83",
        userTitle: "Poster Boy",
        joinDate: "Jan 1999",
        postCount: 148,
        location: "Alberta",
        avatar: "../../public/images/user-icon.png",
        date: "11-06-1999, 04:22 PM",
        signature: "IT Professional",
        text: `So…trying to take this at face value, how exactly would we know these "colonists" are people from a parallel timeline?`
      },
      {
        author: "ugersh",
        userTitle: "Lurker",
        joinDate: "Dec 1998",
        postCount: 18,
        location: "Alberta",
        avatar: "../../public/images/user-icon.png",
        date: "11-06-1999, 04:45 PM",
        signature: "-RA1NGER",
        text: `[broken jpg]`
      },
      {
        author: "mike83",
        userTitle: "Poster Boy",
        joinDate: "Jan 1999",
        postCount: 148,
        location: "Alberta",
        avatar: "../../public/images/user-icon.png",
        date: "11-06-1999, 05:00 PM",
        signature: "IT Professional",
        text: `what the hell?? Why would you photoshop a decapitated head to look like your own profile pic, you good bro?`
      },
      {
        author: "spamela(๏人๏)hamderson",
        userTitle: "Lurker",
        joinDate: "Sep 1999",
        postCount: 54,
        location: "Hawaii",
        avatar: "../../public/images/user-icon.png",
        date: "11-06-1999, 05:14 PM",
        signature: "MSN handle: devil_dogs1981",
        text: `uhhhhh yeah gonna guess bro is not good`
      }
    ]
  },
  {
    id: "murder-cabin",
    title: "murder cabin",
    author: "Antoine",
    posts: 7,
    views: 41,
    lastPost: "04-27-1999",
    type: "thread",
    keywords: [
      "waxwing", "waxwing basin"
    ],
    content: [
      {
        author: "Antoine",
        userTitle: "Lurker",
        joinDate: "Mar 1999",
        postCount: 28,
        location: "Gravelbourg",
        avatar: "../../public/images/user-icon.png",
        signature: "psych!",
        text: `Heu does anyone local know if there were actually murders in the waxwing basin cabin at some point? I heard stories but my folks wanna book it but um I am kinda scared lol`
      },
      {
        author: "₊.·✮Posh✮·.₊",
        userTitle: "Poster Girl",
        joinDate: "July 1998",
        postCount: 104,
        location: "Galway",
        avatar: "../../public/images/user-icon.png",
        signature: "We have to lose that sax solo!",
        text: `Not that I know of, but you might be thinking of the Unabomber cabin down in Montana that was in the news a cupla years ago. I read that they actually took the cabin itself into FBI custody, like the building itself is too dangerous to be let out in public…so maybe they got another killer cabin on their hands up there in Alberta? LOL`
      },
      {
        author: "raphae1",
        userTitle: "Lurker",
        joinDate: "Dec 1998",
        postCount: 59,
        location: "half shell",
        avatar: "../../public/images/user-icon.png",
        signature: "Thumb >< Clan",
        text: `You mean this Unibomber cabin? <br/> <img src="../../../public/images/cabin-warehouse.webp" height=300/>`
      },
      {
        author: "₊.·✮Posh✮·.₊",
        userTitle: "Poster Girl",
        joinDate: "July 1998",
        postCount: 104,
        location: "Galway",
        avatar: "../../public/images/user-icon.png",
        signature: "We have to lose that sax solo!",
        text: `Feck that’s trippy`
      },
      {
        author: "TruthWolf23",
        userTitle: "Poster Boy",
        joinDate: "Nov 1997",
        postCount: 744,
        location: '<a href="../html/spark.html">The Irreplaceable Spark</a>',
        avatar: "../../public/images/user-icon.png",
        signature: "SOVEREIGN",
        text: `Theodore “KACZYNSKI” was absolutely not taken into custody unless you call being a PAID SHILL “custody.” The “Bureau” needed a FALL guy for the ZODIAC murders so they could dryclean Good Lyndon B’s reputation. I don’t blame you for missing this one, the “media” CIRCUS” did quite a number on JOHNNY PUBLIC, and quality acting I’ll give ‘Zynski that! Learn the story they don’t want you to hear at THE IRREPLACEABLE SPARK`
      },
      {
        author: "Antoine",
        userTitle: "Lurker",
        joinDate: "Mar 1999",
        postCount: 28,
        location: "Gravelbourg",
        avatar: "../../public/images/user-icon.png",
        signature: "Psych!",
        text: `This dint really answer my question :/`
      },
      {
        author: "Potemkin_prince",
        userTitle: "Admin",
        joinDate: "Oct 1998",
        postCount: 277,
        location: "Right here, right now",
        avatar: "../../public/images/user-icon.png",
        signature: "Praise loudly, blame quietly.",
        text: `Does Waxwing Basin have an official webpage? I’d recommend looking for information there before searching on here. Best of luck in your knowledge journey!`
      }
    ]
  },
  {
    id: "transcanada-connection",
    title: "Transcanada connection",
    author: "crimson†tide",
    posts: 9,
    views: 34,
    lastPost: "11-14-1998",
    type: "thread",
    keywords: ["ogdoad"],
    content: [
      {
        author: "crimson†tide",
        userTitle: "Lurker",
        joinDate: "Mar 1998",
        postCount: 86,
        location: "Airdrie",
        avatar: "../../public/images/user-icon.png",
        signature: "Give’r",
        text: `Was writing a uni essay on CP Rail this week and I was interested to learn Ogdoad Industrial got their start on the Transcanada project. Probably uninteresting trivia for those outside Alberta but my dad literally worked there rofl (shoulda just asked him to write my essay..)`
      },
      {
        author: "Perrin",
        userTitle: "Lurker",
        joinDate: "May 1998",
        postCount: 48,
        location: "Two Rivers",
        avatar: "../../public/images/user-icon.png",
        signature: "The wind was not the beginning",
        text: `Yo do NPT get my grandma started on CP Rail. We’re from Saint Albert and she is PISSED about them cutting off local branch lines, choking local businesses etc. And she can hold a grudge, I think she still mad about them abandoning the Yellowhead Pass route in like the 1880s LOL`
      },
      {
        author: "crimson†tide",
        userTitle: "Lurker",
        joinDate: "Mar 1998",
        postCount: 86,
        location: "Airdrie",
        avatar: "../../public/images/user-icon.png",
        signature: "Give’r",
        text: `Actually I’ve got some of that in my essay and it is kinda wild they chose the Kicking Horse route tbh. So apparently they had to tunnel through like 2000 metres across two mountains in a huge spiral pattern just to get the angels on that route to work lol, I’m siding with your grany. btw I was in the Grandin mall a couple years ago when I was on a hockey trip and yea it was pretty empty…`
      },
      {
        author: "Walter68",
        userTitle: "Lurker",
        joinDate: "June 1998",
        postCount: 61,
        location: "Calgary",
        avatar: "../../public/images/user-icon.png",
        signature: "The wind was not the beginning",
        text: `The spiral tunnel was not the initial plan. Not-so-fun fact, the slope through that pass was originally so steep it required four locomotives to ascend, and derailments happened frequently. One such incident killed 4 workers including my great grandfather.`
      },
      {
        author: "Perrin",
        userTitle: "Lurker",
        joinDate: "May 1998",
        postCount: 48,
        location: "Two Rivers",
        avatar: "../../public/images/user-icon.png",
        signature: "The wind was not the beginning",
        text: `That’s HORRIBLE!!`
      },
      {
        author: "Walter68",
        userTitle: "Lurker",
        joinDate: "June 1998",
        postCount: 61,
        location: "Calgary",
        avatar: "../../public/images/user-icon.png",
        signature: "The wind was not the beginning",
        text: `I never met him. But I did used to have a recurring dream about this. After the wreck they’d tunnel into the mountain, but then it was me digging. Just scraping endlessly into stone and clay with my fingers. Then I would get frustrated and try to stop, and that’s when a figure would emerge from the rock, black fluid dripping down his face and obscuring it. I haven’t had the dream since childhood but still it gives me a chill to think about.`
      },
      {
        author: "crimson†tide",
        userTitle: "Lurker",
        joinDate: "Mar 1998",
        postCount: 86,
        location: "Airdrie",
        avatar: "../../public/images/user-icon.png",
        signature: "Give’r",
        text: `Okay so I got a 71/100 on the essay. Kinda disappointed honestly since I read a lot but I appreciated y’alls responses and thought you’d might want an update`
      },
      {
        author: "Walter68",
        userTitle: "Lurker",
        joinDate: "June 1998",
        postCount: 61,
        location: "Calgary",
        avatar: "../../public/images/user-icon.png",
        signature: "The wind was not the beginning",
        text: `I had the dream again. The same night after I typed it up, I guess I stirred up old thoughts like disturbed silt on an ocean floor, because it was the same as what I had remembered, the crash and then digging for seemingly forever, fingers aching, wishing to stop. And then the man steps out from from the tunnel and he says it was all necessary to maintain the pact. Then I woke up with clammy palms and, I swear this is true, my fingers felt tired and sore. I am a bit uneasy now about sleeping tonight.`
      },
      {
        author: "Perrin",
        userTitle: "Lurker",
        joinDate: "May 1998",
        postCount: 48,
        location: "Two Rivers",
        avatar: "../../public/images/user-icon.png",
        signature: "The wind was not the beginning",
        text: `Well then I will tell my grandma “don’t be angry with CP Rail they had to maintain the pact” and hopefully she’ll relax.`
      }
    ]
  },
  {
    id: "earwigs",
    title: "earwigs",
    author: "courage_under_fire",
    posts: 2,
    views: 11,
    lastPost: "08-04-1998",
    type: "thread",
    keywords: ["ogdoad"],
    content: [
      {
        author: "courage_under_fire",
        userTitle: "Lurker",
        joinDate: "Mar 1998",
        postCount: 86,
        location: "Fairbanks AK",
        avatar: "../../public/images/user-icon.png",
        signature: "It’s not the doing shit that gets to you. It’s the consequences.",
        text: `Hello! I will be moving to Canada soon for a dispatch position with Ogdoad Industrial. When I visited the warehouse offices for my interview I saw a lot of a certain creepy bug that I later seen is called an earwig. Wondering if these are common in Canada?`
      },
      {
        author: "Kruellagh✴︎deVile",
        userTitle: "Poster Boy",
        joinDate: "Dec 1997",
        postCount: 183,
        location: "The Warp",
        avatar: "../../public/images/user-icon.png",
        signature: "fart",
        text: `I guess ya`
      }
    ]
  },



]

const SPECIAL_THREAD = {
  id: "weird-flood-dreams",
  title: "Weird Flood Dreams",
  type: "thread",
  keywords: ["ra1nger"],
  author: "Butterfly♡Kisser",
  posts: 2,
  views: 9,
  lastPost: "11-06-1999",
  content: [
    {
      author: "Butterfly♡Kisser",
      userTitle: "Lurker",
      joinDate: "Nov 1998",
      postCount: 4,
      location: "The Internet",
      avatar: "../../public/images/user-icon.png",
      date: "11-06-1999, 06:00 PM",
      signature: "Pretty High (for a Butterfly)",
      text: `What does it mean when you keep having recurring vivid dreams about flooding? And black skies?`
    },
    {
      author: "de0rdra",
      userTitle: "Lurker",
      joinDate: "Mar 1999",
      postCount: 16,
      location: "Nice try",
      avatar: "../../public/images/user-icon.png",
      date: "11-06-1999, 06:44 PM",
      signature: "...",
      text: `Probably means drink less water before bed bro`
    },
    {
      author: "❀Rosicrucian❊Druid⏾࣪",
      userTitle: "Poster Boy",
      joinDate: "Dec 1997",
      postCount: 513,
      location: '<a href="../html/nightofpan.html">Night of Pan</a>',
      avatar: "../../public/images/user-icon.png",
      date: "11-16-1999, 01:03 AM",
      signature: "Citizen of Starship Earth",
      text: `Have you had any major life transitions? Floods are associated with Babalon the Scarlet Mother of Abominations and often symbolize new beginnings! And black skies can symbolize ecstatic cosmic union, so time to open those flood gates because maybe you’re about to be lucky in love ;)`
    },
    {
        author: "TruthWolf23",
        userTitle: "Poster Boy",
        joinDate: "Nov 1997",
        postCount: 744,
        location: '<a href="../html/spark.html">The Irreplaceable Spark</a>',
        avatar: "../../public/images/user-icon.png",
        date: "05-27-1999, 03:00 PM",
        signature: "SOVEREIGN",
        text: `Don’t listen to this loser, here’s what’s ACTUALLY happening. In the 1970s the CIA developed a POWERFUL NEW DRUG that was secretly used on their OWN astronauts by a ROGUE ASSET. In response they sold off the chemical formula to an unnamed megaconglomerate in exchange for help covering up the incident, which we only know because the architectural firm NUHORIZONS recently PURCHASED several doses worth, hidden amongst standard construction materials, according to LEAKED RECEIPTS. Symptoms include physiological changes, supposedly extended LIFESPAN, and STRANGE DREAMS which could include UNEXPLAINED FLOODING. Read more of the TRUTH at THE IRREPLACEABLE SPARK`
    }
  ]
}
