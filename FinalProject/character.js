// Guilty Gear -Strive- character reference.
//
// type and easeOfUse are based on the official character profiles:
// https://www.guiltygear.com/ggst/en/character/
//
// pros and cons are concise paraphrases of Dustloop's character-page
// "Pick if you like" and "Avoid if you dislike" sections.

const characters = [
  {
    name: "Robo-Ky",
    image: "Assets/CharacterPortraits/Robo-Ky.png",
    type: "Unique",
    easeOfUse: "★★☆☆☆",
    pros: [
      "Customizable moves and resources that reward experimentation.",
      "Strong screen control when his charge and ammunition are managed well.",
      "Unusual setups and matchup knowledge that opponents may not be ready for.",
      "A large amount of room for optimization and personal expression."
    ],
    cons: [
      "Resource management is central to nearly every game plan.",
      "His best options can require preparation instead of immediate access.",
      "Unconventional tools can be difficult to apply consistently.",
      "Mistakes in setup or resource use can leave him unusually vulnerable."
    ]
  },
  {
    name: "Jam Kuradoberi",
    image: "Assets/CharacterPortraits/Jam Kuradoberi.webp",
    type: "Rushdown",
    easeOfUse: "★★★★☆",
    pros: [
      "Fast, direct offense with strong close-range pressure.",
      "Excellent reward from successful counterhits and trained cards.",
      "Good mobility and flexible ways to approach opponents.",
      "A straightforward game plan with meaningful room to optimize."
    ],
    cons: [
      "Card and charge management can make her offense inconsistent.",
      "Limited defensive options can make losing momentum costly.",
      "She must work harder when opponents keep her outside close range.",
      "Her best damage and pressure often require matchup-specific routing."
    ]
  },
  {
    name: "Lucy",
    image: "Assets/CharacterPortraits/Lucy.webp",
    type: "Balance",
    easeOfUse: "★★★☆☆",
    pros: [
      "A versatile toolkit combining strong normals, mobility, and gadgets.",
      "Good ability to convert openings into sustained offense.",
      "Flexible neutral plans that can change with her available resources.",
      "Distinctive Cyberpunk-inspired tools give her many creative routes."
    ],
    cons: [
      "Resource and tool selection can make her game plan demanding.",
      "Some of her strongest sequences require careful setup or timing.",
      "She can struggle when opponents deny her space to establish offense.",
      "Learning the full toolkit takes longer than learning her basic strings."
    ]
  },
  {
    name: "Unika",
    image: "Assets/CharacterPortraits/Unika.webp",
    type: "Balance",
    easeOfUse: "★★★★☆",
    pros: [
      "Well-rounded buttons and specials that work in many situations.",
      "Strong offensive conversions once she gets close.",
      "Straightforward fundamentals make her approachable early on.",
      "A broad toolkit lets her adapt instead of relying on one gimmick."
    ],
    cons: [
      "Her generalist design offers fewer automatic answers than specialists.",
      "She still needs solid spacing and matchup fundamentals to excel.",
      "Her best pressure requires committing to close-range interactions.",
      "Players seeking a highly specialized gimmick may find her less distinctive."
    ]
  },
  {
    name: "Venom",
    image: "Assets/CharacterPortraits/Venom.webp",
    type: "Zoning",
    easeOfUse: "★★☆☆☆",
    pros: [
      "Exceptional long-range control through ball placement and angles.",
      "Creative setplay that can make the opponent guess repeatedly.",
      "Strong conversions when a carefully placed ball connects.",
      "Large strategic depth and many ways to express matchup knowledge."
    ],
    cons: [
      "Ball placement and resource planning create a high execution burden.",
      "His offense is less reliable when the opponent gets inside his setup.",
      "He often needs preparation before his strongest options become available.",
      "Poor positioning can make his neutral plan collapse quickly."
    ]
  },
  {
    name: "Queen Dizzy",
    image: "Assets/CharacterPortraits/Queen Dizzy.webp",
    type: "Unique",
    easeOfUse: "★★★☆☆",
    pros: [
      "Can shift between zoning, traps, and close-range setplay.",
      "Excellent screen control from ice, water, and fire-based tools.",
      "Strong corner sequences with layered, difficult-to-answer pressure.",
      "A dynamic game plan that changes substantially by matchup."
    ],
    cons: [
      "Managing her different setups can be demanding under pressure.",
      "She is less comfortable when opponents stay close and interrupt preparation.",
      "Her strongest pressure often depends on resources and positioning.",
      "Players must learn several distinct game plans rather than one simple route."
    ]
  },
  {
    name: "Slayer",
    image: "Assets/CharacterPortraits/Slayer.webp",
    type: "Power",
    easeOfUse: "★★★☆☆",
    pros: [
      "Huge damage and explosive reward from clean openings.",
      "Powerful movement and special cancels create sudden approach angles.",
      "Strong strike/throw pressure once he establishes close range.",
      "A small number of successful interactions can decide a round."
    ],
    cons: [
      "His risky commitments can be punished heavily when they miss.",
      "He must navigate neutral carefully against strong keep-away tools.",
      "Some of his best damage requires precise timing and routing.",
      "Players who dislike volatility may find his game plan stressful."
    ]
  },
  {
    name: "A.B.A",
    image: "Assets/CharacterPortraits/A.B.A.webp",
    type: "Unique",
    easeOfUse: "★★☆☆☆",
    pros: [
      "Jealous Rage creates an extremely powerful offensive state.",
      "High damage, strong pressure, and excellent momentum after activation.",
      "Key management creates meaningful decisions and comeback potential.",
      "Her unusual mechanics reward players who enjoy building a game plan."
    ],
    cons: [
      "She is significantly weaker before accessing Jealous Rage.",
      "Key and meter management add several layers of decision-making.",
      "Her transformations can make neutral and defense awkward.",
      "A failed attempt to enter her powered-up state can lose the round."
    ]
  },
  {
    name: "Elphelt Valentine",
    image: "Assets/CharacterPortraits/Elphelt Valentine.webp",
    type: "Rushdown",
    easeOfUse: "★★★★★",
    pros: [
      "Simple rekka-based offense that is easy to start learning.",
      "Strong pressure from close range with multiple follow-up choices.",
      "Good reward from basic confirms and corner sequences.",
      "Her accessible core plan still leaves room for mix-up refinement."
    ],
    cons: [
      "Her offense becomes predictable if the follow-ups are used automatically.",
      "She can struggle to begin pressure against strong long-range control.",
      "Rekka decisions require matchup knowledge at higher levels.",
      "Defensive errors are costly because her own defense is comparatively ordinary."
    ]
  },
  {
    name: "Johnny",
    image: "Assets/CharacterPortraits/Johnny.webp",
    type: "Zoning",
    easeOfUse: "★★★☆☆",
    pros: [
      "Long-reaching normals and Mist Finer give him excellent midrange control.",
      "Card setups add strong pressure and useful space control.",
      "High reward when his long buttons connect at the right range.",
      "Stylish, deliberate neutral that rewards confident spacing."
    ],
    cons: [
      "His card and Mist Finer decisions require careful timing.",
      "Long buttons can be awkward when opponents get inside their ideal range.",
      "He has fewer easy defensive answers than a conventional all-rounder.",
      "Mistakes in card placement can give up the turn or the round."
    ]
  },
  {
    name: "Asuka R♯",
    image: "Assets/CharacterPortraits/Asuka R♯.webp",
    type: "Unique",
    easeOfUse: "★☆☆☆☆",
    pros: [
      "A vast spell deck provides answers for many situations.",
      "Excellent zoning and screen control when the right cards are available.",
      "Resource advantage can let him dictate the pace of the match.",
      "Extremely high strategic depth for players who enjoy experimentation."
    ],
    cons: [
      "Deck, mana, and reload management make him exceptionally complex.",
      "He can draw awkward tools and need time to find a workable plan.",
      "His defense suffers when resources are low or his setup is interrupted.",
      "Learning the character requires studying many spells and interactions."
    ]
  },
  {
    name: "Bedman",
    image: "Assets/CharacterPortraits/Bedman.webp",
    type: "Unique",
    easeOfUse: "★★☆☆☆",
    pros: [
      "Error follow-ups create unusual pressure and space-control patterns.",
      "Large normals and airborne movement help him control midrange.",
      "Setplay becomes powerful once an error is established safely.",
      "His unique movement and offense reward creative problem-solving."
    ],
    cons: [
      "Error timing and follow-up selection are difficult to manage.",
      "He is vulnerable when opponents interrupt his setup before an error triggers.",
      "Large hurtboxes can make defense and neutral uncomfortable.",
      "His game plan is less consistent when forced to improvise without setup."
    ]
  },
  {
    name: "Sin Kiske",
    image: "Assets/CharacterPortraits/Sin Kiske.webp",
    type: "Balance",
    easeOfUse: "★★★★★",
    pros: [
      "Simple, powerful neutral tools with excellent reach.",
      "Stamina enables extended offense and flexible special follow-ups.",
      "Strong damage and corner carry from straightforward confirms.",
      "His core game plan is easy to understand while still rewarding refinement."
    ],
    cons: [
      "Stamina management can interrupt otherwise strong pressure.",
      "He may need to disengage when resources are depleted.",
      "Long commitments can be punished if the opponent anticipates the follow-up.",
      "His defense is less exceptional than his offense and neutral."
    ]
  },
  {
    name: "Bridget",
    image: "Assets/CharacterPortraits/Bridget.webp",
    type: "Balance",
    easeOfUse: "★★★★★",
    pros: [
      "Excellent mobility and long-reaching buttons make neutral approachable.",
      "Yo-yo returns create flexible pressure and safe movement patterns.",
      "Strong corner carry and easy access to recurring offense.",
      "A clear basic game plan with plenty of advanced routing potential."
    ],
    cons: [
      "Her pressure can become predictable without varied yo-yo timing.",
      "Low durability makes mistakes especially expensive.",
      "She can struggle when opponents challenge her approach before setup.",
      "Advanced setplay requires learning many spacing and timing details."
    ]
  },
  {
    name: "Testament",
    image: "Assets/CharacterPortraits/Testament.webp",
    type: "Zoning",
    easeOfUse: "★★★★☆",
    pros: [
      "Strong long-range normals, projectiles, and teleport movement.",
      "Grave reaper and stain state create effective layered pressure.",
      "Good ability to control neutral without committing to close combat.",
      "Their basic tools are intuitive and their setplay has considerable depth."
    ],
    cons: [
      "Stain state is important, so losing it can reduce offensive momentum.",
      "They are less comfortable when opponents remain inside their zoning range.",
      "Teleport and projectile choices can be punished if used predictably.",
      "Their strongest pressure needs careful spacing and setup timing."
    ]
  },
  {
    name: "Baiken",
    image: "Assets/CharacterPortraits/Baiken.webp",
    type: "Balance",
    easeOfUse: "★★★★★",
    pros: [
      "Powerful neutral buttons and strong counterpoking tools.",
      "Tatami and tether enable explosive corner pressure.",
      "Excellent damage and conversions from successful reads.",
      "A straightforward foundation with strong defensive options."
    ],
    cons: [
      "Tether routes can expose her to reversals and matchup-specific punishments.",
      "Her strongest offense is more reliable near the corner.",
      "She must make meaningful reads to maximize her defensive tools.",
      "Players who dislike risk-heavy offense may find her volatile."
    ]
  },
  {
    name: "Happy Chaos",
    image: "Assets/CharacterPortraits/Happy Chaos.webp",
    type: "Shooting",
    easeOfUse: "★☆☆☆☆",
    pros: [
      "Exceptional gun-based control at nearly every range.",
      "Can convert neutral hits into sustained pressure and high damage.",
      "Resource system gives him many ways to maintain advantage.",
      "Very high ceiling for players who enjoy precise, improvisational play."
    ],
    cons: [
      "Aim, concentration, bullets, and resource routing are demanding.",
      "His strongest offense can fall apart when resources are mismanaged.",
      "He has to perform difficult inputs and decisions while under pressure.",
      "Players looking for a conventional neutral game may dislike his style."
    ]
  },
  {
    name: "Jack-O",
    image: "Assets/CharacterPortraits/Jack-O.webp",
    type: "Unique",
    easeOfUse: "★☆☆☆☆",
    pros: [
      "Creative problem-solving through Servant placement and commands.",
      "Highly developed setplay can overwhelm opponents with layered threats.",
      "Servants can control space and support both offense and defense.",
      "A very large optimization ceiling for dedicated specialists."
    ],
    cons: [
      "Servant management and setup are among the most complex systems in the game.",
      "Her offense is weaker when she cannot establish Servants safely.",
      "She has to make many decisions before receiving her best reward.",
      "Mistakes in placement or commands can make her own Servants work against her."
    ]
  },
  {
    name: "Goldlewis Dickinson",
    image: "Assets/CharacterPortraits/Goldlewis Dickinson.webp",
    type: "Power",
    easeOfUse: "★★☆☆☆",
    pros: [
      "Massive damage and guard-crush pressure from Behemoth Typhoon.",
      "Skyfish and drone provide strong support for approaching and pressuring.",
      "High reward once he gets close enough to start his offense.",
      "His offense can become overwhelming with positive bonus and security level."
    ],
    cons: [
      "Large body and slow movement make approaching difficult.",
      "Behemoth Typhoon inputs and spacing require practice.",
      "Poor positioning can leave him unable to escape pressure.",
      "He is heavily dependent on winning close-range interactions."
    ]
  },
  {
    name: "I-No",
    image: "Assets/CharacterPortraits/I-No.webp",
    type: "Rushdown",
    easeOfUse: "★★★☆☆",
    pros: [
      "Hoverdash creates strong high/low mix-ups from unusual approach angles.",
      "Excellent offense after opening the opponent's defense.",
      "Good mobility and musical-note projectiles help her approach.",
      "A strong character for players who enjoy constant offensive momentum."
    ],
    cons: [
      "Hoverdash mix-ups require precise spacing and timing.",
      "Her defense is less forgiving when pressure turns against her.",
      "She can struggle to open opponents who react well to her approach.",
      "Her neutral tools are more committal than those of a standard rushdown."
    ]
  },
  {
    name: "Anji Mito",
    image: "Assets/CharacterPortraits/Anji Mito.webp",
    type: "Balance",
    easeOfUse: "★★★★☆",
    pros: [
      "Spin creates distinctive defensive interactions and whiff-punish chances.",
      "Strong buttons and butterfly setplay support a clear game plan.",
      "Parry gives him high reward for correctly reading attacks.",
      "He can turn a single successful read into corner pressure."
    ],
    cons: [
      "Spin and parry are vulnerable when the opponent delays or changes timing.",
      "Many of his best rewards depend on making hard reads.",
      "His offense can be less consistent against patient defenders.",
      "He must understand matchup-specific answers to avoid being baited."
    ]
  },
  {
    name: "Giovanna",
    image: "Assets/CharacterPortraits/Giovanna.webp",
    type: "Rushdown",
    easeOfUse: "★★★★☆",
    pros: [
      "Fast, direct pressure with excellent close-range buttons.",
      "Strong frame traps and simple confirms make her approachable.",
      "Her movement and dash pressure help her stay on top of opponents.",
      "Tension bonus improves her already strong offense."
    ],
    cons: [
      "She lacks a traditional projectile for controlling distant neutral.",
      "Her pressure can become linear if the same dash and frame traps repeat.",
      "She needs good fundamentals to force her way past strong zoning.",
      "Her defensive toolkit is less specialized than her offense."
    ]
  },
  {
    name: "Nagoriyuki",
    image: "Assets/CharacterPortraits/Nagoriyuki.webp",
    type: "One Shot",
    easeOfUse: "★★☆☆☆",
    pros: [
      "Huge normals, high damage, and strong command grab reward close openings.",
      "Blood Rage gives access to extraordinary range and explosive damage.",
      "Teleport and Fukyo create powerful approach and pressure choices.",
      "His large buttons make whiff punishing and controlling space rewarding."
    ],
    cons: [
      "Blood gauge management is essential and mistakes can be fatal.",
      "He is slow without Fukyo and can be kited by careful opponents.",
      "His offense often requires committing to risky reads.",
      "Players must remain patient when blood is too high to attack safely."
    ]
  },
  {
    name: "Leo Whitefang",
    image: "Assets/CharacterPortraits/Leo Whitefang.webp",
    type: "Rushdown",
    easeOfUse: "★★★★☆",
    pros: [
      "Strong buttons and fireball help him approach safely.",
      "Back Turn stance creates powerful strike, throw, and guard-crush pressure.",
      "Excellent reversals and defensive options make him hard to pin down.",
      "His core win condition is clear: get close and maintain stance pressure."
    ],
    cons: [
      "Back Turn routing and stance decisions take practice.",
      "He can struggle to regain momentum if his initial approach is stopped.",
      "Stance pressure becomes less effective when opponents know the matchup.",
      "Some of his best reward depends on committing to readable approaches."
    ]
  },
  {
    name: "Ramlethal Valentine",
    image: "Assets/CharacterPortraits/Ramlethal Valentine.webp",
    type: "Balance",
    easeOfUse: "★★★★☆",
    pros: [
      "Huge sword normals control neutral and make confirms easy to recognize.",
      "Sword projectiles and corner sword setups create strong pressure.",
      "Excellent corner carry and damage from relatively simple openings.",
      "She can threaten from multiple ranges without a complicated resource system."
    ],
    cons: [
      "Losing or throwing swords changes her options significantly.",
      "Her large buttons can be whiff-punished when used carelessly.",
      "She has to manage sword positions while maintaining pressure.",
      "Defense becomes less comfortable when opponents get inside her range."
    ]
  },
  {
    name: "Zato-1",
    image: "Assets/CharacterPortraits/Zato-1.webp",
    type: "Unique",
    easeOfUse: "★☆☆☆☆",
    pros: [
      "Eddie enables powerful lockdown, sandwich pressure, and mix-ups.",
      "Shadow attacks give him excellent setplay and conversion potential.",
      "He can attack from multiple directions while staying difficult to challenge.",
      "Very high strategic depth for players who enjoy puppet characters."
    ],
    cons: [
      "Eddie gauge management is demanding and mistakes remove key options.",
      "His defense is fragile when Eddie is unavailable.",
      "Many pressure sequences require precise negative-edge execution.",
      "He can lose momentum quickly if the opponent interrupts his setup."
    ]
  },
  {
    name: "Millia Rage",
    image: "Assets/CharacterPortraits/Millia Rage.webp",
    type: "Rushdown",
    easeOfUse: "★★★☆☆",
    pros: [
      "Exceptional mobility and fast mix-ups from Tandem Top and hair disc.",
      "Strong okizeme lets her repeatedly convert knockdowns into offense.",
      "Excellent air movement and neutral flexibility.",
      "She can win rounds quickly once the opponent starts guessing wrong."
    ],
    cons: [
      "Low health makes failed approaches especially expensive.",
      "Her mix-ups and oki require precise timing and spacing.",
      "She can struggle to convert stray hits into high damage without practice.",
      "Her offense loses force when opponents escape the initial knockdown loop."
    ]
  },
  {
    name: "Faust",
    image: "Assets/CharacterPortraits/Faust.webp",
    type: "Unique",
    easeOfUse: "★★★☆☆",
    pros: [
      "Long-range normals and unpredictable items create unusual neutral control.",
      "Items can dramatically change the situation in his favor.",
      "Great mobility and evasive options help him frustrate opponents.",
      "A highly creative character with many matchup-specific discoveries."
    ],
    cons: [
      "Item outcomes add uncertainty to otherwise important decisions.",
      "His damage and pressure can be inconsistent without item support.",
      "Long limbs and unusual hurtboxes make defense unintuitive.",
      "He requires strong adaptation because his game plan changes constantly."
    ]
  },
  {
    name: "Potemkin",
    image: "Assets/CharacterPortraits/Potemkin.webp",
    type: "Power",
    easeOfUse: "★★★☆☆",
    pros: [
      "Potemkin Buster gives enormous reward from a successful read.",
      "Armor and powerful normals let him challenge approaches directly.",
      "Slide Head, Heat Knuckle, and Hammer Fall support his approach.",
      "A single knockdown can lead to terrifying strike/throw pressure."
    ],
    cons: [
      "Slow movement makes it difficult to approach strong zoners.",
      "Large body and limited mobility make escaping pressure challenging.",
      "Command-grab attempts require hard reads and can be heavily punished.",
      "Players must be comfortable losing neutral repeatedly before finding an opening."
    ]
  },
  {
    name: "Chipp Zanuff",
    image: "Assets/CharacterPortraits/Chipp Zanuff.webp",
    type: "Rushdown",
    easeOfUse: "★★★★☆",
    pros: [
      "Exceptional speed, mobility, and approach options.",
      "Many left/right, high/low, and cross-up routes create strong mix-ups.",
      "Excellent corner carry and pressure after almost any opening.",
      "His movement rewards proactive players who want to overwhelm opponents."
    ],
    cons: [
      "The lowest durability in the roster makes mistakes extremely costly.",
      "His many movement options require discipline and matchup knowledge.",
      "Pressure can be interrupted if the attacker uses the same route repeatedly.",
      "He must take risks to get in against strong defensive zoning."
    ]
  },
  {
    name: "Axl Low",
    image: "Assets/CharacterPortraits/Axl Low.webp",
    type: "Zoning",
    easeOfUse: "★★★☆☆",
    pros: [
      "Exceptional long-range normals control ground and air approaches.",
      "Reversal and command grab options discourage opponents who finally get close.",
      "Strong whiff punishment and space control from a safe distance.",
      "A clear keep-away game plan that rewards patience and matchup knowledge."
    ],
    cons: [
      "He becomes uncomfortable when opponents get past his ideal range.",
      "Long-range buttons require careful timing to avoid being whiff-punished.",
      "His offense is less automatic than that of dedicated rushdown characters.",
      "Players must remain patient rather than forcing close-range interactions."
    ]
  },
  {
    name: "May",
    image: "Assets/CharacterPortraits/May.webp",
    type: "Power",
    easeOfUse: "★★★★★",
    pros: [
      "Simple, powerful neutral with far-reaching buttons and dolphins.",
      "High damage and strong corner pressure from basic confirms.",
      "Easy-to-understand win condition with strong reward for clean hits.",
      "Good buttons and movement make her accessible to new players."
    ],
    cons: [
      "Dolphin approaches can become predictable against prepared opponents.",
      "Her pressure depends on taking close-range risks.",
      "She has fewer options when forced to play patiently from far away.",
      "Large commitments are punishable if spacing and timing are careless."
    ]
  },
  {
    name: "Ky Kiske",
    image: "Assets/CharacterPortraits/Ky Kiske.webp",
    type: "Balance",
    easeOfUse: "★★★★★",
    pros: [
      "Well-rounded tools make him effective at nearly every range.",
      "Fireballs, strong normals, and reliable confirms teach core fundamentals.",
      "Stun Edge and Shock State support both neutral and pressure.",
      "A clear, flexible game plan that remains useful at high skill levels."
    ],
    cons: [
      "His generalist design offers fewer extreme advantages than specialists.",
      "He must make good spacing decisions to maximize his otherwise fair tools.",
      "Pressure can become predictable without varied frame traps and throws.",
      "Players seeking a highly unusual mechanic may find him conventional."
    ]
  },
  {
    name: "Sol Badguy",
    image: "Assets/CharacterPortraits/Sol Badguy.webp",
    type: "Balance",
    easeOfUse: "★★★★★",
    pros: [
      "High damage and strong okizeme from most successful hits.",
      "Excellent close-range offense with reliable hit confirms.",
      "Strong buttons, mobility, and defensive tools make him versatile.",
      "He can take calculated neutral risks for very high reward."
    ],
    cons: [
      "Clean-hit routes and optimal combos require strict timing.",
      "He must make reads to get in against longer-range characters.",
      "His pressure is less effective when opponents know the gaps and reversals.",
      "Patient defense and dash-blocking are important against difficult matchups."
    ]
  }
];

export default characters;

