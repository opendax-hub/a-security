import config from '@/common/config';
import logger from '@/common/logger/logger';
import { DataSource, DataSourceOptions } from 'typeorm';
import { Users } from '../mysql/entities/Users';
import { Activities } from '../mysql/entities/Activities';
import { IpBannedUser } from '../mysql/entities/IpBannedUser';
import { IpBlackList } from '../mysql/entities/ipBlackList';
import { LastActivitiesCount } from '../mysql/entities/LastActivitiesCount';
import { VerifyDiscordUser } from '../mysql/entities/VerifyDiscordUser';
import { VerifyTelegramUser } from '../mysql/entities/VerifyTelegramUser';
class MysqlDatabase {
  connections: Array<{ nameSchema: string; dataSource: DataSource }> = [];

  initConnection(database: string, entities: any[]) {
    return {
      nameSchema: database,
      dataSource: new DataSource({
        ...config.mysqlConfig,
        database,
        entities,
      } as DataSourceOptions),
    };
  }
  barongConnection = this.initConnection("barong_production", [
    Users,
    Activities,
  ]);
  securityConnection = this.initConnection("security_production", [
    IpBannedUser,
    IpBlackList,
    LastActivitiesCount,
    VerifyDiscordUser,
    VerifyTelegramUser
  ]);
  get barongDataSource() {
    return this.barongConnection.dataSource;
  }
  get securityDataSource() {
    return this.securityConnection.dataSource;
  }

  constructor() {
    this.connections = [
      this.barongConnection,
      this.securityConnection
    ];
  }

  async _initialDatabase(dataSource: DataSource, nameSchema: string) {
    try {
      await dataSource.initialize();
      logger.info(`Connect to ${nameSchema} Successfully!`);
    } catch (error) {
      logger.error(`Can't connect to  ${nameSchema} Error: ${error}`);
      process.exit(1);
    }
  }

  async _disconnect(dataSource: DataSource, nameSchema: string) {
    try {
      await dataSource.destroy();
      logger.info(`Destroy to ${nameSchema} Successfully!`);
    } catch (error) {
      logger.error(`Can't Destroy to  ${nameSchema} Error: ${error}`);
      process.exit(1);
    }
  }

  async connect(): Promise<void> {
    await Promise.all(
      this.connections.map(({ dataSource, nameSchema }) =>
        this._initialDatabase(dataSource, nameSchema)
      )
    );
  }

  async disconnectAll(): Promise<void> {
    await Promise.all(
      this.connections.map(({ dataSource, nameSchema }) =>
        this._disconnect(dataSource, nameSchema)
      )
    );
  }
}

const mysqlDatabase = new MysqlDatabase();

export default mysqlDatabase;
