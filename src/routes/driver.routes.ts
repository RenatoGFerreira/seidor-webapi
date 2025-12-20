import { Router } from "express";
import { DriverController } from "../controllers/driver.controller";


const router = Router()
const controller = new DriverController();

router.post('/', (req, res) => controller.create(req, res));
router.get('/', (req, res) => controller.list(req, res));

export default router;