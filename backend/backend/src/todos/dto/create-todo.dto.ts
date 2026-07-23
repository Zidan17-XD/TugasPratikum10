import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsIn,
  IsDateString,
  MaxLength,
} from 'class-validator';

export class CreateTodoDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @MaxLength(100, { message: 'Title cannot exceed 100 characters' })
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  @IsIn(['low', 'medium', 'high'], {
    message: 'Priority must be one of: low, medium, high',
  })
  priority?: string;

  @IsDateString({}, { message: 'dueDate must be a valid date string (YYYY-MM-DD)' })
  @IsOptional()
  dueDate?: string;
}
