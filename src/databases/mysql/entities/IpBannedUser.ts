import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('ip_banned_user', { schema: 'security_production' })
export class IpBannedUser extends BaseEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id', unsigned: true })
  id: string;

  @Column('bigint', { name: 'userId', unique: true })
  userId: string;
  @Column('varchar', { name: 'user_ip', length: 255 })
  userIp: string;

  @Column('varchar', { name: 'uid', length: 255 })
  uid: string;

  @Column('varchar', { name: 'email', length: 255 })
  email: string;
  @Column('tinyint', { name: 'isBanned', default: 0 })
  isBanned: string;
  @Column('datetime', { name: 'createdAt' })
  createdAt: Date;
}
