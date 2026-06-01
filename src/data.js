export const ARTICLES = [
  { id: 1, title: '10 Simple Swaps for a Plastic-Free Kitchen', category: 'Waste', reads: 3420, likes: 287, date: '2025-05-15', img: '🥗', featured: true, content: 'Start with reusable beeswax wraps, glass containers, and bamboo utensils. Small changes compound into enormous planetary benefits over time...' },
  { id: 2, title: 'Solar Panels: A Homeowner\'s Complete Guide', category: 'Energy', reads: 5100, likes: 441, date: '2025-05-20', img: '☀️', featured: true, content: 'Modern solar panels are more affordable than ever. A typical 6kW system can eliminate 80% of a household\'s electricity bill while cutting 4.8 tons of CO₂ annually...' },
  { id: 3, title: 'Composting 101: Turn Waste into Garden Gold', category: 'Waste', reads: 2890, likes: 213, date: '2025-05-18', img: '🌿', featured: false, content: 'Composting reduces landfill methane emissions while enriching your soil. Brown materials + green materials + moisture + air = rich humus in 6–8 weeks...' },
  { id: 4, title: 'The Truth About Fast Fashion\'s Carbon Cost', category: 'Lifestyle', reads: 7800, likes: 620, date: '2025-05-12', img: '👗', featured: true, content: 'The fashion industry emits 10% of global CO₂. A single cotton t-shirt requires 2,700 liters of water to produce. Choosing second-hand changes everything...' },
  { id: 5, title: 'Urban Gardening: Growing Food in Small Spaces', category: 'Food', reads: 2100, likes: 178, date: '2025-05-22', img: '🌱', featured: false, content: 'Balcony gardens, windowsill herbs, and community plots can supply 20–30% of your fresh vegetables. Soil health, companion planting, and water retention tips inside...' },
  { id: 6, title: 'Electric Vehicles: Beyond the Hype', category: 'Transport', reads: 4300, likes: 355, date: '2025-05-10', img: '⚡', featured: false, content: 'EVs charged on renewable energy produce 70% fewer lifecycle emissions than petrol cars. Range anxiety is now largely a myth — the average driver covers under 40 miles daily...' },
];

export const EVENTS = [
  { id: 1, title: 'City-Wide Cleanup Drive', date: '2025-06-14', location: 'Central Park, New York', type: 'Volunteer', seats: 120, registered: 87 },
  { id: 2, title: 'Solar Energy Workshop', date: '2025-06-21', location: 'Green Tech Hub, SF', type: 'Workshop', seats: 40, registered: 38 },
  { id: 3, title: 'Zero Waste Market', date: '2025-07-05', location: 'Riverside Mall, Austin', type: 'Market', seats: 500, registered: 210 },
  { id: 4, title: 'Reforestation Planting Day', date: '2025-07-12', location: 'Blue Ridge Forest, NC', type: 'Volunteer', seats: 200, registered: 155 },
  { id: 5, title: 'Eco-Living Conference 2025', date: '2025-08-02', location: 'Convention Center, Denver', type: 'Conference', seats: 800, registered: 443 },
];

export const FORUM_POSTS = [
  { id: 1, author: 'GreenThumb_Maya', avatar: 'M', topic: 'DIY Solar Water Heater', replies: 24, views: 890, category: 'Energy', time: '2h ago', content: 'Built one last weekend with $40 of parts! The copper coil design works amazingly well for pre-heating...' },
  { id: 2, author: 'ZeroWasteJordan', avatar: 'J', topic: 'Best compostable packaging alternatives?', replies: 31, views: 1240, category: 'Waste', time: '5h ago', content: 'Testing seaweed-based packaging for my small business. Happy to share results with the community...' },
  { id: 3, author: 'SolarSamira', avatar: 'S', topic: 'Battery storage worth it in 2025?', replies: 18, views: 567, category: 'Energy', time: '1d ago', content: 'With new LFP chemistry prices dropping, the math is finally making sense in most US states...' },
  { id: 4, author: 'BikeCommuter_Rio', avatar: 'R', topic: 'Converting to e-bike commuting', replies: 42, views: 2100, category: 'Transport', time: '2d ago', content: '6 months in, I\'ve saved $800 in fuel and lost 8 lbs. Ask me anything about the switch...' },
];

export const CHALLENGES = [
  { id: 1, title: 'Meatless Monday', icon: '🥦', points: 50, duration: 'Weekly', participants: 12400, desc: 'Skip meat every Monday for a month' },
  { id: 2, title: 'Plastic-Free Week', icon: '♻️', points: 150, duration: '7 days', participants: 8900, desc: 'Refuse all single-use plastics for 7 days' },
  { id: 3, title: 'Bike to Work', icon: '🚲', points: 200, duration: '30 days', participants: 5600, desc: 'Commute by bike or public transit daily' },
  { id: 4, title: 'Energy Fast', icon: '💡', points: 100, duration: 'Weekend', participants: 9200, desc: 'Halve your home energy use for a weekend' },
  { id: 5, title: 'Plant a Tree', icon: '🌳', points: 300, duration: 'Once', participants: 34000, desc: 'Plant and document a tree in your area' },
];

export const ADMIN_STATS = {
  users: 48290,
  articles: 312,
  events: 47,
  forumPosts: 18900,
  carbonnSaved: 1240,
  treesPlanted: 34000,
  challengesCompleted: 89400,
  monthlyGrowth: 12.4,
  activeToday: 3842,
};

export const USER_TABLE = [
  { id: 1, name: 'Maya Singh', email: 'maya@eco.com', joined: '2025-01-15', points: 2840, status: 'Active', role: 'User' },
  { id: 2, name: 'Jordan Park', email: 'jordan@eco.com', joined: '2025-02-20', points: 4120, status: 'Active', role: 'Moderator' },
  { id: 3, name: 'Samira Osei', email: 'samira@eco.com', joined: '2025-03-05', points: 1590, status: 'Active', role: 'User' },
  { id: 4, name: 'Rio Fernandez', email: 'rio@eco.com', joined: '2025-01-28', points: 3670, status: 'Active', role: 'User' },
  { id: 5, name: 'Alex Chen', email: 'alex@eco.com', joined: '2024-12-10', points: 6200, status: 'Active', role: 'Admin' },
  { id: 6, name: 'Dana Okafor', email: 'dana@eco.com', joined: '2025-04-01', points: 340, status: 'Inactive', role: 'User' },
];

export const CATEGORIES = ['All', 'Energy', 'Waste', 'Lifestyle', 'Food', 'Transport'];
