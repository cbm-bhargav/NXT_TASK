import { Status } from '@prisma/client';

export type Task = {
  id: number;
  name: string;
  title: string;
  description: string;
  status: Status;
};
