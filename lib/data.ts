// lib/data.ts — all static site content migrated from the original index.html

// ─────────────────────────────────────────────────────────────
// SERVICES
// ─────────────────────────────────────────────────────────────
export const SERVICES = [
  { name: 'Numerology Reading',    icon: '🔢' },
  { name: 'Name Correction',       icon: '✍' },
  { name: 'Future Predictions',    icon: '🔮' },
  { name: 'Tarot Card Reading',    icon: '🃏' },
  { name: 'Birth Chart Analysis',  icon: '⭐' },
  { name: 'Compatibility Reading', icon: '💫' },
  { name: 'Career Guidance',       icon: '🎯' },
  { name: 'Relationship Healing',  icon: '💖' },
  { name: 'Angel Numbers',         icon: '👁' },
  { name: 'Chakra Healing',        icon: '🌈' },
  { name: 'Rudraksha Guidance',    icon: '🌿' },
  { name: 'Crystal Therapy',       icon: '💎' },
  { name: 'Reiki Healing',         icon: '🙏' },
  { name: 'Vastu Consultation',    icon: '🏛' },
];

// ─────────────────────────────────────────────────────────────
// NUMEROLOGY PLANETS
// ─────────────────────────────────────────────────────────────
export interface Planet {
  n: number;
  g: string;
  name: string;
  pl: string;
  el: string;
  kw: string[];
  de: string;
  st: string[];
  ch: string[];
  lp: string;
}

