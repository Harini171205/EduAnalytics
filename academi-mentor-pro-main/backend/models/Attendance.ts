import mongoose, { Schema, Document } from 'mongoose';

export interface IAttendance extends Document {
    student: mongoose.Types.ObjectId;
    subject: string;
    percentage: number;
    totalClasses: number;
    attended: number;
    semester: number;
}

const AttendanceSchema: Schema = new Schema({
    student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    subject: { type: String, required: true },
    percentage: { type: Number, required: true },
    totalClasses: { type: Number, default: 60 },
    attended: { type: Number, default: 0 },
    semester: { type: Number, default: 1 },
}, { timestamps: true });

export default mongoose.model<IAttendance>('Attendance', AttendanceSchema);
