import mongoose, { Schema, Document } from 'mongoose';

export interface IFaculty extends Document {
    user: mongoose.Types.ObjectId;
    employeeId: string;
    department: string;
    assignedCourses: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const FacultySchema: Schema = new Schema(
    {
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
        employeeId: { type: String, required: true, unique: true },
        department: { type: String, required: true },
        assignedCourses: [{ type: Schema.Types.ObjectId, ref: 'Course' }],
    },
    { timestamps: true }
);

export default mongoose.model<IFaculty>('Faculty', FacultySchema);
