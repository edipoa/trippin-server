import { Entity, Column, ManyToOne } from 'typeorm';
import { AbstractEntity } from '../../../common/entities/abstract.entity';
import { Package } from './package.entity';

@Entity('itinerary_days')
export class ItineraryDay extends AbstractEntity {
    @Column('int')
    dayNumber: number;

    @Column()
    title: string;

    @Column('text')
    description: string;

    @ManyToOne(() => Package, (pkg) => pkg.itinerary, { onDelete: 'CASCADE' })
    package: Package;
}
