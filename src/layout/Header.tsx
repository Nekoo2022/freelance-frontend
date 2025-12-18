"use client";

import { useAuth } from "@/src/hooks/useAuth";
import Link from "next/link";
import { useState } from "react";
import { Modal } from "../shared/ui/Modal";
import { Button } from "../shared/ui/Button-2";
import { LoginForm } from "@/src/feature/auth/LoginForm";
import { RegisterForm } from "@/src/feature/auth/RegisterForm";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  // Если пользователь не авторизован, показываем упрощенный хедер с кнопками входа
  if (!isAuthenticated) {
    return (
      <>
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="flex h-16 items-center justify-between gap-4">
              {/* Логотип */}
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-lg">
                  F
                </div>
                <span className="hidden sm:block text-xl font-bold text-gray-900 dark:text-white">Freelance</span>
              </Link>

              {/* Кнопки входа и регистрации */}
              <div className="flex items-center gap-3">
                <Button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                >
                  Вход
                </Button>
                <Button
                  onClick={() => setIsRegisterModalOpen(true)}
                  className="rounded-lg bg-linear-to-br from-blue-500 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all hover:from-blue-600 hover:to-purple-700 hover:shadow-lg"
                >
                  Регистрация
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Модальное окно входа */}
        <Modal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)}>
          <LoginForm onClose={() => setIsLoginModalOpen(false)} />
        </Modal>

        <Modal isOpen={isRegisterModalOpen} onClose={() => setIsRegisterModalOpen(false)}>
          <RegisterForm onClose={() => setIsLoginModalOpen(false)} />
        </Modal>
      </>
    );
  }

  // Обычный хедер для авторизованных пользователей
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Логотип */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-purple-600 text-white font-bold text-lg">
              F
            </div>
            <span className="hidden sm:block text-xl font-bold text-gray-900 dark:text-white">Freelance</span>
          </Link>

          {/* Поиск услуг */}
          <div className="flex-1 max-w-2xl mx-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Поиск услуг..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-400"
              />
              <svg
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Навигация */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/gigs"
              className="px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              Кворки
            </Link>
            <Link
              href="/orders"
              className="px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              Заказы
            </Link>
            <Link
              href="/exchange"
              className="px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              Биржа
            </Link>
            <Link
              href="/portfolio"
              className="px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              Портфолио
            </Link>
          </nav>

          {/* Правая часть: Чат, Баланс, Профиль */}
          <div className="flex items-center gap-2">
            {/* Чат */}
            <Link
              href="/chat"
              className="relative p-2 text-gray-600 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
              title="Чат"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                3
              </span>
            </Link>

            {/* Баланс */}
            <Link
              href="/balance"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="hidden sm:inline">1 250 ₽</span>
            </Link>

            {/* Профиль пользователя */}
            <Link
              href="/profile"
              className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-gray-100 transition-colors dark:hover:bg-gray-800"
            >
              <div className="h-8 w-8 rounded-full bg-linear-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                И
              </div>
              <svg
                className="hidden sm:block h-4 w-4 text-gray-600 dark:text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Мобильная навигация */}
        <div className="lg:hidden border-t border-gray-200 dark:border-gray-800">
          <nav className="flex items-center justify-around gap-1 py-2 overflow-x-auto">
            <Link
              href="/kworks"
              className="px-3 py-2 text-xs font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors whitespace-nowrap dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              Кворки
            </Link>
            <Link
              href="/orders"
              className="px-3 py-2 text-xs font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors whitespace-nowrap dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              Заказы
            </Link>
            <Link
              href="/exchange"
              className="px-3 py-2 text-xs font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors whitespace-nowrap dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              Биржа
            </Link>
            <Link
              href="/portfolio"
              className="px-3 py-2 text-xs font-medium text-gray-700 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors whitespace-nowrap dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              Портфолио
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
