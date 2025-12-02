import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './src/usuarios/dto/create-usuario.dto';
import { UpdateUsuarioDto } from './src/usuarios/dto/update-usuario.dto';

@Injectable()
export class UsuariosService {
  private usuarios: any[] = [];

  create(createUsuarioDto: CreateUsuarioDto) {
    const novoUsuario = {
      id: this.usuarios.length + 1,
      ...createUsuarioDto,
    };

    this.usuarios.push(novoUsuario);
    return novoUsuario;
  }

  findAll() {
    return this.usuarios;
  }

  findOne(id: number) {
    return this.usuarios.find((u) => u.id === id);
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    const index = this.usuarios.findIndex((u) => u.id === id);

    if (index === -1) return null;

    this.usuarios[index] = {
      ...this.usuarios[index],
      ...updateUsuarioDto,
    };

    return this.usuarios[index];
  }

  remove(id: number) {
    const index = this.usuarios.findIndex((u) => u.id === id);

    if (index === -1) return null;

    return this.usuarios.splice(index, 1);
  }
}
