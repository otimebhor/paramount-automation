// src/automation/schemas/automation-log.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class CardMetadata extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  userEmail: string;

  @Prop({ required: true })
  cardLastFour: string;

  @Prop({ required: true })
  cardType: string;

  @Prop({ required: true })
  expiryMonth: string;

  @Prop({ required: true })
  expiryYear: string;

  @Prop({ required: true })
  status: string; // 'success', 'failed', 'pending'

  @Prop()
  errorMessage?: string;

  @Prop({ default: Date.now })
  timestamp: Date;

  @Prop()
  createdAt: Date;
}

export const CardMetadataSchema = SchemaFactory.createForClass(CardMetadata);
