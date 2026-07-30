export interface Item {
  id: number;
  name: string;
  measurement: string;
  hidden: number;
  hiddenMonth: string | null;
  createdAt: string;
}

export interface CreateItemInput {
  name: string;
  measurement: string;
}
