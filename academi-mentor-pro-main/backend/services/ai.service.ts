import Recommendation from '../models/Recommendation';
import Student from '../models/Student';
import Result from '../models/Result';

/**
 * Mock Advanced AI Service predicting student risk and assigning recommendations
 */
export const predictStudentRisk = async (studentId: string) => {
    const results = await Result.find({ student: studentId }).sort({ takenAt: -1 }).limit(5);

    if (results.length === 0) return { riskLevel: 'Medium', confidence: 0.5 };

    const averageScore = results.reduce((acc, curr) => acc + curr.score, 0) / results.length;

    let riskLevel = 'Low';
    if (averageScore < 50) riskLevel = 'High';
    else if (averageScore < 70) riskLevel = 'Medium';

    // Update the student model directly
    await Student.findOneAndUpdate({ user: studentId }, { riskLevel });

    return { riskLevel, averageScore, confidence: 0.89 };
};

export const generateLearningRecommendations = async (studentId: string) => {
    // Generate an AI recommendation based on low performance
    const newRecommendation = new Recommendation({
        student: studentId,
        topic: 'Advanced Data Structures Recovery',
        resourceLink: 'https://learning-resources.edu/dsa-advanced',
        rationale: 'AI detected consecutive low scores in advanced algorithmic thinking. Prioritize these modules.',
        aiConfidenceScore: 0.92,
        status: 'Pending'
    });

    await newRecommendation.save();
    return newRecommendation;
};