export const PLANETS: Planet[] = [
  {
    n: 1, g: '☀️', name: 'Sun', pl: 'Sun', el: 'Fire',
    kw: ['Leadership', 'Willpower', 'Originality'],
    de: 'Number 1 resonates with the Sun — the source of all light and life. It pulses with the primal urge to create, to lead, and to stand apart from the crowd. In Vedic numerology, the Sun governs dharma, the path of righteous action.',
    st: ['Natural leadership', 'Courage & confidence', 'Creative vision', 'Independence'],
    ch: ['Tendency toward ego', 'Difficulty accepting help', 'Impatience with others'],
    lp: 'Your soul came to be a pioneer. Embrace the mantle of leader and trust your singular vision — the world needs your light.',
  },
  {
    n: 2, g: '🌙', name: 'Moon', pl: 'Moon', el: 'Water',
    kw: ['Intuition', 'Sensitivity', 'Partnership'],
    de: 'Number 2 vibrates with the Moon — mistress of tides and dreams. It holds the deepest emotional intelligence, the capacity for empathy that makes cooperation possible. In Vedic tradition, the Moon governs mind (manas) — the receptive, reflective faculty.',
    st: ['Profound empathy', 'Diplomatic grace', 'Psychic sensitivity', 'Nurturing presence'],
    ch: ['Over-sensitivity to criticism', 'Indecision', 'Emotional volatility'],
    lp: 'You are the mediator and the healer. Your greatest power lies in your sensitivity — wear it as strength, not weakness.',
  },
  {
    n: 3, g: '♃', name: 'Jupiter', pl: 'Jupiter', el: 'Fire',
    kw: ['Creativity', 'Expansion', 'Expression'],
    de: 'Number 3 vibrates with Jupiter — Guru, the great teacher and expander. It is the number of divine grace, of artistic expression that flows freely when the soul is aligned with its higher purpose.',
    st: ['Joyful creativity', 'Inspired communication', 'Optimism & generosity', 'Spiritual wisdom'],
    ch: ['Scattered energy', 'Lack of follow-through', 'Superficiality'],
    lp: 'Your soul is a creative channel for divine wisdom. When you express authentically, you uplift everyone around you.',
  },
  {
    n: 4, g: '♅', name: 'Uranus / Rahu', pl: 'Rahu', el: 'Earth',
    kw: ['Discipline', 'Foundation', 'Reliability'],
    de: 'Number 4 resonates with Rahu in the Vedic system — the north node, associated with sudden change within structure. It is the master builder, the one who turns dreams into tangible reality through disciplined effort.',
    st: ['Remarkable reliability', 'Practical genius', 'Steadfast determination', 'Strong work ethic'],
    ch: ['Rigidity', 'Resistance to change', 'Workaholic tendencies'],
    lp: 'You build the structures others merely dream about. Your meticulous effort creates legacies that outlast generations.',
  },
  {
    n: 5, g: '☿', name: 'Mercury', pl: 'Mercury', el: 'Air',
    kw: ['Freedom', 'Adventure', 'Versatility'],
    de: 'Number 5 dances with Mercury — the winged messenger, the planet of swiftness and adaptability. It is the number of the five senses, of freedom sought and found through experience, travel, and the courage to embrace change.',
    st: ['Extraordinary adaptability', 'Magnetic charisma', 'Quick-thinking intellect', 'Love of life'],
    ch: ['Commitment issues', 'Restlessness', 'Tendency toward excess'],
    lp: 'You are the adventurer of the soul\'s journey. Your purpose is to experience the full spectrum of life and share your wisdom.',
  },
  {
    n: 6, g: '♀', name: 'Venus', pl: 'Venus', el: 'Earth',
    kw: ['Love', 'Harmony', 'Responsibility'],
    de: 'Number 6 resonates with Venus — the goddess of beauty and love. It is the most harmonious of numbers, vibrating with the energy of nurturing, healing, and the deep satisfaction found in service to others.',
    st: ['Unconditional love', 'Natural healing gifts', 'Aesthetic sensibility', 'Devoted care'],
    ch: ['Self-sacrifice to the point of depletion', 'Perfectionism', 'Difficulty receiving help'],
    lp: 'You are love made manifest. Your highest calling is to create beauty and harmony wherever you walk.',
  },
  {
    n: 7, g: '♆', name: 'Neptune / Ketu', pl: 'Ketu', el: 'Water',
    kw: ['Wisdom', 'Spirituality', 'Introspection'],
    de: 'Seven is the most mystical of numbers — seven days of creation, seven chakras, seven classical planets. It vibrates with spiritual seeking and the quest for meaning beyond matter.',
    st: ['Analytical depth', 'Spiritual insight', 'Inner wisdom', 'Research ability'],
    ch: ['Isolation', 'Secrecy', 'Over-analysis'],
    lp: 'You are a seeker of ultimate truth. Your purpose is to bridge the seen and unseen worlds for the benefit of humanity.',
  },
  {
    n: 8, g: '♄', name: 'Saturn', pl: 'Saturn', el: 'Earth',
    kw: ['Power', 'Abundance', 'Karma'],
    de: 'Eight is the number of infinite cycles — the lemniscate above the Strength card. It vibrates with karmic law, material mastery, and the eternal circulation of cause and effect.',
    st: ['Executive authority', 'Financial genius', 'Strategic thinking', 'Karmic wisdom'],
    ch: ['Control issues', 'Materialism', 'Workaholism'],
    lp: 'You are the architect of earthly power. Your path is to master material reality while remembering its impermanence.',
  },
  {
    n: 9, g: '♂', name: 'Mars', pl: 'Mars', el: 'Fire',
    kw: ['Completion', 'Compassion', 'Universal Love'],
    de: 'Nine is the number of completion — the last single digit, containing all others within its sum. It vibrates with universal compassion and the wisdom of a soul that has experienced everything.',
    st: ['Universal compassion', 'Humanitarian vision', 'Artistic mastery', 'Spiritual completion'],
    ch: ['Martyrdom', 'Bitterness from disappointment', 'Difficulty letting go'],
    lp: 'You are a humanitarian soul at the completion of a great cycle. Your love is meant for all of humanity.',
  },
];

// ─────────────────────────────────────────────────────────────
// TAROT CARDS (Major Arcana)
// ─────────────────────────────────────────────────────────────
export interface TarotCard {
  n: string;
  r: string;
  name: string;
  sym: string;
  bg: [string, string];
  tc: string;
  kw: string[];
  de: string;
  up: string;
  rv: string;
  nu: string;
  kb?: string;
  el?: string;
  pl?: string;
}

