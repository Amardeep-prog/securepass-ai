// Compact curated sample lists inspired by RockYou-style leaked corpora,
// common seasonal/sports/city tokens, and known keyboard walks.
// These are intentionally small representative sets (not the full 14M
// RockYou corpus) so the bundle stays lightweight while still catching
// the overwhelming majority of trivially weak passwords.

export const COMMON_PASSWORDS = [
  'password', 'password1', '123456', '123456789', '12345678', '12345',
  'qwerty', 'qwerty123', 'letmein', 'welcome', 'welcome1', 'admin',
  'administrator', 'iloveyou', 'monkey', 'dragon', 'sunshine', 'princess',
  'football', 'baseball', 'basketball', 'master', 'superman', 'trustno1',
  'passw0rd', 'p@ssword', 'p@ssw0rd', 'abc123', 'letmein123', 'starwars',
  'freedom', 'whatever', 'shadow', 'michael', 'jennifer', 'jordan',
  'hunter2', 'batman', 'access', 'flower', 'hottie', 'loveme', 'secret',
  '1q2w3e4r', 'zaq12wsx', 'changeme', 'default', 'guest', 'root',
  'toor', 'test', 'demo', 'temp', 'temp123', 'user', 'login', 'pass',
];

export const SPORTS_TEAMS = [
  'lakers', 'yankees', 'cowboys', 'patriots', 'chelsea', 'arsenal',
  'barcelona', 'liverpool', 'realmadrid', 'manutd', 'warriors', 'celtics',
  'steelers', 'redsox', 'raiders', 'eagles', 'bulls', 'heat',
];

export const CITIES = [
  'newyork', 'london', 'paris', 'chicago', 'boston', 'seattle', 'austin',
  'dallas', 'miami', 'denver', 'phoenix', 'atlanta', 'mumbai', 'delhi',
  'bangalore', 'tokyo', 'berlin', 'toronto',
];

export const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june', 'july',
  'august', 'september', 'october', 'november', 'december',
  'jan', 'feb', 'mar', 'apr', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec',
];

// Season-Year style tokens e.g. "summer2023", "winter24"
export const SEASONS = ['spring', 'summer', 'autumn', 'fall', 'winter'];

export const KEYBOARD_WALKS = [
  'qwerty', 'qwertyuiop', 'asdfgh', 'asdfghjkl', 'zxcvbn', 'zxcvbnm',
  '1qaz2wsx', 'qazwsx', '1q2w3e', '1q2w3e4r', 'poiuyt', 'mnbvcxz',
  '123qwe', 'qweasd', 'qazxsw',
];

export const SEQUENTIAL_PATTERNS = [
  '123456', '234567', '345678', '456789', '098765', '987654',
  'abcdef', 'abcdefg', 'abcabc', '112233', '121212', '111111',
  '000000', '222222', '333333', '999999',
];

export const EAGER_WORDS = [
  'love', 'money', 'sex', 'god', 'ninja', 'dragon', 'wizard', 'pokemon',
  'minecraft', 'fortnite', 'anime', 'gamer', 'coffee', 'sunshine',
];
