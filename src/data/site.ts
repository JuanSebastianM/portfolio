/** Single source for the canonical site URL. Keep astro.config.mjs in sync if this moves. */
export const siteUrl = 'https://jmendozaperez.dev';

export const identity = {
  name: 'Juan Sebastián Mendoza',
  givenName: 'Juan Sebastián',
  familyName: 'Mendoza',
  role: 'Senior Software Engineer at GoDaddy',
  /** Browser tab and share title. No employer name, per Juan. */
  titleRole: 'Software Engineer',
  location: 'Colombia',
  githubUser: 'JuanSebastianM',
  email: 'hello@jmendozaperez.dev',
  github: 'https://github.com/JuanSebastianM',
  twitter: 'https://twitter.com/JuanMendozaDev',
  twitterHandle: '@JuanMendozaDev',
  linkedin: 'https://www.linkedin.com/in/juan-sebastian-mendoza-perez',
  /** Verbatim GitHub profile bio, snapshot 2026-10-28. */
  githubBio: 'Software Developer specialized in Front End | TypeScript, React, AWS.',
  headline: 'Senior Software Engineer at GoDaddy.',
  /** Shown on its own line under the headline. */
  tagline: 'I build AI products people can trust.',
  description:
    'Juan Sebastián Mendoza is a senior software engineer at GoDaddy in Colombia who builds AI features end to end, from the interface to the evals. React, TypeScript, Node.js, and AWS.',
} as const;
