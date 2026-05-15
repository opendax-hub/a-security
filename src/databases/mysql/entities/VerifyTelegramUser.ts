import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, BaseEntity } from "typeorm";

@Entity("verify_telegram_user")
export class VerifyTelegramUser extends BaseEntity {
    @PrimaryGeneratedColumn("increment", { type: "bigint", unsigned: true })
    id: number;

    @Column({ name: "tele_chat_id", type: "varchar", length: 255, nullable: true })
    teleChatId: string;

    @Column({ name: "tele_username", type: "varchar", length: 255, nullable: true })
    teleUserName: string;

    @Column({ type: "varchar", length: 255, nullable: true })
    email: string;

    @Column({ type: "varchar", length: 255, nullable: true })
    country: string;

    @CreateDateColumn({ name:'created_at', type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
    updatedAt: Date;
}