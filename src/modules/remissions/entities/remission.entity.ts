import { Column, Entity, PrimaryColumn } from "typeorm";
@Entity('remissions')
export class Remission {

    @PrimaryColumn({type: 'varchar', length: 12})
    pk_remission: string;

    @Column({type: 'boolean', default: false})
    status: boolean;

}
