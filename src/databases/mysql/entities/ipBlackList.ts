import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('ip_black_list', { schema: 'security_production' })
export class IpBlackList extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id', unsigned: true })
  id: string;
  @Column('varchar', { name: 'ip' })
  ip: string;
  @Column('bigint', { name: 'user_id' })
  userId: string;
  @Column('datetime', { name: 'created_at' })
  createdAt: Date;
}
