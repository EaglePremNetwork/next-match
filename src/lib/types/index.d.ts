import { $ZodIssue } from "zod/v4/core";

type ActionResult<T> =
  | { status: "success"; data: T }
  | { status: "error"; error: string | $ZodIssue[] };

type UserFilters = {
  ageRange: number[];
  orderBy: string;
  gender: string[];
  withPhoto: boolean;
} & PagingParams;

type PagingParams = {
  page?: number;
  pageSize?: number;
};

type PaginatedResponse<T> = {
  items: T[];
  totalCount: number;
};

type MessageDto = {
  id: string;
  text: string;
  created: string;
  dateRead: string | null;
  senderId: string;
  senderName: string;
  senderImage: string | null;
  recipientId: string;
  recipientName: string;
  recipientImage: string | null;
  senderDeleted: boolean;
  recipientDeleted: boolean;
};

type MessageWithSenderRecipient = Prisma.MessageGetPayload<{
  select: {
    id: true;
    text: true;
    created: true;
    dateRead: true;
    senderDeleted: true;
    recipientDeleted: true;
    sender: {
      select: {
        userId: true;
        name: true;
        image: true;
      };
    };
    recipient: {
      select: {
        userId: true;
        name: true;
        image: true;
      };
    };
  };
}>;
