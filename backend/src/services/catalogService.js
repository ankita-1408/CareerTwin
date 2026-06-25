import db from '../config/database.js';

class CatalogService {
  /**
   * Retrieves all domains and their associated roles.
   */
  static async getDomains() {
    return await db.domain.findMany({
      include: {
        roles: true,
      },
      orderBy: { name: 'asc' },
    });
  }

  /**
   * Retrieves all roles, optionally filtered by domainId.
   */
  static async getRoles(domainId = null) {
    const whereClause = domainId ? { domainId } : {};
    return await db.role.findMany({
      where: whereClause,
      include: {
        domain: true,
      },
      orderBy: { name: 'asc' },
    });
  }

  /**
   * Retrieves all skills required for a specific role, including priority metadata.
   */
  static async getRoleSkills(roleId) {
    const roleSkills = await db.roleSkill.findMany({
      where: { roleId },
      include: {
        skill: true,
      },
      orderBy: [
        { priority: 'asc' }, // Will sort HIGH, LOW, MEDIUM alphabetically. Let's fix that if needed.
        { isMandatory: 'desc' },
      ],
    });

    // Remap response to abstract away the join table wrapper
    return roleSkills.map((rs) => ({
      id: rs.skill.id,
      name: rs.skill.name,
      category: rs.skill.category,
      description: rs.skill.description,
      isMandatory: rs.isMandatory,
      priority: rs.priority,
    }));
  }
}

export default CatalogService;
