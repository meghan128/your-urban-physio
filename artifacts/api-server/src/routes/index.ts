import { Router, type IRouter } from "express";
import healthRouter from "./health";
import facilitiesRouter from "./facilities";
import bookingsRouter from "./bookings";
import professionalsRouter from "./professionals";
import statsRouter from "./stats";
import testimonialsRouter from "./testimonials";
import contactRouter from "./contact";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(facilitiesRouter);
router.use(bookingsRouter);
router.use(professionalsRouter);
router.use(statsRouter);
router.use(testimonialsRouter);
router.use(contactRouter);
router.use(adminRouter);

export default router;
