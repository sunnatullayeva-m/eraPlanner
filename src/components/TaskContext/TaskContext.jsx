
import React, {
  createContext,
  useState,
  useEffect,
} from 'react';

export const TaskContext = createContext();

export const TaskProvider = ({
  children,
}) => {

  // Oxirgi tanlangan sanani tiklash
  const [selectedDate, setSelectedDate] =
    useState(() => {
      return (
        localStorage.getItem(
          'selectedDate'
        ) || null
      );
    });

  // Barcha tasklarni tiklash
  const [tasks, setTasks] = useState(() => {
    const saved =
      localStorage.getItem('myTasks');

    return saved
      ? JSON.parse(saved)
      : {};
  });

  // Tasklarni saqlash
  useEffect(() => {
    localStorage.setItem(
      'myTasks',
      JSON.stringify(tasks)
    );
  }, [tasks]);

  // Tanlangan sanani saqlash
  useEffect(() => {
    if (selectedDate) {
      localStorage.setItem(
        'selectedDate',
        selectedDate
      );
    }
  }, [selectedDate]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        selectedDate,
        setSelectedDate,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};