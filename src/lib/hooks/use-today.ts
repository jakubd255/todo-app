"use client";

import { useSyncExternalStore } from "react";
import { toDateString } from "../utils/date";

const subscribe = () => () => {};
const getToday = () => toDateString(new Date());

export const useToday = () => useSyncExternalStore(subscribe, getToday, () => null);