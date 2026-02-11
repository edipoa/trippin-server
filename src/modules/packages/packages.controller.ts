import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PackagesService } from './packages.service';
import { CreatePackageDto } from './dto/create-package.dto';
import { Package } from './entities/package.entity';

@Controller('packages')
export class PackagesController {
    constructor(private readonly packagesService: PackagesService) { }

    @Post()
    create(@Body() createPackageDto: CreatePackageDto): Promise<Package> {
        return this.packagesService.create(createPackageDto);
    }

    @Get()
    findAll(): Promise<Package[]> {
        return this.packagesService.findAll();
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string): Promise<Package> {
        return this.packagesService.findBySlug(slug);
    }
}
