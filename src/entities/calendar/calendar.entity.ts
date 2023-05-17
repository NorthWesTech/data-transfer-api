import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity('calendars')
export class Calendar {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  employeeId: string;

  @Column()
  userId: string;

  @Column()
  contentId: string;

  @Column()
  title: string;

  @Column()
  summary: string;

  @Column()
  description: string;

  @Column()
  taskType: string;

  @Column()
  socialMediaType: string;

  @Column()
  status: string;

  //Paylasim yapilmamasinin sebebi
  @Column()
  reason: string;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column({ default: true })
  isApproved: boolean;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @Column({ default: new Date().toISOString() })
  createdDate: Date;

  @Column()
  updatedDate: Date;
}
