import mongoose, { Schema, Document } from 'mongoose';

export interface IRecommendation extends Document {
    student: mongoose.Types.ObjectId;
    topic: string;
    resourceLink: string;
    rationale: string;
    aiConfidenceScore: number;
    status: 'Pending' | 'In Progress' | 'Completed';
    createdAt: Date;
    updatedAt: Date;
}

const RecommendationSchema: Schema = new Schema(
    {
        student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
        topic: { type: String, required: true },
        resourceLink: { type: String, required: true },
        rationale: { type: String, required: true },
        aiConfidenceScore: { type: Number, min: 0, max: 1, required: true },
        status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' },
    },
    { timestamps: true }
);

export default mongoose.model<IRecommendation>('Recommendation', RecommendationSchema);
