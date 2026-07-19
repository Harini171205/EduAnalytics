import mongoose, { Schema, Document } from 'mongoose';

export interface IMark extends Document {
    student: mongoose.Types.ObjectId;
    subject: string;
    mark_type: 'internal' | 'assignment' | 'semester';
    score: number;
    max_score: number;
    semester: number;
}

const MarkSchema: Schema = new Schema({
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    subject: { type: String, required: true },
    mark_type: { type: String, enum: ['internal', 'assignment', 'semester'], required: true },
    score: { type: Number, required: true },
    max_score: { type: Number, default: 100 },
    semester: { type: Number, default: 1 },
}, { timestamps: true });

export default mongoose.model<IMark>('Mark', MarkSchema);
