import logger from '@/common/logger/logger';
import mysqlDatabase from '@/databases/connect/mysqlDatabase';
import { Activities } from '@/databases/mysql/entities/Activities';
import { IpBannedUser } from '@/databases/mysql/entities/IpBannedUser';
import { LastActivitiesCount } from '@/databases/mysql/entities/LastActivitiesCount';
import { Users } from '@/databases/mysql/entities/Users';
import { IpBlackList } from '@/databases/mysql/entities/ipBlackList';
import schedule from 'node-schedule';
import { In, MoreThanOrEqual } from 'typeorm';
const getAllIpBlackList = async () => {
  const allIpBlackList = await IpBlackList.find({ select: ['ip'] });
  const allIp = allIpBlackList.map((ipBlackList) => ipBlackList.ip);
  return allIp;
};
const getLastCount = async () => {
  const lastCount = await LastActivitiesCount.find({ order: { id: 'DESC' } });
  if (lastCount[0]) {
    return Number(lastCount[0].count);
  }
  return await Activities.count();
};
const getUniqueActivitiesByUserId = (activities: Activities[]) => {
  const userIds = new Set();
  const uniqueActivities = activities.filter((activity) => {
    if (userIds.has(activity.userId)) {
      return false;
    }
    userIds.add(activity.userId);
    return true;
  });
  return uniqueActivities;
};
const run = async () => {
  try {
    const ipBlackList = await getAllIpBlackList();
    const lastCount = await getLastCount();
    const blackActivities = await Activities.find({
      select: ['userId', 'userIp'],
      where: {
        id: MoreThanOrEqual(lastCount),
        userIp: In(ipBlackList),
        action: In(['login', 'register']),
      },
    });
    const uniqueActivities = getUniqueActivitiesByUserId(blackActivities);
    void Promise.all(
      uniqueActivities.map(async (activity) => {
        const { userId, userIp } = activity;
        const user = await Users.findOne({ where: { id: userId } });
        if (!user) {
          return;
        }
        const { id, uid, email } = user;
        const ipBannedUser = await IpBannedUser.findOne({
          where: { userId: id },
        });
        if (!ipBannedUser) {
          try {
            const newIpBannedUser = IpBannedUser.create({
              userId: id,
              uid,
              email,
              createdAt: new Date(),
              userIp,
            });
            await newIpBannedUser.save();
          } catch (error) {
            return;
          }
        }
      })
    );
    const newLastCountObj = LastActivitiesCount.create({
      count: await Activities.count(),
      createdAt: new Date(),
    });
    const newLastCount = await newLastCountObj.save();
    await LastActivitiesCount
            .createQueryBuilder()
            .delete()
            .where("id < :id", { id: newLastCount.id })
            .execute();
  } catch (error) {
    return;
  }
};
export const executeCronjob = async () => {
  logger.info('Start activities cronjob!');
  await mysqlDatabase.connect();
  if (process.env.RUN_CRONJOB === '1') {
    schedule.scheduleJob('* * * * *', () => {
      void run();
    });
  }
};

void executeCronjob();
