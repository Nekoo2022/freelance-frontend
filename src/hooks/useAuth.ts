"use client";

import { useState, useEffect } from "react";
import { isAuthenticated as checkAuth } from "@/src/shared/libs/auth";

/**
 * Хук для проверки авторизации пользователя
 * Проверяет наличие accessToken в localStorage
 */
export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Проверяем наличие токена в localStorage
    const checkAuthStatus = () => {
      setIsAuthenticated(checkAuth());
      setIsLoading(false);
    };

    checkAuthStatus();

    // Слушаем изменения в localStorage для обновления статуса
    // Событие 'storage' срабатывает при изменении из другого окна/вкладки
    // И также может срабатывать при программном создании StorageEvent
    const handleStorageChange = () => {
      checkAuthStatus();
    };

    window.addEventListener("storage", handleStorageChange);

    // Также слушаем изменения localStorage напрямую через интервал для обновления в том же окне
    const interval = setInterval(checkAuthStatus, 300);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  return { isAuthenticated, isLoading };
}
