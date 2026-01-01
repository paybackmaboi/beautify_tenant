// Matching service
import { calculateCompatibilityScore } from '../utils/calculations';

export const findBestMatches = (tenant, landlordPreferences, availableProperties) => {
  try {
    const matches = availableProperties.map((property) => {
      const compatibilityScore = calculateCompatibilityScore(tenant, property, landlordPreferences);
      return { ...property, compatibilityScore };
    });

    return matches.sort((a, b) => b.compatibilityScore - a.compatibilityScore);
  } catch (error) {
    console.error('Error finding best matches:', error);
    return [];
  }
};

export const getMatchRecommendations = (tenant, properties) => {
  try {
    const recommendations = properties
      .map((property) => ({
        property,
        score: calculateCompatibilityScore(tenant, property),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    return recommendations;
  } catch (error) {
    console.error('Error getting match recommendations:', error);
    return [];
  }
};
