import { Type } from 'class-transformer';
import {
    IsArray,
    IsBoolean,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    ValidateNested,
    Min,
} from 'class-validator';

class CreatePackageInclusionDto {
    @IsString()
    @IsNotEmpty()
    description: string;

    @IsBoolean()
    isIncluded: boolean;
}

class CreateItineraryDayDto {
    @IsNumber()
    @Min(1)
    dayNumber: number;

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;
}

export class CreatePackageDto {
    @IsString()
    @IsNotEmpty()
    slug: string;

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsNumber()
    @Min(0)
    price: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    originalPrice?: number;

    @IsNumber()
    @Min(1)
    maxPeople: number;

    @IsString()
    @IsNotEmpty()
    difficulty: string;

    @IsString()
    @IsNotEmpty()
    heroImage: string;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreatePackageInclusionDto)
    inclusions: CreatePackageInclusionDto[];

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateItineraryDayDto)
    itinerary: CreateItineraryDayDto[];
}
