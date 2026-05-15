import { NextFunction, Response } from 'express';
import ForbiddenException from '../exception/ForbiddenException';
import I18nMessage from '../i18n/I18n';
import { RequestCustom } from '../types/express';

const adminMiddleware = (
  req: RequestCustom,
  res: Response,
  next: NextFunction
) => {
  if (req.session.role === 'superadmin') {
    return next();
  }
  throw new ForbiddenException({
    errorMessage: 'You are not authorized to access this resource',
    errorCode: I18nMessage.unAuthorized,
  });
};
export default adminMiddleware;
