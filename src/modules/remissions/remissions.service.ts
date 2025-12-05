import { Injectable } from '@nestjs/common';
import { CreateRemissionDto } from './dto/create-remission.dto';
import { UpdateRemissionDto } from './dto/update-remission.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Remission } from './entities/remission.entity';
import { Repository } from 'typeorm';
import { UpdateResult } from 'typeorm/browser';

@Injectable()
export class RemissionsService {

constructor(
  @InjectRepository(Remission)
  private readonly remissionRepository: Repository<Remission>) {}

  create(createRemissionDto: CreateRemissionDto) {
    return 'This action adds a new remission';
  }

  findAll() {
    return `This action returns all remissions`;
  }

  async findOne(codeRemission: number):Promise<UpdateResult> {
    const resSaveRepository = await this.remissionRepository.update({pk_remission:`${codeRemission}`}, {status:true});
    return resSaveRepository;
  }

  update(id: number, UpdateRemissionDto: UpdateRemissionDto) {
    return `This action updates a #${id} remission`;
  }

  remove(id: number) {
    return `This action removes a #${id} remission`;
  }
}
