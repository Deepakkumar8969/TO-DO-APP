export const categorizeTasks = (tasks) => {
  const today = new Date().toISOString().split('T')[0];

  const categorized = {
    Today: [],
    Upcoming: [],
    Overdue: [],
    Completed: [],
  };

  for (const task of tasks) {
    if (task.completed) {
      categorized.Completed.push(task);
    } else if (!task.dueDate) {
      categorized.Upcoming.push(task); // No date = Upcoming
    } else if (task.dueDate === today) {
      categorized.Today.push(task);
    } else if (task.dueDate > today) {
      categorized.Upcoming.push(task);
    } else {
      categorized.Overdue.push(task);
    }
  }

  return categorized;
};
