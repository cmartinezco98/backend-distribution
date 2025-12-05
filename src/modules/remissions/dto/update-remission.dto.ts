import { PartialType } from '@nestjs/mapped-types';
import { CreateRemissionDto } from './create-remission.dto';

export class UpdateRemissionDto extends PartialType(CreateRemissionDto) {}
