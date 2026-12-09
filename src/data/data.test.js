import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { certifications, interests, languages } from './extras.js';
import { journey } from './journey.js';
import { contact, navSections, profile, stats } from './profile.js';
import { projectCategories, projects } from './projects.js';
import { marqueeItems, skillGroups } from './skills.js';

const publicFile = (src) => join('public', src);

describe('projects', () => {
  it('lists the six projects in display order with unique ids', () => {
    expect(projects.map((p) => p.id)).toEqual([
      'algolus',
      'skillup',
      'brain-lift',
      'chathub',
      'realtime-messaging',
      'elite-birds',
    ]);
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  });

  it('puts every project in a known category', () => {
    const ids = projectCategories.map((c) => c.id).filter((id) => id !== 'all');
    expect(ids).toEqual(['professional', 'academic', 'personal']);
    for (const p of projects) expect(ids).toContain(p.category);
  });

  it('gives every project enough content for its card and detail view', () => {
    for (const p of projects) {
      expect(p.title, p.id).toBeTruthy();
      expect(p.subtitle, p.id).toBeTruthy();
      expect(p.summary, p.id).toBeTruthy();
      expect(p.description, p.id).toBeTruthy();
      expect(p.features.length, p.id).toBeGreaterThanOrEqual(3);
      expect(p.technologies.length, p.id).toBeGreaterThanOrEqual(3);
      expect(p.images.length, p.id).toBeGreaterThanOrEqual(1);
    }
  });

  it('only references screenshots that exist in public/', () => {
    for (const p of projects) {
      for (const img of p.images) {
        expect(existsSync(publicFile(img.src)), `${p.id}: ${img.src}`).toBe(true);
        expect(img.label, `${p.id}: ${img.src}`).toBeTruthy();
      }
    }
  });

  it('only links to real https URLs', () => {
    for (const p of projects) {
      for (const url of Object.values(p.links)) expect(url, p.id).toMatch(/^https:\/\//);
    }
  });

  it('shows Brain Lift as it is live today', () => {
    const brain = projects.find((p) => p.id === 'brain-lift');
    expect(brain.stats.map((s) => s.value)).toEqual(['8', '140', '346', '414']);
    expect(brain.links.live).toBe('https://brain-lift.vercel.app/');
    expect(brain.images.every((img) => img.src.startsWith('/images/brainlift-'))).toBe(true);
  });
});

describe('cv facts', () => {
  it('groups skills like the CV', () => {
    expect(skillGroups.map((g) => g.id)).toEqual([
      'languages',
      'frontend',
      'backend',
      'architecture',
      'data',
      'tools',
    ]);
    expect(marqueeItems).toContain('API Platform');
    expect(marqueeItems).toContain('RabbitMQ');
  });

  it('starts the journey with the Algolus internship', () => {
    expect(journey[0]).toMatchObject({ kind: 'work', org: 'Algolus Agency', period: 'Jul – Sep 2026' });
    expect(journey[0].points.length).toBeGreaterThanOrEqual(5);
  });

  it('lists education with the CV dates', () => {
    const education = journey.filter((j) => j.kind === 'education');
    expect(education.map((j) => j.period)).toEqual(['2024 – present', '2022 – 2024', '2022']);
    expect(education.slice(0, 2).every((j) => j.org === 'EHEIM Oujda')).toBe(true);
  });

  it('uses the CV language levels', () => {
    expect(languages.map((l) => l.level)).toEqual(['Native', 'Fluent', 'B1']);
    expect(interests).toHaveLength(3);
    expect(certifications.length).toBeGreaterThanOrEqual(1);
  });

  it('points to files that exist and to the CV contact details', () => {
    expect(existsSync(publicFile(profile.cv))).toBe(true);
    expect(existsSync(publicFile(profile.photo))).toBe(true);
    expect(contact.email).toBe('yassineamrani.dev@gmail.com');
    expect(contact.phoneHref).toBe('tel:+212762762846');
    expect(profile.school).toBe('EHEIM Oujda');
  });

  it('defines the menu sections and hero stats', () => {
    expect(navSections.map((s) => s.id)).toEqual(['about', 'journey', 'skills', 'projects', 'contact']);
    expect(stats.every((s) => typeof s.value === 'number')).toBe(true);
  });
});
