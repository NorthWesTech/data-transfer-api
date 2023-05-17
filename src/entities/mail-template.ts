import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

@Entity('mail_templates')
export class MailTemplate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  type: string;

  @Column()
  name: string;

  @Column()
  content: string;

  @Column()
  languageCode: string;

  @Column()
  fromMail: string;

  @Column()
  subject: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @CreateDateColumn({ default: new Date().toISOString() })
  createdDate: Date;

  @Column()
  createdBy: string;

  @CreateDateColumn({ default: new Date().toISOString() })
  updatedDate: Date;

  @Column()
  updatedBy: string;

  @Column()
  projectId: string;

  @Column()
  companyId: string;
}
