import { HttpStatusCode } from '@/common/constants';
import { ResponseCustom } from '@/common/interfaces/express';
import { RequestCustom } from '@/common/types/express';
import { NextFunction } from 'express';
import CheckUserService from '../service/CheckUserService';
import BadRequestException from '@/common/exception/BadRequestException';
import I18nMessage from '@/common/i18n/I18n';

class CheckUserController {
  async getAllIpBannedUsers(
    request: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      const { userId } = request.query;
      const users = await CheckUserService.findAllIpBannedUser(userId as string);
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
        data: { users },
      });
    } catch (error) {
      next(error);
    }
  }
  async getAllIpBlackList(
    request: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      const { userId } = request.query;
      const ips = await CheckUserService.findAllIpBlackList(userId as string);
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
        data: { ips },
      });
    } catch (error) {
      next(error);
    }
  }
  async getRelativeIp(
    request: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      const { userIp } = request.params;
      const users = await CheckUserService.findRelativeIp(userIp);
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
        data: { users },
      });
    } catch (error) {
      next(error);
    }
  }
  async banUser(
    request: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      const { userId: id } = request.params;
      if (!id) {
        throw new BadRequestException({ errorMessage: "userId is required", errorCode: I18nMessage.badRequest });
      }
      await CheckUserService.ban(id);
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
      });
    } catch (error) {
      next(error);
    }
  }

  async unBanUser(
    request: RequestCustom,
    response: ResponseCustom,
    next: NextFunction
  ) {
    try {
      const { userId: id } = request.params;
      if (!id) {
        throw new BadRequestException({ errorMessage: "userId is required", errorCode: I18nMessage.badRequest });
      }
      await CheckUserService.unBan(id);
      return response.status(HttpStatusCode.OK).json({
        httpStatusCode: HttpStatusCode.OK,
      });
    } catch (error) {
      next(error);
    }
  }
}
export default new CheckUserController();
