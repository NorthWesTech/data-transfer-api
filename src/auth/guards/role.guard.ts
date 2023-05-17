import { Injectable, CanActivate, ExecutionContext, Logger } from '@nestjs/common'
import { ROLES_KEY } from './roles.decorator'
import { Reflector } from '@nestjs/core'

@Injectable()
export class RoleGuard implements CanActivate {
  private readonly logger = new Logger(RoleGuard.name);
  constructor(private reflector: Reflector) { }

  canActivate(context: ExecutionContext): Promise<boolean> {
    const roles = this.reflector.get<string[]>(ROLES_KEY, context.getHandler());
    if (!roles) {
      return Promise.resolve(true);
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    return this.matchRoles(roles, user);
  }

  private matchRoles(roles: string[], user: any): Promise<boolean> {
    const promise = new Promise<boolean>((resolve, _) => {
      let state = false;

      roles.forEach(role => {
        if (user.roles.includes(role)) {
          state = true;
          return;
        }
      });

      if (state === false) {
        this.logger.warn(`Forbidden. The ${user.type} ${user.subject} roles does not contain role '${roles}'`)
      }
      resolve(state);
    });

    return promise;
  }
}