import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Package } from './entities/package.entity';
import { CreatePackageDto } from './dto/create-package.dto';

@Injectable()
export class PackagesService {
    constructor(
        @InjectRepository(Package)
        private readonly packagesRepository: Repository<Package>,
    ) { }

    async create(createPackageDto: CreatePackageDto): Promise<Package> {
        const newPackage = this.packagesRepository.create(createPackageDto);
        return this.packagesRepository.save(newPackage);
    }

    async findAll(): Promise<Package[]> {
        return this.packagesRepository.find();
    }

    async findBySlug(slug: string): Promise<Package> {
        const pkg = await this.packagesRepository.findOne({
            where: { slug },
            relations: {
                inclusions: true,
                itinerary: true,
            },
            order: {
                itinerary: {
                    dayNumber: 'ASC',
                },
            },
        });

        if (!pkg) {
            throw new NotFoundException(`Package with slug "${slug}" not found`);
        }

        return pkg;
    }
}
