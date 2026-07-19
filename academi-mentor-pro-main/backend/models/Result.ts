import mongoose, { Schema, Document } from 'mongoose';

export interface IResult extends Document {
    student: mongoose.Types.ObjectId;
    assessment: mongoose.Types.ObjectId;
    score: number;
    feedback: string;
    riskFlag: boolean;
    takenAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

const ResultSchema: Schema = new Schema(
    {
        student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
        assessment: { type: Schema.Types.ObjectId, ref: 'Assessment', required: true },
        score: { type: Number, required: true },
        feedback: { type: String },
        riskFlag: { type: Boolean, default: false },
        takenAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export default mongoose.model<IResult>('Result', ResultSchema);
