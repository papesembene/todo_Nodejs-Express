import { UserService } from "../services/UserService.js";
class UserController {
    constructor() {
        this.service = new UserService();
    }
    async getAll(req, res) {
        const users = await this.service.findByAll();
        return res.json(users);
    }
}
export default new UserController();
