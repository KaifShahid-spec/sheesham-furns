"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/constants";
import { getAdminToken } from "@/lib/admin-auth";

interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export default function ContactMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMessages() {
      try {
        const token = getAdminToken();
        const response = await fetch(
          `${API_URL}/api/admin/contact-messages`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        const data = await response.json();
        setMessages(data.messages || []);
      } catch (error) {
        console.error("Failed to fetch messages:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchMessages();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="inline-block w-10 h-10 border-4 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Contact Messages ({messages.length})
      </h1>

      {messages.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <div className="text-5xl mb-4">✉️</div>
          <p className="text-gray-500">No contact messages yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="bg-white rounded-lg shadow-sm p-6"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-800">{msg.name}</h3>
                  <p className="text-sm text-gray-500">
                    {msg.phone} {msg.email && `· ${msg.email}`}
                  </p>
                </div>
                <span className="text-xs text-gray-500">
                  {new Date(msg.created_at).toLocaleString("en-PK")}
                </span>
              </div>
              {msg.subject && (
                <p className="font-medium text-gray-700 mb-2">
                  Subject: {msg.subject}
                </p>
              )}
              <p className="text-sm text-gray-600 whitespace-pre-line">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}