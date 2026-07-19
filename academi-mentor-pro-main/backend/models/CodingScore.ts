import mongoose, { Schema, Document } from 'mongoose';

export interface ICodingScore extends Document {
    student: mongoose.Types.ObjectId;
    title: string;
    score: number;
    max_score: number;
    language: string;
    takenAt: Date;
}

const CodingScoreSchema: Schema = new Schema({
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    title: { type: String, required: true },
    score: { type: Number, required: true },
    max_score: { type: Number, default: 100 },
    language: { type: String, default: 'Python' },
    takenAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model<ICodingScore>('CodingScore', CodingScoreSchema);
