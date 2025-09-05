import { Test, TestingModule } from '@nestjs/testing';
import { AutomationLogController } from './automation-log.controller';
import { AutomationLogService } from './automation-log.service';

describe('AutomationLogController', () => {
  let controller: AutomationLogController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AutomationLogController],
      providers: [AutomationLogService],
    }).compile();

    controller = module.get<AutomationLogController>(AutomationLogController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
