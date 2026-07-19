import mongoose, { Schema, Document } from 'mongoose';

export interface IAssessment extends Document {
    title: string;
    course: mongoose.Types.ObjectId;
    type: 'MCQ' | 'Coding' | 'Descriptive';
    difficulty: 'Easy' | 'Medium' | 'Hard';
    maxScore: number;
    createdAt: Date;
    updatedAt: Date;
}

const AssessmentSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        course: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
        type: { type: String, enum: ['MCQ', 'Coding', 'Descriptive'], required: true },
        difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
        maxScore: { type: Number, required: true },
    },
    { timestamps: true }
);

export default mongoose.model<IAssessment>('Assessment', AssessmentSchema);
