import express from 'express';
import { Request, Response } from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger/index';
import driverRoutes from './routes/driver.routes';
import automobileRoutes from './routes/automobile.routes';
import useRoutes from './routes/use.routes'

import { errorHandler } from './middleware/error.middleware';

const app = express();
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/drivers', driverRoutes)
app.use('/automobiles', automobileRoutes)
app.use('/usages', useRoutes)

app.get("/health", (req: Request, res: Response) => {
    return res.status(200).json({ status: "ok" });
});

app.use(errorHandler);
export default app;
