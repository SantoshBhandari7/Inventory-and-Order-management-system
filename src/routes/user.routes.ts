import express from "express";
import {
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../controllers/user.controller";
import { authenticate } from "../middleware/auth.middleware";
import { Role } from "../@types/enum.types";

const router = express.Router();

router.get("/", authenticate([Role.ADMIN]), getAllUsers);

router.get("/:id", authenticate([Role.ADMIN]), getUserById);

router.put("/:id", authenticate([Role.ADMIN]), updateUser);

router.delete("/:id", authenticate([Role.ADMIN]), deleteUser);

export default router;
