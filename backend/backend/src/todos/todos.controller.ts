import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';

@Controller('api/v1/todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  // POST /api/v1/todos - Menambah todo baru (dengan validasi)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createTodoDto: CreateTodoDto): Promise<Todo> {
    return this.todosService.create(createTodoDto);
  }

  // GET /api/v1/todos - Mendapatkan semua todo (bisa filter completed)
  // GET /api/v1/todos?completed=true - Filter todo yang sudah selesai
  @Get()
  async findAll(@Query('completed') completed?: string): Promise<Todo[]> {
    return this.todosService.findAll(completed);
  }

  // GET /api/v1/todos/:id - Mendapatkan todo berdasarkan ID
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Todo> {
    return this.todosService.findOne(id);
  }

  // PUT /api/v1/todos/:id - Mengupdate todo
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTodoDto: UpdateTodoDto,
  ): Promise<Todo> {
    return this.todosService.update(id, updateTodoDto);
  }

  // DELETE /api/v1/todos/:id - Menghapus todo
  @Delete(':id')
  async delete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ message: string }> {
    return this.todosService.delete(id);
  }
}
