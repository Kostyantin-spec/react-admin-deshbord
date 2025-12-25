export const ActiveNotificationFilter = {
  All: "all",
  Messages: "unread",
  Alerts: "alerts",
} as const;
export type ActiveNotificationFilter =
  (typeof ActiveNotificationFilter)[keyof typeof ActiveNotificationFilter];

export type NotificationFilters = {
  label: string;
  filter: ActiveNotificationFilter;
};

export const NotificationType = {
  Message: "message",
  Alert: "alert",
} as const;
export type NotificationType =
  (typeof NotificationType)[keyof typeof NotificationType];

export const NotificationAlertType = {
  NewOrder: "neworder",
  NewReview: "newreview",
  Success: "success",
  Info: "info",
  Warning: "warning",
  Error: "error",
} as const;
export type NotificationAlertType =
  (typeof NotificationAlertType)[keyof typeof NotificationAlertType];

// export type Notification = { id: string } & (
//   | {
//       type: NotificationType.Alert;
//       alertType: NotificationAlertType;
//       username?: string;
//       productName?: string;
//     }
//   | { type: NotificationType.Message; userFullName: string }
// );
export type Notification = {
  id: string;
} & (
  | {
      type: typeof NotificationType.Alert; // Додано typeof
      alertType: NotificationAlertType;
      username?: string;
      productName?: string;
    }
  | {
      type: typeof NotificationType.Message; // Додано typeof
      userFullName: string;
    }
);
