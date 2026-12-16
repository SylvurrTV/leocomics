//comic_settings.js was created by geno7, with much needed assistance from Dannarchy

//this is the main file you'll be messing with to manage and update your comic. most (not all) of the main toggle-able settings are here.

//comic_archive has more settings pertaining to the archive page, and comic_show has settings pertaining to the main place that pages of your comic are displayed.

let pg = Number(findGetParameter("pg")); //make "pg" mean the current page number (this line doesnt work unless I put it here, if you're inexperienced with js dont worry about it)

////////////////////////
//VARIABLES FOR TWEAKING
////////////////////////

//REALLY IMPORTANT ONES
const maxpg = 93; //the current number of pages your comic has in total. this DOESNT necessarily mean number of IMAGE FILES as it doesn't count pages split into multiple files.
//YOU MUST UPDATE THIS NUMBER EVERY TIME YOU ADD A NEW PAGE or else it wont display the most recent page

// COMIC PAGE SETTINGS
const folder = "img/comics"; //directory of the folder where you keep all the comics
const image = "pg"; //what you'll name all your comic pages
const imgPart = "_" //special character(s) you put after the page number to subdivide pages into multiple image files (ie pg2_1, pg2_2, etc)
const ext = "png"; //file extension of your comic pages

//THUMBNAIL SETTINGS
const thumbFolder = "img/thumbs" //directory of the folder where you keep all the thumbnail images for the comics, in case you want the archive page to use thumbnails.
const thumbExt = "png" //file extension of thumbnails
const thumbDefault = "default" //name of the default thumbnail that displays when no thumbnail is set, located in the directory you set thumbFolder to.

//NAVIGATION SETTINGS
const navText = ["First","Previous","Next","Last"]; //alt text for your nav images, or just the text that shows up if you're not using images
const navFolder = "img/comicnav"; //directory where nav images are stored
const navExt = "png" //file extension of nav images
const navScrollTo = ""; //id of the div you want the page to automatically scroll to when you click to the next comic. will turn off if you delete text between quotation marks

if (pg == 0) {pg = maxpg;} //display MOST RECENT COMIC when the webpage is loaded. if you want to instead have the FIRST COMIC displayed first, change maxpg to 1.

//pgData holds all the parameters for each of your pages. copypaste this and fill out accordingly:
/* 
    {
        pgNum: ,
        title: "",
        date: writeDate([YEAR],[MONTH],[DAY]),
        altText: "",
        imageFiles: "",
        authorNotes: ``
    },
*/
//Note: the formatting is important! The whole thing won't show up if you forget to include the commas or curly braces in the right place.

