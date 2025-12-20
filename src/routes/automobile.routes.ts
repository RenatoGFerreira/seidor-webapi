import { Router } from 'express';
import { AutomobileController } from '../controllers/automobile.controller';

const router = Router();
const controller = new AutomobileController();

router.post('/', (req, res) => controller.create(req, res));
router.get('/', (req, res) => controller.list(req, res));

export default router;