export const TAROT_CARDS: TarotCard[] = [
  {
    n: '0', r: '0', name: 'The Fool', sym: '🌟', bg: ['#0a1a0a', '#1a2a1a'], tc: '#80e080',
    kw: ['New Beginnings', 'Innocence', 'Adventure'],
    de: 'The Fool stands at the cliff\'s edge, one step from the void, eyes lifted to the heavens. He carries everything he needs in a small bundle, unaware — or uncaring — of the precipice below. The white dog at his heels represents the worldly wisdom he has yet to acquire.',
    up: 'New beginnings, spontaneity, a leap of faith. The universe conspires in your favour when you trust the journey.',
    rv: 'Recklessness, poor judgment, naïvety. Look before you leap — the cliff is real.',
    nu: 'Zero is the infinite potential before creation — the void from which all numbers emerge. It vibrates with pure possibility, the breath before the first word.',
    kb: 'Aleph — the ox, the first breath', el: 'Air', pl: 'Uranus',
  },
  {
    n: 'I', r: 'I', name: 'The Magician', sym: '🪄', bg: ['#1a0a0a', '#2a1010'], tc: '#e08080',
    kw: ['Willpower', 'Manifestation', 'Skill'],
    de: 'The Magician stands before a table bearing all four elemental tools — wand, cup, sword, and pentacle. One hand points to heaven, the other to earth. He is the conduit between divine inspiration and earthly manifestation, the alchemist who transforms thought into reality.',
    up: 'Willpower, skill, and resourcefulness. You have every tool you need. Now act with focused intention.',
    rv: 'Manipulation, trickery, untapped potential. Are you using your gifts wisely?',
    nu: 'One is the primal number of unity, will, and divine spark. It vibrates with the Sun\'s creative force — the pure impulse to be and to do.',
    kb: 'Beth — the house, the container of skill', el: 'Air', pl: 'Mercury',
  },
  {
    n: 'II', r: 'II', name: 'The High Priestess', sym: '🌙', bg: ['#0a0a1a', '#101030'], tc: '#a0a0f0',
    kw: ['Intuition', 'Mystery', 'Inner Knowledge'],
    de: 'The High Priestess sits between the twin pillars of Boaz and Jachin, the veil of the Temple behind her. She holds the Torah scroll half-hidden, half-revealed. The crescent moon at her feet speaks of cycles, hidden things, and the divine feminine wisdom that waits in silence.',
    up: 'Trust your intuition above all else. The answers you seek lie within.',
    rv: 'Suppressed intuition, secrets withheld. Something important is hidden from view.',
    nu: 'Two is the number of duality, receptivity, and the sacred feminine. It vibrates with the Moon\'s silver light — the reflection of divine truth.',
    kb: 'Gimel — the camel, the carrier across the desert', el: 'Water', pl: 'Moon',
  },
  {
    n: 'III', r: 'III', name: 'The Empress', sym: '🌿', bg: ['#0a1a0a', '#103010'], tc: '#80d080',
    kw: ['Abundance', 'Fertility', 'Nature'],
    de: 'The Empress sits upon a throne of lush wheat, robed in pomegranate patterns, crowned with twelve stars. Behind her flows a river, before her a golden field. She is Earth herself — generous, creative, endlessly abundant.',
    up: 'Fertility, abundance, creative flow. Nature supports you. Birth something beautiful.',
    rv: 'Creative block, dependence, smothering. Release control and let things grow naturally.',
    nu: 'Three is the number of creative expression and the divine trinity. It vibrates with Jupiter\'s expansive, generous energy — the number of the artist and the teacher.',
    kb: 'Daleth — the door, the gateway of creation', el: 'Earth', pl: 'Venus',
  },
  {
    n: 'IV', r: 'IV', name: 'The Emperor', sym: '♈', bg: ['#1a0a00', '#300a00'], tc: '#e06020',
    kw: ['Authority', 'Structure', 'Stability'],
    de: 'The Emperor sits upon a stone throne adorned with ram\'s heads — the symbol of Aries, the sign of initiation and will. He holds the ankh of life and the orb of empire. His red robes speak of the fiery energy that drives action into manifestation.',
    up: 'Authority, stability, fatherly strength. Build systems that endure.',
    rv: 'Domination, rigidity, abuse of power. Question authority — especially your own.',
    nu: 'Four is the number of foundation and structure — four directions, four elements, four seasons. It vibrates with Saturn\'s disciplining energy.',
    kb: 'He — the window, seeing the divine order', el: 'Fire', pl: 'Aries / Mars',
  },
  {
    n: 'V', r: 'V', name: 'The Hierophant', sym: '⛪', bg: ['#0a0a1a', '#1a1a30'], tc: '#c0c0f0',
    kw: ['Tradition', 'Spiritual Guidance', 'Conformity'],
    de: 'The Hierophant sits between two stone pillars, right hand raised in blessing, left holding a triple cross sceptre. Two acolytes kneel before him. He is the bridge between the human and the divine, the keeper of sacred traditions passed down through millennia.',
    up: 'Spiritual wisdom, traditional structures. Seek guidance from a trusted teacher.',
    rv: 'Dogma, rigidity, rebellion against the establishment. Question inherited belief.',
    nu: 'Five is the number of change and the five senses. It vibrates with Mercury\'s communicative energy — the transmission of sacred knowledge through the spoken word.',
    kb: 'Vav — the nail, the connection between planes', el: 'Earth', pl: 'Taurus / Venus',
  },
  {
    n: 'VI', r: 'VI', name: 'The Lovers', sym: '💞', bg: ['#1a0a1a', '#2a102a'], tc: '#e080e0',
    kw: ['Love', 'Choice', 'Alignment'],
    de: 'A man and woman stand naked beneath an archangel — Adam and Eve in the Garden, the serpent coiled around the Tree of Knowledge behind the woman, the Tree of Life bearing flame behind the man. Above them, the angel Raphael blesses their union.',
    up: 'Alignment, true love, a significant choice aligned with your highest values.',
    rv: 'Disharmony, misalignment of values. What are you truly choosing?',
    nu: 'Six is the number of harmony and unconditional love. It vibrates with Venus\'s energy — the number of beauty, balance, and the heart\'s deepest truth.',
    kb: 'Zayin — the sword, the discernment of choice', el: 'Air', pl: 'Gemini / Mercury',
  },
  {
    n: 'VII', r: 'VII', name: 'The Chariot', sym: '🏆', bg: ['#0a101a', '#10203a'], tc: '#80d0f0',
    kw: ['Victory', 'Control', 'Determination'],
    de: 'A crowned warrior rides a chariot drawn by two sphinxes — one black, one white. He holds no reins; his will alone directs them. Behind him, a canopy of stars, a river, the city he has left behind. He moves forward through the force of pure disciplined intention.',
    up: 'Victory through willpower and discipline. You are the master of opposing forces.',
    rv: 'Loss of control, scattered energy, aggression. Rein in what you cannot yet command.',
    nu: 'Seven is the most mystical of numbers — seven days of creation, seven chakras, seven classical planets. It vibrates with spiritual seeking and the quest for meaning beyond matter.',
    kb: 'Cheth — the fence, enclosure of sacred space', el: 'Water', pl: 'Cancer / Moon',
  },
  {
    n: 'VIII', r: 'VIII', name: 'Strength', sym: '∞', bg: ['#2a1a0a', '#402010'], tc: '#e09040',
    kw: ['Courage', 'Patience', 'Compassionate Power'],
    de: 'A woman gently closes a lion\'s jaws, adorned with flowers, the lemniscate above her head. She tames the beast not through force but through the infinitely more powerful energy of love.',
    up: 'Inner strength, patient courage, compassion over force. Gentleness is the greatest power.',
    rv: 'Self-doubt, misused strength, weakness disguised as aggression. Find the courage of softness.',
    nu: 'Eight is the number of infinite cycles — the lemniscate above the Strength card. It vibrates with karmic law, material mastery, and the eternal circulation of cause and effect.',
    kb: 'Teth — the serpent, the coiled life force', el: 'Fire', pl: 'Leo / Sun',
  },
  {
    n: 'IX', r: 'IX', name: 'The Hermit', sym: '🕯', bg: ['#1a1a1a', '#2a2a2a'], tc: '#c0c0c0',
    kw: ['Solitude', 'Wisdom', 'Inner Light'],
    de: 'The Hermit stands alone on a snow-capped mountain, holding aloft a lantern lit by the Star of David. He does not seek the path — he illuminates it for those courageous enough to follow.',
    up: 'Soul-searching introspection, earned wisdom, inner guidance. The answers are within you.',
    rv: 'Isolation that becomes paralysis, withdrawal from necessary engagement with life.',
    nu: 'Nine is the number of completion — the last single digit, containing all others within its sum. It vibrates with universal compassion and wisdom of a soul that has experienced everything.',
    kb: 'Yod — the open hand, gesture of giving', el: 'Earth', pl: 'Virgo / Mercury',
  },
  {
    n: 'X', r: 'X', name: 'Wheel of Fortune', sym: '☸', bg: ['#1a1a2a', '#2a1a3a'], tc: '#9060d0',
    kw: ['Fate', 'Cycles', 'Turning Points'],
    de: 'The great wheel turns against a blue sky — ROTA, TARO, TORA — while sphinx, serpent and Anubis ascend and descend its spokes. Fortune is impermanent. Wisdom rides the wheel.',
    up: 'Auspicious cycles, fortunate karma, a pivotal turning point. Fortune turns in your favour now.',
    rv: 'Resistance to inevitable change, bad luck from refusing to release the past.',
    nu: 'Ten reduces to One — new beginnings after completion. It vibrates with Jupiter\'s expansive luck and the great cosmic law that what rises must fall, and what falls will rise again.',
    kb: 'Kaph — the palm, hand that grasps and releases', el: 'Fire', pl: 'Jupiter',
  },
  {
    n: 'XI', r: 'XI', name: 'Justice', sym: '⚖', bg: ['#1a1a2a', '#2a200a'], tc: '#a0b040',
    kw: ['Truth', 'Balance', 'Cause & Effect'],
    de: 'Justice sits between twin pillars, scales in left hand and sword in right. The sword cuts through illusion. The scales weigh every action against absolute truth — nothing escapes her sight.',
    up: 'Divine justice, absolute fairness, truth revealed. Every action returns to its source.',
    rv: 'Injustice, imbalance, dishonesty. The cosmic scales will eventually correct what is crooked.',
    nu: 'Eleven is a Master Number — the number of the illuminator and spiritual messenger. It vibrates with Libra\'s balance and the Kabbalistic principle that truth is the highest form of love.',
    kb: 'Lamed — the ox goad, instrument of divine instruction', el: 'Air', pl: 'Libra / Venus',
  },
  {
    n: 'XII', r: 'XII', name: 'The Hanged Man', sym: '🌀', bg: ['#0a1a2a', '#102030'], tc: '#60c0e0',
    kw: ['Surrender', 'Perspective', 'Enlightenment'],
    de: 'A figure hangs upside-down from a living T-cross of wood, one leg crossed behind the other. His expression is serene — even luminous. He has chosen this suspension, this willing sacrifice of the ordinary perspective. His halo reveals what he has found.',
    up: 'Voluntary sacrifice that leads to enlightenment. Surrender your current perspective.',
    rv: 'Stalling, resistance to sacrifice, martyrdom without purpose.',
    nu: 'Twelve reduces to Three — creative expression through suspension of will. It vibrates with Neptune\'s oceanic dissolving of ego into universal consciousness.',
    kb: 'Mem — the water, the ocean of wisdom', el: 'Water', pl: 'Neptune / Poseidon',
  },
  {
    n: 'XIII', r: 'XIII', name: 'Death', sym: '🦋', bg: ['#0a0a0a', '#1a0a1a'], tc: '#a060c0',
    kw: ['Transformation', 'Endings', 'Transition'],
    de: 'The skeleton knight rides a white horse beneath a black banner bearing a white rose — symbol of transformation, not destruction. Before him, all must bow: the pope, the king, the maiden, the child. Only the sun, ever-rising, stands beyond his domain.',
    up: 'Profound transformation, necessary endings, the birth that follows death.',
    rv: 'Resistance to change, stagnation, fear of the inevitable transformation.',
    nu: 'Thirteen reduces to Four — structure emerging from transformation. It vibrates with Scorpio\'s power to die and be reborn, to transmute the base into the sacred.',
    kb: 'Nun — the fish, life swimming through the waters of change', el: 'Water', pl: 'Scorpio / Pluto',
  },
  {
    n: 'XIV', r: 'XIV', name: 'Temperance', sym: '🌅', bg: ['#0a1a2a', '#1a2a3a'], tc: '#60c0d0',
    kw: ['Balance', 'Patience', 'Moderation'],
    de: 'An angel stands with one foot on land, one in water — bridging the world of matter and spirit. She pours liquid between two cups in an impossible flow that defies physics. Behind her, a winding path leads to a mountain crown where a divine light glows.',
    up: 'Perfect alchemy, patience, moderation, and the magic of synthesis.',
    rv: 'Imbalance, excess, lack of long-term vision. What are you overindulging?',
    nu: 'Fourteen reduces to Five — dynamic change held in balance. It vibrates with Sagittarius\'s vision of the highest truth accessible to the human mind.',
    kb: 'Samekh — the prop, the divine support', el: 'Fire', pl: 'Sagittarius / Jupiter',
  },
  {
    n: 'XV', r: 'XV', name: 'The Devil', sym: '⛓', bg: ['#1a0a0a', '#2a0a0a'], tc: '#e04040',
    kw: ['Bondage', 'Shadow Self', 'Materialism'],
    de: 'Baphomet sits upon a cube — the black altar of materiality — while a man and woman stand chained before him. Look closely: the chains are loose. They could leave. The Devil rules only those who choose to remain in the prison of their own making.',
    up: 'Shadow work, acknowledging addictions, the first step to breaking free.',
    rv: 'The chains are falling away. Freedom is yours — if you choose it.',
    nu: 'Fifteen reduces to Six — love inverted into dependency. It vibrates with Capricorn\'s mastery of the material world and the shadow side of Saturn\'s discipline.',
    kb: 'Ayin — the eye, the vision of material reality', el: 'Earth', pl: 'Capricorn / Saturn',
  },
  {
    n: 'XVI', r: 'XVI', name: 'The Tower', sym: '⚡', bg: ['#1a0a00', '#2a1000'], tc: '#f06020',
    kw: ['Upheaval', 'Revelation', 'Sudden Change'],
    de: 'A tower struck by lightning, its crown blown off, two figures falling into the abyss. The structure was built on false foundations — pride, illusion, the arrogance of certainty. The lightning is divine truth, catastrophic only because we built so high on so little.',
    up: 'Sudden necessary upheaval. The false must fall so the true can be rebuilt.',
    rv: 'Averting disaster through awareness, or prolonging the inevitable.',
    nu: 'Sixteen reduces to Seven — spiritual insight through destruction of illusion. It vibrates with the shock of Mars and the sudden revelation of Uranus.',
    kb: 'Pe — the mouth, the word that cannot be unsaid', el: 'Fire', pl: 'Mars / Uranus',
  },
  {
    n: 'XVII', r: 'XVII', name: 'The Star', sym: '⭐', bg: ['#0a0a1a', '#0a102a'], tc: '#80c0ff',
    kw: ['Hope', 'Inspiration', 'Renewal'],
    de: 'A naked woman kneels beside a pool beneath eight stars — the great star above, seven smaller stars forming a crown. She pours water onto both land and pool with two jugs, replenishing both the unconscious and the earth. She is hope itself made visible.',
    up: 'Hope renewed, inspiration, healing after darkness. The universe is conspiring for you.',
    rv: 'Despair, loss of faith, disconnection from one\'s guiding star.',
    nu: 'Seventeen reduces to Eight — abundance flowing from hope. It vibrates with Aquarius\'s vision of a healed, unified humanity.',
    kb: 'Tzaddi — the fishhook, the calling toward the divine', el: 'Air', pl: 'Aquarius / Uranus',
  },
  {
    n: 'XVIII', r: 'XVIII', name: 'The Moon', sym: '🌕', bg: ['#0a0a1a', '#1a1a2a'], tc: '#c0c0f0',
    kw: ['Illusion', 'Fear', 'The Unconscious'],
    de: 'Two towers flank a path that winds between a dog, a wolf, and a crayfish emerging from the deep. The moon above wears a half-human face. The path leads somewhere — but the light is ambiguous, the shadows deep, the creatures uncertain.',
    up: 'Navigate the unconscious with care. Not all is as it appears.',
    rv: 'Emerging from confusion, facing fears that were larger in imagination than in reality.',
    nu: 'Eighteen reduces to Nine — completion through the facing of fears. It vibrates with Pisces\'s dissolution of the boundary between dream and reality.',
    kb: 'Qoph — the back of the head, the unconscious mind', el: 'Water', pl: 'Pisces / Neptune',
  },
  {
    n: 'XIX', r: 'XIX', name: 'The Sun', sym: '☀️', bg: ['#2a1500', '#3a2000'], tc: '#f0c030',
    kw: ['Joy', 'Success', 'Vitality'],
    de: 'A naked child rides a white horse before a great shining sun, arms outstretched, red banner flying. Four sunflowers watch from behind a wall. Everything that was hidden in The Moon is now blazing in daylight. Joy is not naive — it is hard-won.',
    up: 'Radiant success, joy, clarity, childlike delight in existence.',
    rv: 'Temporary clouding of the sun\'s joy. The light is still there behind the clouds.',
    nu: 'Nineteen reduces to One — new beginnings infused with solar power. It vibrates with the Sun\'s pure life-giving energy and the innocent courage of a child who believes the world is good.',
    kb: 'Resh — the head, the highest consciousness', el: 'Fire', pl: 'Sun',
  },
  {
    n: 'XX', r: 'XX', name: 'Judgement', sym: '🎺', bg: ['#0a1a2a', '#10203a'], tc: '#80d0ff',
    kw: ['Awakening', 'Redemption', 'Calling'],
    de: 'The archangel Gabriel blows his trumpet from a cloud. Below, figures rise from their coffins, arms outstretched, faces upturned. Mountains of ice surround them — the frozen past — but the sky is brilliant with divine light. This is the moment of the final calling.',
    up: 'A moment of profound awakening, a calling that cannot be ignored, redemption.',
    rv: 'Self-doubt preventing an answer to your highest calling. You are being called — will you rise?',
    nu: 'Twenty reduces to Two — union with the divine through awakening. It vibrates with Pluto\'s power of total transformation and the trumpet call of collective awakening.',
    kb: 'Shin — the tooth, the fire of divine transformation', el: 'Fire', pl: 'Pluto / Saturn',
  },
  {
    n: 'XXI', r: 'XXI', name: 'The World', sym: '🌍', bg: ['#0a1a0a', '#102810'], tc: '#80e080',
    kw: ['Completion', 'Integration', 'Wholeness'],
    de: 'A dancer turns inside a laurel wreath — the eternal circle of completion. In each corner, the four fixed signs of the zodiac: the bull, the lion, the eagle, the angel. She holds two wands — the same wands The Magician held, now used in mastery rather than ambition.',
    up: 'Total completion, integration of all experience, the achievement of wholeness.',
    rv: 'Incompletion, loose ends, the final lesson not yet learned.',
    nu: 'Twenty-one reduces to Three — creative expression achieved through the full journey. It vibrates with Saturn\'s completion of every cycle and the cosmic dance of a soul that has mastered its earthly lessons.',
    kb: 'Tau — the cross, the sign of completion', el: 'Earth', pl: 'Saturn',
  },
];

