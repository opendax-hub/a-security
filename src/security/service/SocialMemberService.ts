import { VerifyDiscordUser } from "@/databases/mysql/entities/VerifyDiscordUser";
import { VerifyTelegramUser } from "@/databases/mysql/entities/VerifyTelegramUser";

class SocialMemberService {
    async getSocialMember() {
        const teleMember = await VerifyTelegramUser.find({order: {createdAt: "DESC"}});
        const discordMember = await VerifyDiscordUser.find({order: {createdAt: "DESC"}});
        return {tele: teleMember, discord: discordMember}
    }
}
export default new SocialMemberService();