/**
 * Books on the library page.
 * Order inside a shelf is the order here. An essay is filed under a book when its
 * `book` field matches the title or the slug.
 */
export const shelves = [
  'Self-Development',
  'Stoicism',
  'Marketing & Sales',
  'Psychology & People',
  'Decisions, Risk & Game Theory',
  'Strategy, Power & History',
  'Business, Tech & AI',
  'Money & Investing',
  'Cities & Civic Life',
  'Building & Homesteading',
] as const

export type Shelf = (typeof shelves)[number]

export type CatalogBook = {
  slug: string
  title: string
  author: string
  section: Shelf
  /** Year printed on the cover, when I have one. */
  year?: number
  /** One line on the book page. Not a review. */
  note?: string
  /** Cloth color, 0–3. Leave it out and the cover picks one from the title. */
  tone?: 0 | 1 | 2 | 3
}

export function slugify(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function book(section: Shelf, title: string, author = '', year?: number): CatalogBook {
  return {
    slug: slugify(title),
    section,
    title,
    author,
    ...(year !== undefined ? { year } : {}),
  }
}

export const catalog: CatalogBook[] = [
  book('Self-Development', 'Think and Grow Rich', 'Napoleon Hill'),
  book('Self-Development', 'How to Win Friends and Influence People', 'Dale Carnegie'),
  book('Self-Development', 'How to Remember Names and Faces', 'Dale Carnegie'),
  book('Self-Development', 'Rich Dad Poor Dad', 'Robert Kiyosaki'),
  book('Self-Development', 'The 7 Habits of Highly Effective People', 'Stephen R. Covey'),
  book('Self-Development', 'Atomic Habits', 'James Clear'),
  book('Self-Development', 'The 4-Hour Workweek', 'Tim Ferriss'),
  book('Self-Development', 'Extreme Ownership', 'Jocko Willink & Leif Babin'),
  book('Self-Development', "Can't Hurt Me", 'David Goggins'),
  book('Self-Development', 'The Subtle Art of Not Giving a F*ck', 'Mark Manson'),
  book('Self-Development', 'The Courage to Be Disliked', 'Ichiro Kishimi & Fumitake Koga'),
  book('Self-Development', 'What to Make of a Life', 'Jim Collins'),
  book('Self-Development', 'How to Become a Straight-A Student', 'Cal Newport'),

  book('Stoicism', 'Meditations', 'Marcus Aurelius', 2023),
  book('Stoicism', 'Lectures & Fragments', 'Musonius Rufus'),
  book('Stoicism', 'The Daily Stoic', 'Ryan Holiday & Stephen Hanselman'),
  book('Stoicism', 'The Obstacle Is the Way', 'Ryan Holiday'),
  book('Stoicism', 'Ego Is the Enemy', 'Ryan Holiday'),
  book('Stoicism', 'Stillness Is the Key', 'Ryan Holiday'),
  book('Stoicism', 'Discipline Is Destiny', 'Ryan Holiday'),
  book('Stoicism', 'Courage Is Calling', 'Ryan Holiday'),
  book('Stoicism', 'Right Thing, Right Now', 'Ryan Holiday'),
  book('Stoicism', 'Wisdom Takes Work', 'Ryan Holiday'),

  book('Marketing & Sales', 'Ogilvy on Advertising', 'David Ogilvy', 2017),
  book('Marketing & Sales', '148 Ways to Advertise and Promote Your Business', '', 2017),
  book('Marketing & Sales', 'Social Media Made Me Rich', 'Matthew Loop', 2017),
  book('Marketing & Sales', 'Contagious: Why Things Catch On', 'Jonah Berger', 2017),
  book('Marketing & Sales', 'Launch', 'Jeff Walker', 2017),
  book('Marketing & Sales', "Internet Millionaire's Secret Formula", '', 2017),
  book('Marketing & Sales', 'Growth Hacker Marketing', 'Ryan Holiday', 2017),
  book('Marketing & Sales', 'Ecom Hell', 'Dan Dasilva', 2017),
  book('Marketing & Sales', 'Ecommerce Evolved', 'Tanner Larsson', 2017),
  book('Marketing & Sales', 'Ultimate Guide to Facebook Advertising', 'Perry Marshall', 2017),
  book('Marketing & Sales', 'This Is Marketing', 'Seth Godin'),
  book('Marketing & Sales', 'DotCom Secrets', 'Russell Brunson'),
  book('Marketing & Sales', 'Invisible Influence', 'Jonah Berger'),
  book('Marketing & Sales', 'The Catalyst', 'Jonah Berger'),
  book('Marketing & Sales', 'Magic Words', 'Jonah Berger'),
  book('Marketing & Sales', 'Fascinate', 'Sally Hogshead'),
  book('Marketing & Sales', 'Hacking Growth', 'Sean Ellis & Morgan Brown'),
  book('Marketing & Sales', 'The Way of the Wolf', 'Jordan Belfort'),
  book('Marketing & Sales', 'Digital Marketing for Beginners 2025', 'Evan Crossfield'),

  book('Psychology & People', 'Talking to Strangers', 'Malcolm Gladwell'),
  book('Psychology & People', 'The Like Switch', 'Jack Schafer & Marvin Karlins'),
  book('Psychology & People', 'The Game', 'Neil Strauss'),
  book('Psychology & People', 'Mars and Venus on a Date', 'John Gray'),
  book('Psychology & People', 'Everybody Lies', 'Seth Stephens-Davidowitz'),

  book('Decisions, Risk & Game Theory', 'How Not to Be Wrong', 'Jordan Ellenberg'),
  book('Decisions, Risk & Game Theory', 'Thinking in Bets', 'Annie Duke'),
  book('Decisions, Risk & Game Theory', 'Superforecasting', 'Philip Tetlock & Dan Gardner'),
  book('Decisions, Risk & Game Theory', 'On the Edge', 'Nate Silver'),
  book('Decisions, Risk & Game Theory', "Fortune's Formula", 'William Poundstone'),
  book('Decisions, Risk & Game Theory', "Prisoner's Dilemma", 'William Poundstone'),
  book(
    'Decisions, Risk & Game Theory',
    'Game Theory: Understanding the Mathematics of Life',
    'Brian Clegg',
  ),
  book('Decisions, Risk & Game Theory', 'Mastering the Mental Game of Trading', 'Steven Goldstein'),

  book('Strategy, Power & History', 'Good Strategy/Bad Strategy', 'Richard Rumelt', 2011),
  book('Strategy, Power & History', 'On Grand Strategy', 'John Lewis Gaddis'),
  book('Strategy, Power & History', 'The Art of War', 'Sun Tzu'),
  book('Strategy, Power & History', 'The 33 Strategies of War', 'Robert Greene'),
  book('Strategy, Power & History', 'The 48 Laws of Power', 'Robert Greene'),
  book('Strategy, Power & History', 'The Art of Seduction', 'Robert Greene'),
  book('Strategy, Power & History', 'Why Nations Fail', 'Daron Acemoglu & James A. Robinson'),
  book('Strategy, Power & History', 'The Power Broker', 'Robert A. Caro'),
  book('Strategy, Power & History', 'How to Win an Information War', 'Peter Pomerantsev'),
  book('Strategy, Power & History', 'War', 'Bob Woodward'),
  book('Strategy, Power & History', 'The Man Who Would Be King', 'Karen Elliott House'),
  book('Strategy, Power & History', 'Manufacturing Delusion', 'Buck Sexton'),
  book('Strategy, Power & History', 'Young Man in a Hurry', 'Gavin Newsom'),
  book('Strategy, Power & History', 'The Greatest Comeback Ever', 'Joe Concha'),

  book('Business, Tech & AI', 'Profit First', 'Mike Michalowicz'),
  book('Business, Tech & AI', 'The Algorithm', 'Jon McNeill'),
  book('Business, Tech & AI', 'The Nvidia Way', 'Tae Kim'),
  book('Business, Tech & AI', 'The Facebook Effect (excerpt)', 'David Kirkpatrick'),
  book('Business, Tech & AI', 'Designing Data-Intensive Applications', 'Martin Kleppmann'),
  book('Business, Tech & AI', 'AI 2041', 'Kai-Fu Lee & Chen Qiufan'),
  book('Business, Tech & AI', '2084 and the AI Revolution', 'John C. Lennox'),
  book('Business, Tech & AI', 'Inside the AI Machine', 'Ramsey Coutta'),
  book('Business, Tech & AI', 'Mastering Data Centers', 'Alex Bakhshi'),
  book(
    'Business, Tech & AI',
    'Investing in the Future: Data Centers as Catalysts for Growth',
    'Ron Antosko',
  ),

  book('Money & Investing', 'The Intelligent Investor', 'Benjamin Graham'),
  book('Money & Investing', 'The Psychology of Money', 'Morgan Housel'),
  book(
    'Money & Investing',
    'The Book on Investing in Real Estate with No (and Low) Money Down',
    'Brandon Turner',
  ),

  book('Cities & Civic Life', 'Strong Towns', 'Charles L. Marohn, Jr.'),
  book('Cities & Civic Life', 'Confessions of a Recovering Engineer', 'Charles L. Marohn, Jr.'),
  book('Cities & Civic Life', 'Escaping the Housing Trap', 'Charles L. Marohn, Jr.'),
  book('Cities & Civic Life', 'Walkable City Rules', 'Jeff Speck'),
  book('Cities & Civic Life', 'Streetfight', 'Janette Sadik-Khan & Seth Solomonow'),
  book('Cities & Civic Life', 'Paved Paradise', 'Henry Grabar'),
  book('Cities & Civic Life', 'The 15-Minute City', 'Carlos Moreno'),
  book('Cities & Civic Life', 'Building the Cycling City', 'Melissa & Chris Bruntlett'),
  book('Cities & Civic Life', 'Palaces for the People', 'Eric Klinenberg'),
  book('Cities & Civic Life', 'Radical Cartography', 'William Rankin'),
  book(
    'Cities & Civic Life',
    "Robert's Rules of Order Newly Revised In Brief",
    'Henry M. Robert III et al.',
  ),

  book('Building & Homesteading', 'Ultimate Guide to Wiring', '', 2025),
  book('Building & Homesteading', "The Stonebuilder's Primer", 'Charles Long', 2025),
  book('Building & Homesteading', 'Ultimate Guide to Plumbing', '', 2025),
  book('Building & Homesteading', 'Build a Classic Timber-Framed House', 'Jack Sobon', 2025),
]

const slugs = new Set<string>()
for (const item of catalog) {
  if (slugs.has(item.slug)) throw new Error(`Duplicate book slug: ${item.slug}`)
  slugs.add(item.slug)
}
