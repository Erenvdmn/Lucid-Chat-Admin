import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const messageSchema = new Schema({
	userId: { type: Schema.Types.ObjectId, ref: 'LucidChat_User', required: true, index: true },
	content: { type: String },
	role: { type: String, enum: ['user', 'assistant', 'tool'], required: true },
	tool_calls: { type: Schema.Types.Mixed },
	tool_call_id: { type: String },
	metadata: {
		tokenUsage: { type: Schema.Types.Mixed },
		followUpTokenUsage: { type: Schema.Types.Mixed }
	}
}, {
	timestamps: true,
	autoIndex: true,
	versionKey: false
});

messageSchema.index({ createdAt: -1 });

const Message = mongoose.model('LucidChat_Message', messageSchema);
export default Message;