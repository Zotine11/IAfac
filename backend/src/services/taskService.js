import dayjs from 'dayjs';
import { taskRepository } from '../repositories/taskRepository.js';

export const taskService = {
  async createTask(payload, user) {
    return taskRepository.create({ ...payload, user_id: user.id });
  },

  async listTasks(user, date) {
    const selectedDate = date || dayjs().format('YYYY-MM-DD');
    const tasks = await taskRepository.listByDate({ userId: user.id, role: user.role, date: selectedDate });

    const totalMinutes = tasks.reduce((acc, task) => {
      if (task.time_type === 'duration') {
        return acc + (task.duration_hours || 0) * 60 + (task.duration_minutes || 0);
      }
      if (task.period_start && task.period_end) {
        const mins = dayjs(task.period_end).diff(dayjs(task.period_start), 'minute');
        return acc + Math.max(0, mins);
      }
      return acc;
    }, 0);

    return {
      tasks,
      totalMinutes,
      totalHoursFormatted: `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`,
      date: selectedDate,
    };
  },
};
