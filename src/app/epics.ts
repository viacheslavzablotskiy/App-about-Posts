import { combineEpics, type Epic } from "redux-observable";
import type { RootAction } from "../features/posts/postSlice";
import type { RootStateR } from "./redusers";
import { EditPostEpic } from "./middleware/epicEditPost";

export type EpicRoot = Epic<RootAction, RootAction, RootStateR>

export const epicRoot: EpicRoot = combineEpics(
    EditPostEpic
);