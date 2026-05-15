import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('last_activities_count', { schema: 'security_production' })
export class LastActivitiesCount extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id', unsigned: true })
  id: string;
  @Column({ type: 'bigint', name: 'count', unsigned: true })
  count: number;
  @Column('datetime', { name: 'createdAt' })
  createdAt: Date;
}
