import logger from '@/common/logger/logger';
import mysqlDatabase from '@/databases/connect/mysqlDatabase';
import { Activities } from '@/databases/mysql/entities/Activities';
import { Users } from '@/databases/mysql/entities/Users';
import { IpBlackList } from '@/databases/mysql/entities/ipBlackList';
import schedule from 'node-schedule';
import { In } from 'typeorm';

const getAllBannedActivity = async () => {
  const userIds = (
    await Users.find({
      select: ['id'],
      where: [{ state: 'banned' }, { role: 'broker' }],
    })
  ).map((user) => user.id);
  return await Activities.find({
    select: ['userIp', 'userId'],
    where: { userId: In(userIds), action: In(['login', 'register']) },
  });
};
const getUniqueActivitiesByIp = (activities: Activities[]) => {
  const ips = new Set();
  const uniqueActivities = activities.filter((activity) => {
    if (ips.has(activity.userIp)) {
      return false;
    }
    ips.add(activity.userIp);
    return true;
  });
  return uniqueActivities;
};
const run = async () => {
  try {
    const activities = await getAllBannedActivity();
    const uniqueActivities = getUniqueActivitiesByIp(activities);
    await Promise.all(
      uniqueActivities.map(async (activity) => {
        const { userIp, userId } = activity;
        logger.info(`Cronjob run with ip ${userIp}`);
        const blackIpExist = await IpBlackList.findOne({
          where: { ip: userIp },
        });
        if (!blackIpExist) {
          try {
            const blackIp = IpBlackList.create({
              ip: userIp,
              createdAt: new Date(),
              userId,
            });
            await blackIp.save();
          } catch (error) {
            return;
          }
        }
      })
    );
  } catch (error) {
    return;
  }
};
export const executeCronjob = async () => {
  logger.info('Start ip cronjob!');
  await mysqlDatabase.connect();
  void run();
  if (process.env.RUN_CRONJOB === '1') {
    schedule.scheduleJob('*/30 * * * *', () => {
      void run();
    });
  }
};

void executeCronjob();
