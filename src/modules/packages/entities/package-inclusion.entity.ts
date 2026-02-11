import { Entity, Column, ManyToOne } from 'typeorm';
import { AbstractEntity } from '../../../common/entities/abstract.entity';
import { Package } from './package.entity';

@Entity('package_inclusions')
export class PackageInclusion extends AbstractEntity {
    @Column()
    description: string;

    @Column()
    isIncluded: boolean;

    @ManyToOne(() => Package, (pkg) => pkg.inclusions, { onDelete: 'CASCADE' })
    package: Package;
}
