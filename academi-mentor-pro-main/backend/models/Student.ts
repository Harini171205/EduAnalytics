import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
    user: mongoose.Types.ObjectId;
    register_number: string;
    department: string;
    year: number;
    semester: number;
    previous_gpa: number;
    backlogs: number;
    study_hours: number;
    participation: number;
    credits_earned: number;
    totalPoints: number;
    riskLevel: 'Low' | 'Medium' | 'High';
    createdAt: Date;
    updatedAt: Date;
}

const StudentSchema: Schema = new Schema(
    {
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
        register_number: { type: String, required: true, unique: true },
        department: { type: String, required: true },
        year: { type: Number, required: true, default: 1 },
        semester: { type: Number, required: true, default: 1 },
        previous_gpa: { type: Number, default: 0 },
        backlogs: { type: Number, default: 0 },
        study_hours: { type: Number, default: 0 },
        participation: { type: Number, default: 50 },
        credits_earned: { type: Number, default: 0 },
        totalPoints: { type: Number, default: 0 },
        riskLevel: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Low' },
    },
    { timestamps: true }
);

export default mongoose.model<IStudent>('Student', StudentSchema);
