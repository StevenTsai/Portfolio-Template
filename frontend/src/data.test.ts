import { describe, it, expect } from 'vitest';
import {
  statsData,
  heroStats,
  certificatesData,
  skillCategories,
  projectsData,
} from './data';

describe('data.ts exports', () => {
  describe('statsData', () => {
    it('exports an array of stats', () => {
      expect(Array.isArray(statsData)).toBe(true);
      expect(statsData.length).toBeGreaterThan(0);
    });

    it('each stat has required fields', () => {
      statsData.forEach((stat) => {
        expect(stat).toHaveProperty('id');
        expect(stat).toHaveProperty('label');
        expect(stat).toHaveProperty('value');
        expect(stat).toHaveProperty('suffix');
        expect(typeof stat.id).toBe('string');
        expect(typeof stat.label).toBe('string');
        expect(typeof stat.value).toBe('number');
        expect(typeof stat.suffix).toBe('string');
      });
    });
  });

  describe('heroStats', () => {
    it('exports an array of hero stats', () => {
      expect(Array.isArray(heroStats)).toBe(true);
      expect(heroStats.length).toBeGreaterThan(0);
    });

    it('each hero stat has required fields', () => {
      heroStats.forEach((stat) => {
        expect(stat).toHaveProperty('id');
        expect(stat).toHaveProperty('label');
        expect(stat).toHaveProperty('value');
        expect(stat).toHaveProperty('suffix');
      });
    });
  });

  describe('certificatesData', () => {
    it('exports an array of certificates', () => {
      expect(Array.isArray(certificatesData)).toBe(true);
      expect(certificatesData.length).toBeGreaterThan(0);
    });

    it('each certificate has required fields', () => {
      certificatesData.forEach((cert) => {
        expect(cert).toHaveProperty('id');
        expect(cert).toHaveProperty('title');
        expect(cert).toHaveProperty('issuer');
        expect(cert).toHaveProperty('date');
        expect(cert).toHaveProperty('imageUrl');
      });
    });
  });

  describe('skillCategories', () => {
    it('exports an array of skill categories', () => {
      expect(Array.isArray(skillCategories)).toBe(true);
      expect(skillCategories.length).toBeGreaterThan(0);
    });

    it('each skill category has required fields', () => {
      skillCategories.forEach((category) => {
        expect(category).toHaveProperty('id');
        expect(category).toHaveProperty('name');
        expect(category).toHaveProperty('icon');
        expect(category).toHaveProperty('description');
        expect(category).toHaveProperty('skills');
        expect(category).toHaveProperty('tags');
        expect(Array.isArray(category.skills)).toBe(true);
        expect(Array.isArray(category.tags)).toBe(true);
      });
    });

    it('each skill has name and percentage', () => {
      skillCategories.forEach((category) => {
        category.skills.forEach((skill) => {
          expect(skill).toHaveProperty('name');
          expect(skill).toHaveProperty('percentage');
          expect(typeof skill.percentage).toBe('number');
          expect(skill.percentage).toBeGreaterThanOrEqual(0);
          expect(skill.percentage).toBeLessThanOrEqual(100);
        });
      });
    });
  });

  describe('projectsData', () => {
    it('exports an array of projects', () => {
      expect(Array.isArray(projectsData)).toBe(true);
      expect(projectsData.length).toBeGreaterThan(0);
    });

    it('each project has required fields', () => {
      projectsData.forEach((project) => {
        expect(project).toHaveProperty('id');
        expect(project).toHaveProperty('title');
        expect(project).toHaveProperty('subtitle');
        expect(project).toHaveProperty('category');
        expect(project).toHaveProperty('tags');
        expect(project).toHaveProperty('description');
        expect(project).toHaveProperty('achievements');
        expect(project).toHaveProperty('metrics');
        expect(project).toHaveProperty('imageUrl');
      });
    });

    it('project categories are valid', () => {
      const validCategories = ['healthcare', 'ai', 'saas'];
      projectsData.forEach((project) => {
        expect(validCategories).toContain(project.category);
      });
    });

    it('each project has achievements and metrics', () => {
      projectsData.forEach((project) => {
        expect(Array.isArray(project.achievements)).toBe(true);
        expect(project.achievements.length).toBeGreaterThan(0);
        expect(Array.isArray(project.metrics)).toBe(true);
        expect(project.metrics.length).toBeGreaterThan(0);
      });
    });
  });
});