// ─────────────────────────────────────────────────────────────
// TAROT HISTORY TIMELINE
// ─────────────────────────────────────────────────────────────
export const TAROT_TIMELINE = [
  { yr: 'c.1440', title: 'First Tarot Decks', desc: 'Visconti-Sforza tarocchi decks commissioned in Milan — painted on vellum with gold leaf. Games, not prophecy.' },
  { yr: '1781',   title: 'The Occult Turn',   desc: 'Antoine Court de Gébelin links tarot to Egyptian mysticism, igniting its transformation into a divinatory practice across Europe.' },
  { yr: '1791',   title: "Etteilla's Divination Deck", desc: 'The first deck specifically designed for cartomancy is published, with card meanings and reversed interpretations.' },
  { yr: '1888',   title: 'The Golden Dawn',   desc: 'The Hermetic Order systematises tarot with Kabbalah, astrology, and Hebrew letters into a complete esoteric framework.' },
  { yr: '1909',   title: 'Rider-Waite-Smith Deck', desc: "Pamela Colman Smith's 78-card illustrated deck revolutionises tarot. It remains the world's most influential deck." },
  { yr: '1943',   title: 'Thoth Tarot',       desc: 'Aleister Crowley and Lady Frieda Harris create the Thoth Tarot integrating astrology, the I-Ching, and Kabbalistic philosophy.' },
  { yr: 'Today',  title: 'Global Renaissance', desc: 'Over 3,000 unique decks exist worldwide. Tarot is embraced by therapists, artists, and spiritual practitioners globally.' },
];

