import mongoose, { Schema, Document } from 'mongoose';

export interface IMcqScore extends Document {
    student: mongoose.Types.ObjectId;
    title: string;
    score: number;
    max_score: number;
    topic: string;
    takenAt: Date;
}

const McqScoreSchema: Schema = new Schema({
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    title: { type: String, required: true },
    score: { type: Number, required: true },
    max_score: { type: Number, default: 20 },
    topic: { type: String, default: 'General' },
    takenAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model<IMcqScore>('McqScore', McqScoreSchema);
