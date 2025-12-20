import { Router } from 'express';
import { UseController } from '../controllers/use.controller';

const router = Router();
const controller = new UseController();

router.post('/', (req, res) => controller.startUse(req, res));
router.put('/:id/finalizar', (req, res) => controller.endUse(req, res));
router.get('/', (req, res) => controller.list(req, res));

export default router;
