import { Module } from '@nestjs/common';
import { AutomationService } from './automation-log.service';
import { AutomationController } from './automation-log.controller';
import { MongooseModule } from '@nestjs/mongoose';
import {
  CardMetadata,
  CardMetadataSchema,
} from './schemas/automation-log.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CardMetadata.name, schema: CardMetadataSchema },
    ]),
  ],
  controllers: [AutomationController],
  providers: [AutomationService],
})
export class AutomationLogModule {}
