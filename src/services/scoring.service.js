// Scoring service
import { calculateCreditScore, calculateIncomeScore, calculateRentalHistoryScore } from '../utils/calculations';

export const calculateTenantScore = (tenantData) => {
  try {
    const creditScore = calculateCreditScore(tenantData.creditHistory);
    const incomeScore = calculateIncomeScore(tenantData.income, tenantData.rent);
    const rentalHistoryScore = calculateRentalHistoryScore(tenantData.rentalHistory);

    const totalScore = Math.round((creditScore + incomeScore + rentalHistoryScore) / 3);
    return totalScore;
  } catch (error) {
    console.error('Error calculating tenant score:', error);
    return 0;
  }
};

export const getScoreBreakdown = (tenantData) => {
  try {
    const creditScore = calculateCreditScore(tenantData.creditHistory);
    const incomeScore = calculateIncomeScore(tenantData.income, tenantData.rent);
    const rentalHistoryScore = calculateRentalHistoryScore(tenantData.rentalHistory);

    return {
      creditScore,
      incomeScore,
      rentalHistoryScore,
      totalScore: Math.round((creditScore + incomeScore + rentalHistoryScore) / 3),
    };
  } catch (error) {
    console.error('Error getting score breakdown:', error);
    return null;
  }
};
