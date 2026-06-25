import resourceRepository from '../../repositories/resourceRepository.js';
import { searchYouTube } from '../providers/youtubeProvider.js';
import { discoverDocumentation } from '../providers/documentationProvider.js';
import { searchBlogs } from '../providers/blogProvider.js';
import { discoverCertifications } from '../providers/certificationProvider.js';
import { discoverPractice } from '../providers/practicePlatformProvider.js';
import { discoverCourses } from '../providers/courseProvider.js';

export class ResourceDiscoveryService {
  
  async _persistResources(resources, skillId) {
    const saved = [];
    for (const res of resources) {
      try {
        // Deduplication Check
        const existing = await resourceRepository.findByUrl(res.url);
        if (existing) continue;

        // Persist
        const created = await resourceRepository.createResource(res, skillId ? [skillId] : []);
        saved.push(created);
      } catch (err) {
        console.error(`Failed to persist resource: ${res.url}`, err.message);
      }
    }
    return saved;
  }

  async discoverAllForSkill(skillName, skillId) {
    const promises = [
      searchYouTube(skillName),
      discoverDocumentation(skillName),
      searchBlogs(skillName),
      discoverCertifications(skillName),
      discoverPractice(skillName),
      discoverCourses(skillName)
    ];

    const results = await Promise.all(promises);
    const flattened = results.flat();

    return this._persistResources(flattened, skillId);
  }

  async discoverYouTube(query, skillId) {
    const resources = await searchYouTube(query);
    return this._persistResources(resources, skillId);
  }

  async discoverBlogs(query, skillId) {
    const resources = await searchBlogs(query);
    return this._persistResources(resources, skillId);
  }

  async discoverDocs(query, skillId) {
    const resources = await discoverDocumentation(query);
    return this._persistResources(resources, skillId);
  }

  async discoverCertifications(query, skillId) {
    const resources = await discoverCertifications(query);
    return this._persistResources(resources, skillId);
  }

  async discoverPractice(query, skillId) {
    const resources = await discoverPractice(query);
    return this._persistResources(resources, skillId);
  }

  async discoverCourses(query, skillId) {
    const resources = await discoverCourses(query);
    return this._persistResources(resources, skillId);
  }
}

export default new ResourceDiscoveryService();