const pgData = [
    {
        pgNum: 1, //what page number it is
        title: "Jim Gets Fired", //the title of the page (leaving this blank will default it to "Page X")
        date: writeDate(2019, 11, 15), //the date on which the page was posted (mainly for the archive). The date is written using a function called "writeDate", basically just put writeDate and then some parenthesis and, comma separated, the year followed by the month and the day. Don't forget another comma at the end outside the parenthesis!
        altText: "Jim Gets Fired!", //the alt text (mouse over text) for this particular comic. put nothing inbetween the quotes for no alt text
        imageFiles: 1, //how many image files this page is split into
        authorNotes: `
        <p>Must’ve been a bad employee to have that happen…</p>
            `,
    },
    {
        pgNum: 2, //what page number it is
        title: "Who Took My Juice?", //the title of the page (leaving this blank will default it to "Page X")
        date: writeDate(2019, 11, 16), //the date on which the page was posted (mainly for the archive). The date is written using a function called "writeDate", basically just put writeDate and then some parenthesis and, comma separated, the year followed by the month and the day. Don't forget another comma at the end outside the parenthesis!
        altText: "Who Took My Juice?", //the alt text (mouse over text) for this particular comic. put nothing inbetween the quotes for no alt text
        imageFiles: 1, //how many image files this page is split into
        authorNotes: `
        <p>Got what he deserved, honestly >:c</p>
            `,
    },
    {
        pgNum: 3,
        title: "Arizonian Weather",
        date: writeDate(2019, 12, 1),
        altText: "Arizonian Weather",
        imageFiles: 1,
        authorNotes: `
        <p>The sun just hits different over there, man.</p>
            `,
    },
    {
        pgNum: 4,
        title: "The Sun",
        date: writeDate(2021, 1, 9),
        altText: "The Sun",
        imageFiles: 1,
        authorNotes: `
        <p>Remember, kids: Don’t stare directly at the sun!</p>
            `,
    },
    {
        pgNum: 5,
        title: "FIRE!!!",
        date: writeDate(2021, 1, 10),
        altText: "FIRE!!!",
        imageFiles: 1,
        authorNotes: `
        <p>haha subservion of expectaiton</p>
            `,
    },
    {
        pgNum: 6,
        title: "Kilimanjaro",
        date: writeDate(2021, 2, 10),
        altText: "Kilimanjaro",
        imageFiles: 1,
        authorNotes: `
        <p>Bet you didn’t know that… I didn’t know that when I made this comic T_T</p>
            `,
    },
    {
        pgNum: 7,
        title: `The Brain Guys: Social Interaction`,
        date: writeDate(2021, 3, 26),
        altText: "The Brain Guys: Social Interaction",
        imageFiles: 1,
        authorNotes: `
        <p>Introvert moment</p>
        `,
    },
{
    pgNum: 8,
    title: `The Brain Guys: Sleeping`,
    date: writeDate(2021, 3, 28),
    altText: "The Brain Guys: Sleeping",
    imageFiles: 1,
    authorNotes: `
    <p>Absolutely disgraceful acts by the... insomnia... creature? idk what he is...</p>
    `,
},
{
    pgNum: 9,
    title: `The Brain Guys: Rage Gamer`,
    date: writeDate(2021, 3, 29),
    altText: "The Brain Guys: Rage Gamer",
    imageFiles: 1,
    authorNotes: `
    <p>no talk me i angy</p>
    `,
},
{
    pgNum: 10,
    title: `The P is Silent`,
    date: writeDate(2021, 4, 14),
    altText: "The P is Silent",
    imageFiles: 1,
    authorNotes: `
    <p>Gotta be careful! The pterodactyls could be in the shitter…</p>
    `,
},
{
    pgNum: 11,
    title: `The Door Part 1`,
    date: writeDate(2021, 4, 14),
    altText: "The Door Part 1",
    imageFiles: 1,
    authorNotes: `
    <p>W-where am I!? …hopefully I can find my way out…</p>
    `,
},
{
    pgNum: 12,
    title: `The Door Part 2`,
    date: writeDate(2021, 6, 10),
    altText: "The Door Part 2",
    imageFiles: 1,
    authorNotes: `
    <p>Now I’m at t-this CASTLE!?!!? also why tf is the door alive bro T_T</p>
    `,
},
{
    pgNum: 13,
    title: `The Door Part 3`,
    date: writeDate(2021, 6, 10),
    altText: "The Door Part 3",
    imageFiles: 1,
    authorNotes: `
    <p>YES I’VE MADE IT OUT… wait a second…</p>
    `,
},
{
    pgNum: 14,
    title: `The Brain Guys: Code Red`,
    date: writeDate(2021, 8, 9),
    altText: "The Brain Guys: Code Red",
    imageFiles: 1,
    authorNotes: `
    <p>Based on real events! And a comic I made in 2018… I don’t have it anymore, unfortunately :c</p>
    `,
},
{
    pgNum: 15,
    title: `The Brain Guys: Insomnia`,
    date: writeDate(2022, 5, 12),
    altText: "The Brain Guys: Insomnia",
    imageFiles: 1,
    authorNotes: `
    <p>Insomnia suck ass, don’t it?</p>
    `,
},
{
    pgNum: 16,
    title: `Arizonian Weather (Remake)`,
    date: writeDate(2022, 9, 13),
    altText: "Arizonian Weather (Remake)",
    imageFiles: 1,
    authorNotes: `
    <p>The sun still hits different over there, girl…</p>
    `,
},
{
    pgNum: 17,
    title: `The Brain Guys: Social Interaction #2`,
    date: writeDate(2023, 2, 10),
    altText: "The Brain Guys: Social Interaction #2",
    imageFiles: 1,
    authorNotes: `
    <p>(Sighs) …I hate that I made this. This is why I’m more aromantic these days…</p>
    `,
},
{
    pgNum: 18,
    title: `Cannonball!`,
    date: writeDate(2023, 4, 2),
    altText: "Cannonball!",
    imageFiles: 1,
    authorNotes: `
    <p>Out he comes… boom!</p>
    `,
},
{
    pgNum: 19,
    title: `Warrior`,
    date: writeDate(2023, 4, 21),
    altText: "Warrior",
    imageFiles: 1,
    authorNotes: `
    <p>Imagine if this is how wars were prevented</P
    `,
},
{
    pgNum: 20,
    title: `Mugged`,
    date: writeDate(2023, 4, 28),
    altText: "Mugged",
    imageFiles: 1,
    authorNotes: `
    <p>Careful what you say in front of certain people!</p>
    `,
},
{
    pgNum: 21,
    title: `The Day Dinosaurs went Extinct`,
    date: writeDate(2023, 5, 1),
    altText: "The Day Dinosaurs went Extinct",
    imageFiles: 1,
    authorNotes: `
    <p>RIP</p>
    `,
},
{
    pgNum: 22,
    title: `How Cavemen dealt with Animals`,
    date: writeDate(2023, 5, 4),
    altText: "How Cavemen dealt with Animals",
    imageFiles: 1,
    authorNotes: `
    <p>This video was sponsored by RockVPN</p>
    `,
},
{
    pgNum: 23,
    title: `Gullible`,
    date: writeDate(2023, 5, 6),
    altText: "Gullible",
    imageFiles: 1,
    authorNotes: `
    <p>there’s a card on the ceiling though!</p>
    `,
},
{
    pgNum: 24,
    title: `Toothache`,
    date: writeDate(2023, 5, 7),
    altText: "Toothache",
    imageFiles: 1,
    authorNotes: `
    <p>Guess you could say that tooth has some wisdom? I’m sorry</p>
    `,
},
{
    pgNum: 25,
    title: `How To Keep The Doctor Away`,
    date: writeDate(2023, 5, 27),
    altText: "How To Keep The Doctor Away",
    imageFiles: 1,
    authorNotes: `
    <p>Jazz apples are the best kind of apples. You should have some…</p>
    `,
},
{
    pgNum: 26,
    title: `A Comic who is Aware of being a Comic`,
    date: writeDate(2023, 6, 23),
    altText: "A Comic who is Aware of being a Comic",
    imageFiles: 1,
    authorNotes: `
    <p>Can’t have them getting out of the borders! >:3</p>
    `,
},
{
    pgNum: 27,
    title: `The Goths`,
    date: writeDate(2023, 7, 5),
    altText: "The Goths",
    imageFiles: 1,
    authorNotes: `
    <p>mhm, truly wild day today</p>
    `,
},
{
    pgNum: 28,
    title: `How the Himalayas Formed`,
    date: writeDate(2023, 7, 31),
    altText: "How the Himalayas Formed",
    imageFiles: 1,
    authorNotes: `
    <p>Tectonic plate moment</p>
    `,
},
{
    pgNum: 29,
    title: `The Circle of Freebooting`,
    date: writeDate(2023, 9, 8),
    altText: "The Circle of Freebooting",
    imageFiles: 1,
    authorNotes: `
    <p>Based on some loser asking to buy my art as an NFT… this has happened a lot since I made this comic…</p>
    `,
},
{
    pgNum: 30,
    title: `Time Traveller`,
    date: writeDate(2023, 9, 12),
    altText: "Time Traveller",
    imageFiles: 1,
    authorNotes: `
    <p>waow art style blend o.o</p>
    `,
},
{
    pgNum: 31,
    title: `Here We Go Again! - How Leila Wonder Fixes A Phone`,
    date: writeDate(2023, 12, 20),
    altText: "Here We Go Again! - How Leila Wonder Fixes A Phone",
    imageFiles: 1,
    authorNotes: `
    <p>When in doubt, Leila can fix it :D</p>
    `,
},
{
    pgNum: 32,
    title: `I Am The Walrus Slander`,
    date: writeDate(2023, 12, 22),
    altText: "I Am The Walrus Slander",
    imageFiles: 1,
    authorNotes: `
    <p>I no longer agree with this comic. Just imagine this but Penny Lane</p>
    `,
},
{
    pgNum: 33,
    title: `The Nowhere Lads - Hazel's Drinking Habits`,
    date: writeDate(2024, 1, 17),
    altText: "The Nowhere Lads - Hazel's Drinking Habits",
    imageFiles: 1,
    authorNotes: `
    <p>Girl likes her drinks, don’t she?</p>
    `,
},
{
    pgNum: 34,
    title: `Here We Go Again! - Brenda and Carla's Conversations`,
    date: writeDate(2024, 1, 24),
    altText: "Here We Go Again! - Brenda and Carla's Conversations",
    imageFiles: 1,
    authorNotes: `
    <p>This applies to any lesbian couple, really.</p>
    `,
},
{
    pgNum: 35,
    title: `Rigel asking out Sunne`,
    date: writeDate(2024, 2, 24),
    altText: "Rigel asking out Sunne",
    imageFiles: 1,
    authorNotes: `
    <p>Rigel ain’t got no rizz… I’m in crippling debt.</p>
    `,
},
{
    pgNum: 36,
    title: `Here We Go Again! - Leila Wonder Loves Pride Month (and I do too!)`,
    date: writeDate(2024, 6, 24),
    altText: "Here We Go Again! - Leila Wonder Loves Pride Month (and I do too!)",
    imageFiles: 1,
    authorNotes: `
    <p>if ur LGBTQ and its pride month, Leila will support you :3</p>
    `,
},
{
    pgNum: 37,
    title: `Moths At A Diner`,
    date: writeDate(2024, 10, 21),
    altText: "Moths At A Diner",
    imageFiles: 1,
    authorNotes: `
    <p>Poor Jerry… he just wanted synthetic fabric for once!</p>
    `,
},
{
    pgNum: 38,
    title: `2014 vs 2024`,
    date: writeDate(2024, 11, 21),
    altText: "2014 vs 2024",
    imageFiles: 1,
    authorNotes: `
    <p>depression moment :)</p>
    `,
},
{
    pgNum: 39,
    title: `Jessica Nakamura - Jess's Intro`,
    date: writeDate(2024, 12, 18),
    altText: "Jessica Nakamura's Introduction",
    imageFiles: 1,
    authorNotes: `
    <p>Introducing Jessica Nakamura, a 22-year-old girl born as a cat but became a human one day magically!</p>
    `,
},
{
    pgNum: 40,
    title: `If Humans Were Clownfish`,
    date: writeDate(2025, 1, 16),
    altText: "If Humans Were Clownfish",
    imageFiles: 1,
    authorNotes: `
    <p>imagine if trans peepl had this power :O</p>
    `,
},
{
    pgNum: 41,
    title: `Jessica Nakamura - Difference Between Manga And Comics`,
    date: writeDate(2025, 2, 2),
    altText: "Difference Between Manga And Comics",
    imageFiles: 1,
    authorNotes: `
    <p>Introducing James Campbell, a 23-year-old guy who got Jess back when she was a kitten, and now is her roommate.</p>
    `,
},
{
    pgNum: 42,
    title: `Jessica Nakamura - Jess Introduces Lily!`,
    date: writeDate(2025, 3, 28),
    altText: "Jess Introduces Lily!",
    imageFiles: 1,
    authorNotes: `
    <p>Introducing Lily Flora, a 22-year-old woman who hung out with Jess all day when she was a cat, and is dating James</p>
    `,
},
{
    pgNum: 43,
    title: `Jessica Nakamura - The Ceiling Cat #1`,
    date: writeDate(2025, 5, 9),
    altText: "The Ceiling Cat #1",
    imageFiles: 1,
    authorNotes: `
    <p>What would you do if Jess was on your ceiling?</p>
    `,
},
{
    pgNum: 44,
    title: `Jessica Nakamura - The Ceiling Cat #2`,
    date: writeDate(2025, 5, 31),
    altText: "The Ceiling Cat #2",
    imageFiles: 1,
    authorNotes: `
    <p>She just wanna stay on the ceeeiling</p>
    `,
},
{
    pgNum: 45,
    title: `Me when someone discovers Bo Diddley (I like bo diddley :3)`,
    date: writeDate(2025, 6, 21),
    altText: "Me when someone discovers Bo Diddley (I like bo diddley :3)",
    imageFiles: 1,
    authorNotes: `
    <p>I like Bo Diddley :3</p>
    `,
},
{
    pgNum: 46,
    title: `History Essentially - The First Selfie (1830 CE)`,
    date: writeDate(2025, 9, 5),
    altText: "History Essentially - The First Selfie (1830 CE)",
    imageFiles: 1,
    authorNotes: `
    <p>You COULD take photos back then... it just took a while... you had to be reaaally still...</p>
    `,
},
{
    pgNum: 47,
    title: `Jessica Nakamura - The Kiki Box`,
    date: writeDate(2025, 10, 19),
    altText: "Jessica Nakamura - The Kiki Box",
    imageFiles: 1,
    authorNotes: `
    <p>If you can't find Kiki, check the Kiki Box (she's likely in there :3)</p>
    `,
},
{
    pgNum: 48,
    title: `History Essentially - Ötzi The Iceman (5000 BCE)`,
    date: writeDate(2025, 10, 25),
    altText: "History Essentially - Ötzi The Iceman (5000 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>Now I have a headache... and it's not just from the cold...</p>
    `,
},
{
    pgNum: 49,
    title: `Me After Halloween`,
    date: writeDate(2025, 11, 1),
    altText: "Me After Halloween",
    imageFiles: 1,
    authorNotes: `
    <p>NOVEMBER COMIC MONTH HAS BEGUNN >W< I can't wait to see the end result of all this ^_^</p>
    `,
},
{
    pgNum: 50,
    title: `Something That Happened To Me Yesterday`,
    date: writeDate(2025, 11, 3),
    altText: "Something That Happened To Me Yesterday",
    imageFiles: 1,
    authorNotes: `
    <p>Can’t say I enjoyed being asked this by a random stranger in me local kebab shop…</p>
    `,
},
{
    pgNum: 51,
    title: `Here We Go Again! - Grace's Treehouse`,
    date: writeDate(2025, 11, 4),
    altText: "Here We Go Again! - Grace's Treehouse",
    imageFiles: 1,
    authorNotes: `
    <p>Can’t argue with a girl literally producing chlorophyll in her hair lol.</p>
    `,
},
{
    pgNum: 52,
    title: `History Essentially - Woodstock (1969)`,
    date: writeDate(2025, 11, 7),
    altText: "History Essentially - Woodstock (1969)",
    imageFiles: 1,
    authorNotes: `
    <p>I guess the fact people were taking shit tons of LSD meant that they wouldn't've cared as much about the cow crap lol.</p>
    `,
},
{
    pgNum: 53,
    title: `History Essentially - Adam & Eve (7000 BCE)`,
    date: writeDate(2025, 11, 10),
    altText: "History Essentially - Adam & Eve (7000 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>Tbf, apples are so good, how could Eve not resist munching on it? :3</p>
    `,
},
{
    pgNum: 54,
    title: `Jim Gets Fired (again)`,
    date: writeDate(2025, 11, 15),
    altText: "Jim Gets Fired (again)",
    imageFiles: 1,
    authorNotes: `
    <p>Must still have been a bad employee to have that happen AGAIN…</p>
    `,
},
{
    pgNum: 55,
    title: `History Essentially - Tiresias (500 BCE)`,
    date: writeDate(2025, 11, 17),
    altText: "History Essentially - Tiresias (500 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>tiresias gets funny ikea shark hilarity ensues</p>
    `,
},
{
    pgNum: 56,
    title: `Green Pen`,
    date: writeDate(2025, 11, 19),
    altText: "Green Pen",
    imageFiles: 1,
    authorNotes: `
    <p>sry for no comic yesterday, I made this in college like a minute ago, I’ll make a proper one later</p>
    `,
},
{
    pgNum: 57,
    title: `Catgirl Satan`,
    date: writeDate(2025, 11, 20),
    altText: "Catgirl Satan",
    imageFiles: 1,
    authorNotes: `
    <p>Satan sitting there, she’s smiling, booping my nose more and more. Oh, no, no, please, God, help me!</p>
    `,
},
{
    pgNum: 58,
    title: `Here We Go Again! - Leila's Blood Test (TW: Syringes, Blood)`,
    date: writeDate(2025, 11, 22),
    altText: "Here We Go Again! - Leila's Blood Test (TW: Syringes, Blood)",
    imageFiles: 1,
    authorNotes: `
    <p>Of course, in actuality, pink blood is most likely from infections or periods (or both), but in this universe, unnatural colours for things is kinda the norm, and blood is no exception >:3</p>
    `,
},
{
    pgNum: 59,
    title: `History Essentially - Emu War (1932)`,
    date: writeDate(2025, 11, 23),
    altText: "History Essentially - Emu War (1932)",
    imageFiles: 1,
    authorNotes: `
    <p>Imagine the PTSD the veterans of this war must’ve gotten… even though it wasn’t even a war</p>
    `,
},
{
    pgNum: 60,
    title: `Jessica Nakamura and Pals - Jess's Enemy`,
    date: writeDate(2025, 11, 24),
    altText: "Jessica Nakamura and Pals - Jess's Enemy",
    imageFiles: 1,
    authorNotes: `
    <p>Introducing Cyrus Rains, a 23-year-old bounty hunter who has been in the biz since they were 17, capturing the likes of the Zodiac Killer, the Loch Ness Monster, the guy who asked, etc</p>
    `,
},
{
    pgNum: 61,
    title: `History Essentially - Marco Polo (1275 CE)`,
    date: writeDate(2025, 11, 28),
    altText: "History Essentially - Marco Polo (1275 CE)",
    imageFiles: 1,
    authorNotes: `
    <p>Based on an actual thing from Chinese mythology T_T I specifically looked up the weirdest creatures from it lol</p>
    `,
},
{
    pgNum: 62,
    title: `Jessica Nakamura & Pals - Mika Merlin`,
    date: writeDate(2025, 11, 29),
    altText: "Jessica Nakamura & Pals - Mika Merlin",
    imageFiles: 1,
    authorNotes: `
    <p>Introducing Mika Merlin, Dani-chan’s little gremlin troublemaker. But despite that… you can’t hate the little booger!! :3 He's too cuteee >w<</p>
    `,
},
{
    pgNum: 63,
    title: `Final Comic of November`,
    date: writeDate(2025, 11, 30),
    altText: "Final Comic of November",
    imageFiles: 1,
    authorNotes: `
    <p>Despite being super busy with college this month, it’s been quite fun to make all these comics ^_^ I’ll probably do this again next year, but we’ll see.</p>
    `,
},
{
    pgNum: 64,
    title: `Here We Go Again! - Christmas Party`,
    date: writeDate(2025, 12, 16),
    altText: "Here We Go Again! - Christmas Party",
    imageFiles: 1,
    authorNotes: `
    <p>A very drunk couple, a girl hallucinating elves, and a ferret interacting with a possibly demonic shadow entity... you know... typical Christmas party stuff!</p>
    `,
},
{
    pgNum: 65,
    title: `History Essentially - St. Nicholas (300 CE)`,
    date: writeDate(2025, 12, 23),
    altText: "History Essentially - St. Nicholas (300 CE)",
    imageFiles: 1,
    authorNotes: `
    <p>This is based on an actual dream St. Nick (allegedly) had where he was a detective, investigating the murder of three boys, and it turns out they were in a vat of pickled foods and (possibly) picked themselves... what a fun, wholesome Christmas fact :3<p>
    `,
},
{
    pgNum: 66,
    title: `History Essentially - Ea-Nāsir (1811 BCE)`,
    date: writeDate(2026, 1, 5),
    altText: "History Essentially - Ea-Nāsir (1811 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>It's been 4 thousand years, and Nanni's still not recieved his refund. So sad ;w;<p>
    `,
 },
{
    pgNum: 67,
    title: `Gangly (thats an in-joke, ya know)`,
    date: writeDate(2026, 1, 23),
    altText: "Gangly (thats an in-joke, ya know)",
    imageFiles: 1,
    authorNotes: `
    <p>Shrimp, if ur seeing this… hai frend!! ^_^<p>
    `,
},   
{
    pgNum: 68,
    title: `History Essentially - Bastet (3000 BCE)`,
    date: writeDate(2026, 2, 7),
    altText: "History Essentially - Bastet (3000 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>idk what to make the description… nya o.o<p>
    `,
 },   
 {
    pgNum: 69,
    title: `Jessica Nakamura & Pals - The Wild Catgirl`,
    date: writeDate(2026, 3, 30),
    altText: "Jessica Nakamura & Pals - The Wild Catgirl",
    imageFiles: 1,
    authorNotes: `
    <p>Idk if Kiki or a literal catgirl with a knife are more dangerous. Can't decide.<p>
    `,
 },   
 {
    pgNum: 70,
    title: `History Essentially - Easter (33 CE)`,
    date: writeDate(2026, 4, 5),
    altText: "History Essentially - Easter (33 CE)",
    imageFiles: 1,
    authorNotes: `
    <p>I sincerely have no idea how a man resurrecting and flying to Heaven has any correlation with chocolate eggs. Maybe Jesus was served some when he arrived idk. Also, I feel I overdid it with the airbrush on this one lol. It still looks fine, tho, sooooo.<p>
    `,
 },   
 {
    pgNum: 71,
    title: `History Essentially - Dinosaurs (100,000,000 BCE)`,
    date: writeDate(2026, 4, 5),
    altText: "History Essentially - Dinosaurs (100,000,000 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>I think I'm stretching the definition of history... but who cares >:3 dinosaurs are cool af<p>
    `,
 },   
 {
    pgNum: 72,
    title: `Here We Go Again! - Maya's Brownies`,
    date: writeDate(2026, 5, 2),
    altText: "Here We Go Again! - Maya's Brownies",
    imageFiles: 1,
    authorNotes: `
    <p>Brenda was well and truly horrified, since she prides herself in being a clean girl. Don’t worry, she was quick to forgive Maya since it wasn’t her fault… though she has started labelling her brownies, just in case!<p>
    `,
 },   
 {
    pgNum: 73,
    title: `Dark Mode`,
    date: writeDate(2026, 5, 4),
    altText: "Dark Mode",
    imageFiles: 1,
    authorNotes: `
    <p>Thought it would be nice to switch it up with today's comic in case the blaring white background is a little too much.<p>
    `,
 },   
 {
    pgNum: 74,
    title: `History Essentially - Mansa Musa (1325 CE)`,
    date: writeDate(2026, 5, 11),
    altText: "History Essentially - Mansa Musa (1325 CE)",
    imageFiles: 1,
    authorNotes: `
    <p>nuts how mansa musa was technically the first hypebeast in history, probably the richest hypebeast. like, to the point where the economy fuckin crashed lol<p>
    `, 
 },   
 {
    pgNum: 75,
    title: `Jessica Nakamura & Pals - Personal Censor Bar`,
    date: writeDate(2026, 5, 23),
    altText: "Jessica Nakamura & Pals - Personal Censor Bar",
    imageFiles: 1,
    authorNotes: `
    <p>Jess is just such a gremlin sometimes. She swears herself (you’ve just never seen it), yet she gets this censor bar just to be… well, a gremlin.<p>
    `, 
 },   
 {
    pgNum: 76,
    title: `The Invention of Estradiol`,
    date: writeDate(2026, 5, 31),
    altText: "The Invention of Estradiol",
    imageFiles: 1,
    authorNotes: `
    <p>I've not taken any myself, but I reckon estro doesn't work this quick. Maybe back in the day, it used to ¯\_(ツ)_/¯ Also, I know it isn't technically pride month yet... but it's never too early for pride month art hehe :3<p>
    `, 
 },   
 {
    pgNum: 77,
    title: `Not super in the pride mood this month :(`,
    date: writeDate(2026, 6, 10),
    altText: "Not super in the pride mood this month :(",
    imageFiles: 1,
    authorNotes: `
    <p>I was thinking about this at like 3am last night, and I was a tad nervous to post this one, but I just want to get it off my chest.<p>
    `, 
 },   
 {
    pgNum: 78,
    title: `Jessica Nakamura & Pals - Pride Month`,
    date: writeDate(2026, 6, 13),
    altText: "Jessica Nakamura & Pals - Pride Month",
    imageFiles: 1,
    authorNotes: `
    <p>lest we forget, Jess is a huge lesbian :33 and as well, dani is a trans girly, and lee is a femboy. interestingly, kiki is the only non-LGBTQ person amongst this friend group at the cafe. but hey, kiki's an ally for sure, even if her ways of expressing that are... unique owo<p>
    `, 
 },   
 {
    pgNum: 79,
    title: `Here We Go Again! - Juniper's Childhood`,
    date: writeDate(2026, 6, 28),
    altText: "Here We Go Again! - Juniper's Childhood",
    imageFiles: 1,
    authorNotes: `
    <p>You know, I reckon it's because of the Romans that PMQs exist in the UK. I mean, politicians in those days were viewed like celebrities since many debates were out in the open.<p>
    `, 
 },   
 {
    pgNum: 80,
    title: `History Essentially - Chandragupta (303 BCE)`,
    date: writeDate(2026, 7, 15),
    altText: "History Essentially - Chandragupta (303 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>If you've ever wronged someone, make up for it by giving them a shit load of elephants. They'll forget all about it, I'm sure ^_^<p>
    `, 
 },   
 {
    pgNum: 81,
    title: `Wedding Dress`,
    date: writeDate(2026, 8, 7),
    altText: "Wedding Dress",
    imageFiles: 1,
    authorNotes: `
    <p>There is nothing quite like the joy of wearing a super poofy wedding dress... I think lol idk ^^<p>
    `, 
 },   
 {
    pgNum: 82,
    title: `Evolution of Video Games`,
    date: writeDate(2026, 9, 19),
    altText: "Evolution of Video Games",
    imageFiles: 1,
    authorNotes: `
    <p>[Insert relatable quip about video games here]<p>
    `, 
 },   
 {
    pgNum: 83,
    title: `History Essentially - Halloween (600 CE)`,
    date: writeDate(2026, 10, 28),
    altText: "History Essentially - Halloween (600 CE)",
    imageFiles: 1,
    authorNotes: `
    <p>ngl... I think this time I've stretched the definition of history here... eh, I mean, I guess they're using a sun-dial, soooooo idk<p>
    `, 
 },   
 {
    pgNum: 84,
    title: `Liashortnose comic but she forgot to add the punchline`,
    date: writeDate(2026, 11, 3),
    altText: "Liashortnose comic but she forgot to add the punchline",
    imageFiles: 1,
    authorNotes: `
    <p>It’s that time of year again where I make a shit load of comics throughout November for reasons I can’t figure out ;w;<p>
    `, 
 },   
 {
    pgNum: 85,
    title: `History Essentially - Gunpowder Plot (1605)`,
    date: writeDate(2026, 11, 5),
    altText: "History Essentially - Gunpowder Plot (1605)",
    imageFiles: 1,
    authorNotes: `
    <p>There’s an irony in setting off fireworks to celebrate a man failing to explode parliament<p>
    `, 
 },   
 {
    pgNum: 86,
    title: `Evolution`,
    date: writeDate(2026, 11, 8),
    altText: "Evolution",
    imageFiles: 1,
    authorNotes: `
    <p>This is based off a genuine thing my dad and brothers once said. They were saying evolution wasn’t real because the monkeys in our local zoo would’ve evolved by now 😭 I don’t think they think this now, but still lmfaoo<p>
    `, 
 },   
 {
    pgNum: 87,
    title: `History Essentially - First Punic War (250 BCE)`,
    date: writeDate(2026, 11, 13),
    altText: "History Essentially - First Punic War (250 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>At least Consul Regulus didn't back out of the deal, even if that meant he got tortured to death. What a guy<p>
    `, 
 },   
 {
    pgNum: 88,
    title: `History Essentially - Second Punic War (218 BCE)`,
    date: writeDate(2026, 11, 14),
    altText: "History Essentially - Second Punic War (218 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>No wonder Hannibal put himself at third in his top 3 generals, like, he really committed to the bit of this war, didn’t he? Crikey.<p>
    `, 
 },   
 {
    pgNum: 89,
    title: `History Essentially - Third Punic War (146 BCE)`,
    date: writeDate(2026, 11, 17),
    altText: "History Essentially - Third Punic War (146 BCE)",
    imageFiles: 1,
    authorNotes: `
    <p>Don’t question why hasdrubal is a woman in this comic :)<p>
    `, 
 },   
 {
    pgNum: 90,
    title: `History Essentially - Laika (1957)`,
    date: writeDate(2026, 11, 21),
    altText: "History Essentially - Laika (1957)",
    imageFiles: 1,
    authorNotes: `
    <p>With this series being all about lampooning historical events and heightening the silly aspects of them, I think it’s important to remind ourselves of how genuinely tragic history can be, and since I’m not comfortable making one of these on either World War, Laika is the best example. Her story seemed so hopeful, with her being the first dog in space, until she tragically passed just 5 hours up there. Rest in peace, Laika, you were a stellar dog <3<p>
    `, 
 },   
 {
    pgNum: 91,
    title: `DeviantArt Scammers`,
    date: writeDate(2026, 11, 21),
    altText: "DeviantArt Scammers",
    imageFiles: 1,
    authorNotes: `
    <p>This has been affecting DeviantArt for years, and I really wish there was some way they could crack down on it more. Ah well... *sigh*<p>
    `, 
 },   
 {
    pgNum: 92,
    title: `Art Style Devolution`,
    date: writeDate(2026, 12, 1),
    altText: "Art Style Devolution",
    imageFiles: 1,
    authorNotes: `
    <p>Hate when this happens smh<p>
    `, 
 },   
 {
    pgNum: 93,
    title: `The Weezer Curse`,
    date: writeDate(2026, 12, 16),
    altText: "The Weezer Curse",
    imageFiles: 1,
    authorNotes: `
    <p>Also, to the friend who got me into Weezer, why did you pick Raditude as the first choice of Weezer album I listen to lmfao T^T<p>
    `, 
 }
];

//below is a function you dont rly need to mess with but if you're more experienced with js you can

function findGetParameter(parameterName) { //function used to write a parameter to append to the url, to give each comic page its own unique url
    let result = null,
    tmp = []; 
    let items = location.search.substr(1).split("&");
    for (let index = 0; index < items.length; index++) {
        tmp = items[index].split("=");
        if (tmp[0] === parameterName) result = decodeURIComponent(tmp[1]);
    }
    return result;
}

function writeDate(year,month,day) { //write date of comic page
    const date = new Date(year,month-1,day)
    .toDateString() //format date as Day Month Date Year
    .toString() //convert it to a string
    .slice(4) //remove the Day
    return date
}
