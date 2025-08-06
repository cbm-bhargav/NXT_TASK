"use server";
import { prisma } from "@/lib/prisma";
import { Status } from '@prisma/client';

export async function getTasks() {
  return await prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
}

export async function createTask(data: { name: string, title: string; description: string }) {
  return await prisma.task.create({
    data: {
      name: data.name,
      title: data.title,
      description: data.description,
    },
  });
}

export async function updateTask(id: number, data: { name: string, title: string; description: string; status: Status }) {
  return await prisma.task.update({
    where: { id },
    data: {
      name: data.name,
      title: data.title,
      description: data.description,
      status: data.status as Status,
    }
  });
}

export async function deleteTask(id: number) {
  return await prisma.task.delete({ where: { id } });
}
