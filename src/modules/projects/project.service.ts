import { pool } from "../../plugins/postgres";
import { iProjectData } from "../../types/project.type";

export const createProjectService = async (
  userId: string,
  title: string,
  description: string
) => {
  if (!title || !description) {
    throw new Error("message: description | title не найден");
  }
  const founded = await pool.query(
    "select project_id from projects where title = $1 and user_id = $2",
    [title, userId]
  );
  if (founded.rows.length > 0) {
    throw new Error("такой проект уже существует")
  };
  const response = await pool.query(
    "insert into projects (user_id, title, description) values ($1, $2, $3) returning *",
    [userId, title, description]
  );
  return response.rows[0];
};

export const getProjectService = async (userId: string) => {
  try {
    if (!userId) throw new Error("не можем найти данные о пользователе");
    const response = await pool.query(
      "select * from projects where user_id = $1",
      [userId]
    );
    return response.rows[0];
  } catch (error) {
    throw new Error("message: не смогли найти ваши проекты на нашей базе");
  }
};

export const updateProjectService = async (
  userId: string,
  projectId: string,
  data: iProjectData
) => {
  if (!userId || !projectId) {
    throw new Error("данные о проекте не найдены");
  }
  console.log(userId);
  
  const founded = await pool.query(
    "select * from projects where project_id = $1 and user_id = $2",
    [projectId, userId]
  );
  if (!founded.rows.length) {
    throw new Error("такой проект не найден");
  }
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

  if (!fields.length) {
    throw new Error("нету данных для изменение");
  }
  values.push(projectId, userId);
  const updated = await pool.query(
    `UPDATE projects SET ${fields.join(", ")}, updated_at = now()
     WHERE project_id = $${idx++} AND user_id = $${idx++}
     RETURNING *`,
    values
  );
};

export const deleteProjectService = async (
  projectId: string,
  userId: string
) => {
  if (!userId || !projectId) {
    throw new Error("данные о проекте не найдены");
  }
  const founded = await pool.query(
    "select * from projects where project_id = $1 and user_id = $2",
    [projectId, userId]
  );
  if (!founded.rows.length) {
    throw new Error("такой проект не найден");
  }

  const response = await pool.query("delete from projects where project_id = $1 and user_id = $2 returning *", [projectId, userId])
  return response.rows[0]
};
