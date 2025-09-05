import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CardAutomationDto {
  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'User email for Paramount Plus login',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    example: 'password123',
    description: 'User password for Paramount Plus',
  })
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiProperty({
    example: '4532015112830366',
    description: 'Credit card number',
  })
  @IsString()
  @IsNotEmpty()
  cardNumber: string;

  @ApiProperty({
    example: '12',
    description: 'Card expiry month (MM)',
  })
  @IsString()
  @IsNotEmpty()
  expiryMonth: string;

  @ApiProperty({
    example: '2025',
    description: 'Card expiry year (YYYY)',
  })
  @IsString()
  @IsNotEmpty()
  expiryYear: string;

  @ApiProperty({
    example: '123',
    description: 'Card CVV/CVC',
  })
  @IsString()
  @IsNotEmpty()
  cvv: string;

  @ApiProperty({
    example: 'John Doe',
    description: 'Cardholder name',
  })
  @IsString()
  @IsNotEmpty()
  cardholderName: string;
}
