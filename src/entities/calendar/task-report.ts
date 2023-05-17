import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('task_reports')
export class TaskReport {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    userId: string;

    @Column()
    contentId: string;

    @Column()
    calendarId: string;

    @Column()
    postLink: string;

    @Column()
    startDate: Date;

    @Column()
    endDate: Date;

    @Column()
    status: string;

    @Column({ default: true })
    isShared: boolean;

    @Column({ default: true })
    isActive: boolean;

    @Column({ default: false })
    isDeleted: boolean;

    @CreateDateColumn({ default: new Date().toISOString() })
    createdDate: Date;

    @UpdateDateColumn()
    updatedDate: Date;
}