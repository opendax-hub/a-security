import { ResponseCustom } from "@/common/interfaces/express";
import { RequestCustom } from "@/common/types/express";
import { NextFunction } from "express";
import SocialMemberService from "../service/SocialMemberService";
import { HttpStatusCode } from "@/common/constants";

class SocialMemberController {
    async getAllSocialMember(
        request: RequestCustom,
        response: ResponseCustom,
        next: NextFunction
    ) {
        try {
            const data = await SocialMemberService.getSocialMember();
            return response.status(HttpStatusCode.OK).json({
                httpStatusCode: HttpStatusCode.OK,
                data,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new SocialMemberController();