import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { WorkspacesService } from './workspaces.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
import { InviteMemberDto } from './dto/invite-member.dto';
import { Role } from '@prisma/client';
import { User } from '@prisma/client';

interface AuthenticatedRequest {
  user: User;
}

@Controller('workspaces')
@UseGuards(JwtAuthGuard)
export class WorkspacesController {
  constructor(private workspacesService: WorkspacesService) {}

  @Post()
  create(@Body() dto: CreateWorkspaceDto, @Request() req: AuthenticatedRequest) {
    return this.workspacesService.create(req.user.id, dto);
  }

  @Get()
  findAll(@Request() req: AuthenticatedRequest) {
    return this.workspacesService.findUserWorkspaces(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req: AuthenticatedRequest) {
    return this.workspacesService.findById(id, req.user.id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateWorkspaceDto, @Request() req: AuthenticatedRequest) {
    return this.workspacesService.update(id, req.user.id, dto);
  }

  @Post(':id/members')
  inviteMember(@Param('id') id: string, @Body() dto: InviteMemberDto, @Request() req: AuthenticatedRequest) {
    return this.workspacesService.inviteMember(id, req.user.id, dto);
  }

  @Get(':id/members')
  getMembers(@Param('id') id: string, @Request() req: AuthenticatedRequest) {
    return this.workspacesService.getMembers(id, req.user.id);
  }

  @Patch(':id/members/:memberId')
  updateMemberRole(
    @Param('id') id: string,
    @Param('memberId') memberId: string,
    @Body('role') role: Role,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.workspacesService.updateMemberRole(id, memberId, req.user.id, role);
  }

  @Delete(':id/members/:memberId')
  removeMember(
    @Param('id') id: string,
    @Param('memberId') memberId: string,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.workspacesService.removeMember(id, memberId, req.user.id);
  }
}
