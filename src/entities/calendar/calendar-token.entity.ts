import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity('calendar_tokens')
export class CalendarToken {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  account: string;

  @Column()
  token: string;

  @Column()
  refreshtoken: string;

  @Column()
  expires: Date
}
