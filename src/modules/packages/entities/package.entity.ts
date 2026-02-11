import { Entity, Column, OneToMany } from 'typeorm';
import { AbstractEntity } from '../../../common/entities/abstract.entity';
import { PackageInclusion } from './package-inclusion.entity';
import { ItineraryDay } from './itinerary-day.entity';

@Entity('packages')
export class Package extends AbstractEntity {
    @Column({ unique: true })
    slug: string;

    @Column()
    title: string;

    @Column('text')
    description: string;

    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @Column('decimal', { precision: 10, scale: 2, nullable: true })
    originalPrice: number;

    @Column('int')
    maxPeople: number;

    @Column()
    difficulty: string;

    @Column()
    heroImage: string;

    @OneToMany(() => PackageInclusion, (inclusion) => inclusion.package, {
        cascade: true,
    })
    inclusions: PackageInclusion[];

    @OneToMany(() => ItineraryDay, (day) => day.package, {
        cascade: true,
    })
    itinerary: ItineraryDay[];
}
