import { pool } from "../../plugins/postgres";
import { IBody } from "../../types/tasks.type";

export const createTasksService = async (
  title: string,
  description: string,
  user_id: string,
  project_id: string
) => {
  try {
    if (!title || !description) {
      throw new Error("один из полей не заполнено");
    }
    const response = await pool.query(
      "insert into tasks (title, description, user_id, project_id) values ($1, $2, $3, $4) returning *",
      [title, description, user_id, project_id]
    );
    return response.rows[0];
  } catch (error) {
    throw error;
  }
};

export const getTasksService = async (project_id: string) => {
  if (!project_id) throw new Error("i don't find user_id");
  const response = await pool.query(
    "select * from tasks where project_id = $1",
    [project_id]
  );
  return response.rows;
};

export const patchTasksService = async (
  data: IBody,
  userId: string,
  projectId: string,
  taskId: string
) => {
  if (!projectId || !taskId) {
    throw new Error("projectId | taskId не найден");
  }
  const founded = await pool.query(
    "select * from tasks where user_id = $1 and project_id = $2 and task_id = $3",
    [userId, projectId, taskId]
  );
  if (!founded.rows.length) throw new Error("task not founded in base");

  const fields = [];
  const values: any[] = [];
  let idx = 1;

  if (data.title !== undefined) {
    fields.push(`title = $${idx++}`);
    values.push(data.title);
  }

  if (data.description !== undefined) {
    fields.push(`description = $${idx++}`);
    values.push(data.description);
  }

  if (data.status !== undefined) {
    fields.push(`status = $${idx++}`);
    values.push(data.status);
  }

  if (!fields.length) {
    throw new Error("No fields to update");
  }

  values.push(taskId, projectId, userId);
  const updated = await pool.query(
    `UPDATE tasks SET ${fields.join(", ")}, updated_at = now()
     WHERE task_id = $${idx++} AND project_id = $${idx++} AND user_id = $${idx++} returning *`,
    values
  );

  return updated.rows[0];
};

export const deleteTaskService = async (
  userId: string,
  projectId: string,
  taskId: string
) => {
  try {
    const founded = await pool.query(
      "select * from tasks where user_id = $1 and project_id = $2 and task_id = $3",
      [userId, projectId, taskId]
    );
    if (!founded.rows.length) throw new Error("task not founded in base");
    const response = await pool.query(
      "delete from tasks where task_id = $1 and user_id = $2 and project_id = $3 returning *",
      [taskId, userId, projectId]
    );
    return response.rows[0]
  } catch (error) {
    throw error;
  }
};
