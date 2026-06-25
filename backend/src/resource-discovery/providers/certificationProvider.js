import { certificationNormalizer } from '../normalizers/certificationNormalizer.js';

const officialCerts = [
  { provider: 'AWS', url: 'https://aws.amazon.com/certification/', keywords: ['aws', 'cloud'] },
  { provider: 'Azure', url: 'https://learn.microsoft.com/en-us/credentials/certifications/', keywords: ['azure', 'microsoft', 'cloud'] },
  { provider: 'Google Cloud', url: 'https://cloud.google.com/learn/certification', keywords: ['gcp', 'google', 'cloud'] },
  { provider: 'Databricks', url: 'https://www.databricks.com/learn/certification', keywords: ['databricks', 'data', 'spark'] },
  { provider: 'Snowflake', url: 'https://www.snowflake.com/en/learn/certification/', keywords: ['snowflake', 'data', 'warehouse'] }
];

export const discoverCertifications = async (query) => {
  const results = [];
  const queryLower = query.toLowerCase();

  for (const cert of officialCerts) {
    if (cert.keywords.some(k => queryLower.includes(k))) {
      results.push(certificationNormalizer({
        title: `${cert.provider} Official Certifications`,
        provider: cert.provider,
        url: cert.url,
        isFree: false
      }));
    }
  }

  return results;
};
