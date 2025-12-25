import React from "react";

export const Theme = {
  Light: "light",
  Dark: "dark",
} as const;
export type Theme = (typeof Theme)[keyof typeof Theme];

export type MenuItem = {
  label: string;
  icon: React.ReactElement;
  path: string;
};

export const PaymentMethod = {
  CreditCard: "creditCard",
  Paypal: "paypal",
} as const;

export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];
// export enum OrderStatus {
//   Processing = "processing",
//   Canceled = "canceled",
//   Completed = "completed",
// }

export const OrderStatus = {
  Pending: "Pending",
  Shipped: "Shipped",
  Completed: "Completed",
  Canceled: "Canceled",
  Processing: "Processing",
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export type Order = {
  id: string;
  customerName: string;
  customerImageUrl: string;
  orderNumber: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  orderDate: Date;
  status: OrderStatus;
};

export type CustomerReview = {
  id: string;
  author: string;
  authorImageUrl: string;
  rating: number;
  text: string;
};

export interface SidebarItem {
  title: string;
  path: string;
  icon: React.ReactNode; // заміна JSX.Element
}
