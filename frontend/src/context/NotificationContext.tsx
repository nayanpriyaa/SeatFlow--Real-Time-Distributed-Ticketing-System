import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { Client } from "@stomp/stompjs";

type Notification = {
  id: number;
  title: string;
  description: string;
  type: string;
};

type NotificationContextType = {
  notifications: Notification[];
};

const NotificationContext =
  createContext<NotificationContextType>({
    notifications: [],
  });

export function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const [
    notifications,
    setNotifications,
  ] = useState<Notification[]>([]);

  useEffect(() => {

    const stompClient =
      new Client({

        brokerURL:
          "ws://localhost:8080/ws",

        reconnectDelay: 5000,

        onConnect: () => {

          stompClient.subscribe(

            "/topic/notifications",

            (message) => {

              const data =
                JSON.parse(message.body);

              const newNotification = {

                id: Date.now(),

                title:
                  data.title,

                description:
                  data.description,

                type:
                  data.type,
              };

              setNotifications(
                (prev) => [

                  newNotification,

                  ...prev,
                ]
              );
            }
          );
        },
      });

    stompClient.activate();

    return () => {

      stompClient.deactivate();
    };

  }, []);

  return (

    <NotificationContext.Provider
      value={{ notifications }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {

  return useContext(
    NotificationContext
  );
}