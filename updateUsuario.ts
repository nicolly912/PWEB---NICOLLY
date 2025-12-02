import { PartialType } from '@nestjs/mapped-types';
import { CreateUsuarioDto } from './UsuarioDTO';

export class UpdateUsuarioDto extends PartialType(CreateUsuarioDto) {}