// ─────────────────────────────────────────────────────────────
// CERTIFICATES
// ─────────────────────────────────────────────────────────────
export const CERTIFICATES = [
  { t: 'Tarot Card Mastery',        by: 'Biddy Tarot',                 ov: 'Certificate of Completion — Master the Tarot Card Meanings. January 18, 2018.', img: '/certificates/tarot-card-mastery.jpeg' },
  { t: 'Advanced Tarot Reading',    by: 'Sahil Kothari Training',      ov: 'ISO 9001:2015 Certified. Advanced Tarot Reading course, 5th April 2023.', img: '/certificates/advanced-tarot-reading.jpeg' },
  { t: 'Yantra Mahima Course',      by: 'Astro Veda House',            ov: 'Certificate of Completion — Yantra Mahima Course under Acharya Vinaay Sharma.', img: '/certificates/yantra-mahima.jpeg' },
  { t: 'Reiki Master / Shinpiden',  by: 'Usui Ryoho Reiki Zone',       ov: 'Certified Reiki Master/Teacher — Shinpiden level. Awarded October 2, 2022.', img: '/certificates/reiki-master.jpeg' },
  { t: 'Star Golden Award 2023',    by: 'Suman Arts — Birla Planetarium', ov: 'Presented to Minaakshi Pyapali M.Com — Numerologist, Tarot Reader & Consultant. 29 July 2023.', img: '/certificates/star-golden-award.jpeg' },
  { t: 'Hypno-Telepathy Workshop',  by: 'IMCD — Pradeep Aggarwal',     ov: '21 Days Online Workshop on Hypno-Telepathy, completed November 14, 2022.', img: '/certificates/hypno-telepathy.jpeg' },
  { t: 'Face Reading Workshop',     by: 'Sadhana Healing Hub',         ov: 'Face Reading & physiognomy course. Certificate No. 0086, 10/12/2021.', img: '/certificates/face-reading.jpeg' },
  { t: 'Chakra Healing Certification', by: 'Shivoham Spiritual Hub',   ov: 'ISO 9001:2015 Certified. Chakra Healing course, eligible from September 2022.', img: '/certificates/chakra-healing.jpeg' },
  { t: 'Rudraksha Course',          by: 'Sadhana Healing Hub',         ov: 'Certificate of Completion — Rudraksha Workshop. 11/03/2023, Reg. No. 0067.', img: '/certificates/rudraksha-course.jpeg' },
];
