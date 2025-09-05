/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as puppeteer from 'puppeteer';

import { CardAutomationDto } from './dto/card-automation.dto';
import { CardMetadata } from './schemas/automation-log.schema';

@Injectable()
export class AutomationService {
  private readonly logger = new Logger(AutomationService.name);

  constructor(
    @InjectModel(CardMetadata.name)
    private cardMetadataModel: Model<CardMetadata>,
  ) {}

  async automateCardUpdate(
    cardData: CardAutomationDto,
    userId: string,
  ): Promise<any> {
    const browser = await puppeteer.launch({
      headless: process.env.NODE_ENV === 'production',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    let page;
    let result;

    try {
      page = await browser.newPage();

      // Set viewport and user agent
      await page.setViewport({ width: 1366, height: 768 });
      await page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      );

      this.logger.log(`Starting automation for user: ${cardData.email}`);

      // Navigate to Paramount Plus
      await this.navigateWithRetry(page, 'https://www.paramountplus.com/', 3);

      // Handle login process
      await this.loginToParamountPlus(page, cardData.email, cardData.password);

      // Navigate to account/billing section
      await this.navigateToBillingSection(page);

      // Update card information
      await this.updateCardInformation(page, cardData);

      // Log successful operation
      result = await this.logCardMetadata(
        userId,
        cardData,
        'success',
        'Card information updated successfully',
      );

      this.logger.log(
        `Automation completed successfully for user: ${cardData.email}`,
      );
    } catch (error) {
      this.logger.error(
        `Automation failed for user: ${cardData.email}`,
        error.stack,
      );

      // Log failed operation
      result = await this.logCardMetadata(
        userId,
        cardData,
        'failed',
        error.message,
      );
    } finally {
      if (page) await page.close();
      await browser.close();
    }

    return result;
  }

  private async navigateWithRetry(
    page: puppeteer.Page,
    url: string,
    maxRetries: number,
  ): Promise<void> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        await page.goto(url, {
          waitUntil: 'networkidle2',
          timeout: 30000,
        });
        return;
      } catch (error) {
        this.logger.warn(
          `Navigation attempt ${i + 1} failed: ${error.message}`,
        );
        if (i === maxRetries - 1) throw error;
        await this.sleep(2000);
      }
    }
  }

  private async loginToParamountPlus(
    page: puppeteer.Page,
    email: string,
    password: string,
  ): Promise<void> {
    // Wait for and click sign in button
    await this.waitAndClick(
      page,
      'a[href*="sign-in"], button:contains("Sign In")',
      3,
    );

    // Wait for login form and fill credentials
    await page.waitForSelector('input[type="email"], input[name="email"]', {
      timeout: 10000,
    });
    await page.type('input[type="email"], input[name="email"]', email);

    await page.waitForSelector(
      'input[type="password"], input[name="password"]',
      { timeout: 10000 },
    );
    await page.type('input[type="password"], input[name="password"]', password);

    // Click sign in button
    await this.waitAndClick(
      page,
      'button[type="submit"], button:contains("Sign In")',
      3,
    );

    // Wait for login to complete
    await page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 15000 });
  }

  private async navigateToBillingSection(page: puppeteer.Page): Promise<void> {
    // Navigate to account settings
    await this.waitAndClick(
      page,
      'a[href*="account"], button:contains("Account")',
      3,
    );

    // Navigate to billing/payment section
    await this.waitAndClick(
      page,
      'a[href*="billing"], a[href*="payment"], button:contains("Billing")',
      3,
    );
  }

  private async updateCardInformation(
    page: puppeteer.Page,
    cardData: CardAutomationDto,
  ): Promise<void> {
    // Wait for card form or edit card button
    await this.waitAndClick(
      page,
      'button:contains("Edit"), a:contains("Add Card"), button:contains("Update")',
      3,
    );

    // Fill card information
    await page.waitForSelector(
      'input[name*="card"], input[placeholder*="card"]',
      { timeout: 10000 },
    );
    await page.type(
      'input[name*="card"], input[placeholder*="card"]',
      cardData.cardNumber,
    );

    // Fill expiry month
    await page.type(
      'input[name*="month"], select[name*="month"]',
      cardData.expiryMonth,
    );

    // Fill expiry year
    await page.type(
      'input[name*="year"], select[name*="year"]',
      cardData.expiryYear,
    );

    // Fill CVV
    await page.type('input[name*="cvv"], input[name*="cvc"]', cardData.cvv);

    // Fill cardholder name
    await page.type(
      'input[name*="name"], input[placeholder*="name"]',
      cardData.cardholderName,
    );

    // Save changes
    await this.waitAndClick(
      page,
      'button[type="submit"], button:contains("Save"), button:contains("Update")',
      3,
    );

    // Wait for success confirmation
    await page.waitForSelector('.success, .confirmation, [class*="success"]', {
      timeout: 10000,
    });
  }

  private async waitAndClick(
    page: puppeteer.Page,
    selector: string,
    maxRetries: number,
  ): Promise<void> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        await page.waitForSelector(selector, { timeout: 10000 });
        await page.click(selector);
        return;
      } catch (error) {
        this.logger.warn(
          `Click attempt ${i + 1} failed for selector: ${selector}`,
        );
        if (i === maxRetries - 1) throw error;
        await this.sleep(1000);
      }
    }
  }

  private async logCardMetadata(
    userId: string,
    cardData: CardAutomationDto,
    status: string,
    message?: string,
  ): Promise<CardMetadata> {
    const cardMetadata = await this.cardMetadataModel.create({
      userId,
      userEmail: cardData.email,
      cardLastFour: cardData.cardNumber.slice(-4),
      cardType: this.getCardType(cardData.cardNumber),
      expiryMonth: cardData.expiryMonth,
      expiryYear: cardData.expiryYear,
      status,
      errorMessage: status === 'failed' ? message : undefined,
      timestamp: new Date(),
    });

    return cardMetadata;
  }

  private getCardType(cardNumber: string): string {
    const firstDigit = cardNumber.charAt(0);
    const firstTwoDigits = cardNumber.substring(0, 2);

    if (firstDigit === '4') return 'Visa';
    if (['51', '52', '53', '54', '55'].includes(firstTwoDigits))
      return 'Mastercard';
    if (['34', '37'].includes(firstTwoDigits)) return 'American Express';
    if (firstTwoDigits === '60') return 'Discover';

    return 'Unknown';
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async getCardMetadata(userId?: string) {
    const query = userId ? { userId } : {};
    const data = await this.cardMetadataModel
      .find(query)
      .sort({ createdAt: -1 })
      .exec();
    return data;
  }
}
