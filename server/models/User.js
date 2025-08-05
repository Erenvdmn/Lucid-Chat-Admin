import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const userSchema = new Schema({
	deviceId: { type: String, required: true, unique: true, index: true },
	attributes: { type: Object, default: {} },
	birthData: {
		birthDate: { type: String },
		birthTime: { type: String },
		birthDateUtc: { type: String },
		birthPlace: {
			place: { type: String },
			raw: { type: Schema.Types.Mixed },
			latitude: { type: Number },
			longitude: { type: Number },
		},
		timezone: { type: Schema.Types.Mixed },
	},
	natalChart: { type: Schema.Types.Mixed },
}, { timestamps: true, autoIndex: true, versionKey: false });

const User = mongoose.model('LucidChat_User', userSchema);
export default User;