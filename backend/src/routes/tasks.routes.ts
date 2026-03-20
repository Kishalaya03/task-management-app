import { Router } from "express";
import * as taskController from "../controllers/task.controller";
import { authenticate } from "../middleware/authenticate";
import { validate } from "../middleware/validate";
import {
  createTaskValidators,
  updateTaskValidators,
  getTasksValidators,
} from "./validators/task.validators";

const router = Router();

router.use(authenticate);

router
  .route("/")
  .get(getTasksValidators, validate, taskController.getTasks)
  .post(createTaskValidators, validate, taskController.createTask);

router
  .route("/:id")
  .get(taskController.getTask)
  .patch(updateTaskValidators, validate, taskController.updateTask)
  .delete(taskController.deleteTask);

router.patch("/:id/toggle", taskController.toggleTask);

export default router;
