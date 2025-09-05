import { Test, TestingModule } from '@nestjs/testing';
import { AutomationService } from './automation-log.service';

describe('AutomationLogService', () => {
  let service: AutomationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AutomationService],
    }).compile();

    service = module.get<AutomationService>(AutomationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
