// Index 0 => Day 1 ... index 23 => Day 24. Keep every array at length 24.

export const characters = {
  star: { emoji: '⭐', name: 'Star', color: '#FFD54F' },
  tree: { emoji: '🎄', name: 'Christmas Tree', color: '#4CAF50' },
  snowflake: { emoji: '❄️', name: 'Snowflake', color: '#B3E5FC' },
  gift: { emoji: '🎁', name: 'Gift', color: '#FF6B6B' },
  reindeer: { emoji: '🦌', name: 'Reindeer', color: '#C68B59' },
  santa: { emoji: '🎅', name: 'Santa', color: '#E53935' },
  bear: { emoji: '🧸', name: 'Teddy Bear', color: '#DEB887' },
  bell: { emoji: '🔔', name: 'Bell', color: '#FFCA28' },
  candle: { emoji: '🕯️', name: 'Candle', color: '#FFA726' },
  snowman: { emoji: '⛄', name: 'Snowman', color: '#E3F2FD' },
  holly: { emoji: '🌿', name: 'Holly', color: '#66BB6A' },
  penguin: { emoji: '🐧', name: 'Penguin', color: '#90A4AE' },
  sleigh: { emoji: '🛷', name: 'Sleigh', color: '#EF5350' },
  mitten: { emoji: '🧤', name: 'Mitten', color: '#90CAF9' },
  cookie: { emoji: '🍪', name: 'Cookie', color: '#BCAAA4' },
  cocoa: { emoji: '☕', name: 'Hot Cocoa', color: '#A1887F' },
  ornament: { emoji: '🔮', name: 'Ornament', color: '#BA68C8' },
  elf: { emoji: '🧝', name: 'Elf', color: '#81C784' },
  sock: { emoji: '🧦', name: 'Stocking', color: '#F06292' },
}

const characterTypes = [
  'star', 'snowflake', 'tree', 'gift', 'reindeer', 'cocoa',
  'bear', 'bell', 'candle', 'snowman', 'holly', 'penguin',
  'sleigh', 'mitten', 'cookie', 'elf', 'ornament', 'sock',
  'gift', 'reindeer', 'snowflake', 'bell', 'tree', 'santa',
]

const messages = [
  'The magic begins! Welcome to your advent journey.',
  "The first snowflake falls, bringing winter's gentle touch.",
  'Each day brings new wonders and surprises to discover.',
  'Kindness is the greatest gift you can give this season.',
  "Nature's beauty surrounds us in this peaceful time.",
  'Wrap your hands around something warm and slow down for a minute.',
  'Cozy moments and warm memories make this season special.',
  'Ring in the day with something that makes you laugh.',
  'A small light can push back a lot of darkness.',
  'Friendship is a treasure that grows more precious each day.',
  "Winter's embrace brings quiet reflection and inner peace.",
  'Adventure awaits those who follow their hearts.',
  'Laughter and joy are the best decorations for any home.',
  'Love is the thread that weaves our lives together.',
  'Bake something, share something, enjoy something.',
  'Every moment is a chance to create something beautiful.',
  'Gratitude turns what we have into enough.',
  'Hang up your hopes and see what fills them.',
  'The best gifts come from the heart, not the store.',
  'Trust the journey, even when the path is unclear.',
  'No two snowflakes are alike, and neither are you.',
  'As the days grow shorter, our hearts grow warmer.',
  'Tomorrow holds infinite possibilities and new beginnings.',
  "It's Christmas Eve! May tonight be full of wonder and tomorrow full of joy.",
]

