import BadRequestException from '@/common/exception/BadRequestException';
import I18nMessage from '@/common/i18n/I18n';
import { Activities } from '@/databases/mysql/entities/Activities';
import { IpBannedUser } from '@/databases/mysql/entities/IpBannedUser';
import { Users } from '@/databases/mysql/entities/Users';
import { IpBlackList } from '@/databases/mysql/entities/ipBlackList';
import { In } from 'typeorm';
class CheckUserServer {
  async findAllIpBannedUser(userId: string) {
    let whereClause;
    if (userId) {
      whereClause = { userId };
    }
    return await IpBannedUser.find({ where: whereClause });
  }

  async findAllIpBlackList(userId: string) {
    let whereClause;
    if (userId) {
      whereClause = { userId };
    }
    return await IpBlackList.find({ where: whereClause });
  }
  async ban(id: string) {
    const user = await Users.findOne({ where: { id } });
    const userBlackList = await IpBannedUser.findOne({ where: { userId: id } });
    if (!user || !userBlackList) {
      throw new BadRequestException({
        errorMessage: "Can't found user",
        errorCode: I18nMessage.badRequest,
      });
    }
    user.role = 'broker';
    user.state = 'banned';
    userBlackList.isBanned = '1';
    await userBlackList.save();
    await user.save();
  }

  async unBan(id: string) {
    const user = await Users.findOne({ where: { id } });
    const userBlackList = await IpBannedUser.findOne({ where: { userId: id } });
    if (!user || !userBlackList) {
      throw new BadRequestException({
        errorMessage: "Can't found user",
        errorCode: I18nMessage.badRequest,
      });
    }
    user.role = 'member';
    user.state = 'pending';
    userBlackList.isBanned = '0';
    await userBlackList.save();
    await user.save();
  }

  async findRelativeIp(userIp: string) {
    const activities = await Activities.find({
      select: ['userId'],
      where: { userIp, action: In(['login', 'register']) },
    });
    const uniqueUserIds = new Set(
      activities.map((activity) => activity.userId)
    );
    const users = await Promise.all(
      [...uniqueUserIds].map(async (userId) => {
        const user = await Users.findOne({
          select: ['id', 'email','role', 'state'],
          where: { id: userId },
        });
        if (!user) {
          throw new BadRequestException({
            errorMessage: 'user not found',
            errorCode: I18nMessage.badRequest,
          });
        }
        return user;
      })
    );
    return users;
  }
}
export default new CheckUserServer();
