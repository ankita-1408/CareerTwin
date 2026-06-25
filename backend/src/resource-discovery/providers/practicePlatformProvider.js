import { practicePlatformNormalizer } from '../normalizers/practicePlatformNormalizer.js';

const practiceSites = [
  { provider: 'LeetCode', url: (q) => `https://leetcode.com/problemset/all/?search=${encodeURIComponent(q)}` },
  { provider: 'HackerRank', url: (q) => `https://www.hackerrank.com/domains/tutorials/${encodeURIComponent(q)}` },
  { provider: 'Kaggle', url: (q) => `https://www.kaggle.com/search?q=${encodeURIComponent(q)}` },
  { provider: 'DataCamp', url: (q) => `https://www.datacamp.com/search?q=${encodeURIComponent(q)}` }
];

export const discoverPractice = async (query) => {
  const results = [];
  
  for (const site of practiceSites) {
    results.push(practicePlatformNormalizer({
      title: `${query} Practice on ${site.provider}`,
      provider: site.provider,
      url: site.url(query)
    }));
  }

  return results;
};
