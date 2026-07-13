"use client";

import React from "react";

export default function TelegramFloatingButton() {
  return (
    <a
      href="https://t.me/phphya27"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#2AABEE] text-white shadow-lg transition-transform hover:scale-110 hover:shadow-2xl"
      aria-label="Chat on Telegram"
      style={{
        boxShadow: "0 4px 20px rgba(42, 171, 238, 0.4)",
      }}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.94z" />
      </svg>
    </a>
  );
}
