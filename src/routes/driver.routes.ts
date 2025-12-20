import { Router } from "express";
import { DriverController } from "../controllers/driver.controller";

const router = Router()
const controller = new DriverController();

router.post('/', (req, res) => controller.create(req, res));
router.get('/', (req, res) => controller.list(req, res));
router.get('/:id', (req, res) => controller.getById(req, res));
router.put('/:id', (req, res) => controller.update(req, res));
router.patch('/:id/inativar', (req, res) => controller.softDelete(req, res));
router.delete('/:id', (req, res) => controller.hardDelete(req, res));

export default router;