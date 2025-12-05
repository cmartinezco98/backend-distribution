import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RemissionsService } from './remissions.service';
import { CreateRemissionDto } from './dto/create-remission.dto';
import { UpdateRemissionDto } from './dto/update-remission.dto';

@Controller('remissions')
export class RemissionsController {
  constructor(private readonly remissionsService: RemissionsService) {}

  @Post()
  create(@Body() createRemissionDto: CreateRemissionDto) {
    return this.remissionsService.create(createRemissionDto);
  }

  @Get()
  findAll() {
    return this.remissionsService.findAll();
  }

  @Get('validate-return-code/:id')
  async findOne(@Param('id') id: string) {
    const response = {
      message: '',
      status: false
    }
    const result = await this.remissionsService.findOne(+id);

    if(result.affected && result.affected > 0){
      response.message = 'Remisión actualizada correctamente';
      response.status = true;
    } else {
      response.message = 'No se encontró la remisión';
      response.status = false;
    }
    return response;
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRemissionDto: UpdateRemissionDto) {
    return this.remissionsService.update(+id, updateRemissionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.remissionsService.remove(+id);
  }
}