// Daily bonus: alternates between a joke to reveal and a trivia question.
const bonuses = [
  { type: 'trivia', q: 'Which country started the tradition of decorating Christmas trees?', options: ['England', 'Germany', 'France', 'Norway'], answer: 1, fact: 'Decorated trees spread from 16th century Germany across Europe and beyond.' },
  { type: 'joke', q: 'What do you call an obnoxious reindeer?', a: 'Rude-olph!' },
  { type: 'trivia', q: 'How many sides does a snowflake have?', options: ['Four', 'Five', 'Six', 'Eight'], answer: 2, fact: 'Water molecules lock together in a hexagonal pattern as they freeze.' },
  { type: 'joke', q: 'What do elves learn in school?', a: 'The elf-abet!' },
  { type: 'trivia', q: 'Which reindeer\'s name comes from the German word for "thunder"?', options: ['Blitzen', 'Comet', 'Donner', 'Vixen'], answer: 2, fact: 'Donner means thunder, and his partner Blitzen means lightning.' },
  { type: 'joke', q: 'What does Santa do in his garden?', a: 'Hoe, hoe, hoe!' },
  { type: 'trivia', q: 'Poinsettias are native to which country?', options: ['Mexico', 'Brazil', 'Spain', 'India'], answer: 0, fact: 'They are named after Joel Poinsett, a US diplomat who brought them north in the 1820s.' },
  { type: 'joke', q: 'What kind of music do elves like best?', a: 'Wrap music!' },
  { type: 'trivia', q: 'In which country was "Silent Night" first performed?', options: ['Germany', 'Switzerland', 'Austria', 'Italy'], answer: 2, fact: 'It debuted in 1818 in Oberndorf, Austria, as "Stille Nacht."' },
  { type: 'joke', q: 'Why was the snowman looking through the carrots?', a: 'He was picking his nose!' },
  { type: 'trivia', q: 'What was early tinsel made from?', options: ['Glass', 'Silver', 'Paper', 'Copper wire'], answer: 1, fact: 'Tinsel first appeared in Nuremberg in the 1600s, made from hammered strands of real silver.' },
  { type: 'joke', q: 'How does a penguin build its house?', a: 'Igloos it together!' },
  { type: 'trivia', q: 'Which song was the first ever played in space?', options: ['Silent Night', 'Jingle Bells', 'White Christmas', 'Deck the Halls'], answer: 1, fact: 'Gemini 6 astronauts played it on a harmonica and bells in December 1965.' },
  { type: 'joke', q: 'What do you get when you cross a snowman with a vampire?', a: 'Frostbite!' },
  { type: 'trivia', q: 'In "The Twelve Days of Christmas," how many gifts are given in total?', options: ['78', '144', '312', '364'], answer: 3, fact: 'Add up every gift across all twelve days and you get 364: almost one for every day of the year.' },
  { type: 'joke', q: 'Why did the Christmas tree go to the barber?', a: 'It needed a trim!' },
  { type: 'trivia', q: 'Which city sends London a Christmas tree for Trafalgar Square every year?', options: ['Oslo', 'Stockholm', 'Copenhagen', 'Helsinki'], answer: 0, fact: "Oslo has sent the tree every year since 1947 as thanks for Britain's help during World War II." },
  { type: 'joke', q: 'What do you call a cat on the beach at Christmas?', a: 'Sandy Claws!' },
  { type: 'trivia', q: 'Rudolph was created in 1939 for which department store?', options: ['Macy\'s', 'Sears', 'Montgomery Ward', 'Gimbels'], answer: 2, fact: 'Copywriter Robert L. May wrote the story as a free booklet for shoppers.' },
  { type: 'joke', q: 'What do gingerbread men use when they break a leg?', a: 'Candy canes!' },
  { type: 'trivia', q: 'In which country is fried chicken a popular Christmas dinner?', options: ['USA', 'Japan', 'South Korea', 'Australia'], answer: 1, fact: 'A hugely successful 1970s ad campaign made it a holiday tradition in Japan.' },
  { type: 'joke', q: 'Why is it so cold at Christmas?', a: "Because it's in Decembrrrr!" },
  { type: 'trivia', q: 'Where does Santa traditionally live?', options: ['The South Pole', 'Greenland', 'The North Pole', 'Iceland'], answer: 2, fact: 'Cartoonist Thomas Nast helped place Santa at the North Pole in the 1860s.' },
  { type: 'joke', q: "What do you call Santa's little helpers?", a: 'Subordinate Clauses!' },
]

// Door colors, picked so no two neighbors match in the 6-column (desktop)
// or 4-column (mobile) grid.
const PALETTES = [
  'red', 'green', 'navy', 'plum', 'green', 'navy', 'plum', 'red',
  'plum', 'red', 'navy', 'green', 'red', 'green', 'red', 'navy',
  'plum', 'navy', 'plum', 'red', 'green', 'plum', 'green',
]

export const doors = Array.from({ length: 24 }, (_, i) => {
  const number = i + 1
  return {
    number,
    character: characters[characterTypes[i]],
    message: messages[i],
    bonus: bonuses[i],
    size: 'normal',
    // Door 24 (Christmas Eve) gets a special gold door
    palette: number === 24 ? 'gold' : PALETTES[number - 1],
  }
})

// Doors are shown in order, 1 through 24.
export const layout = doors
