import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('usuario')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 255 })
  nome_completo: string;

  @Column({ type: 'varchar', length: 100 })
  nome_escala: string;

  @Column({ type: 'varchar', length: 6 })
  rg: string;

  @Column({ type: 'varchar', length: 8 })
  id_funcional: string;

  @Column({ type: 'varchar', length: 100 })
  lotacao: string;

  @Column({ type: 'varchar', length: 50 })
  grau_hierarquico: string;
}