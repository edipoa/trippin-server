import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PackagesService } from './packages.service';
import { PackagesController } from './packages.controller';
import { Package } from './entities/package.entity';
import { PackageInclusion } from './entities/package-inclusion.entity';
import { ItineraryDay } from './entities/itinerary-day.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Package, PackageInclusion, ItineraryDay])],
    controllers: [PackagesController],
    providers: [PackagesService],
})
export class PackagesModule { }
