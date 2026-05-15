import { Router } from 'express';
import adminMiddleware from '@/common/middlewares/admin.middlewares';
import authMiddleware from '@/common/middlewares/auth.middleware';
import CheckUserController from '@/security/controller/CheckUserController';
import SocialMemberController from '@/security/controller/SocialMemberController';
const router = Router();

router.get(
  '/user/all',
  authMiddleware,
  adminMiddleware,
  CheckUserController.getAllIpBannedUsers
);
router.get(
  '/user/detail/:userIp',
  authMiddleware,
  adminMiddleware,
  CheckUserController.getRelativeIp
);
router.get(
  '/ip/all',
  authMiddleware,
  adminMiddleware,
  CheckUserController.getAllIpBlackList
);

router.get('/ban/:userId', authMiddleware, adminMiddleware, CheckUserController.banUser);
router.get('/unban/:userId', authMiddleware, adminMiddleware, CheckUserController.unBanUser);


router.get('/social-members', authMiddleware, adminMiddleware, SocialMemberController.getAllSocialMember)

export default router;
