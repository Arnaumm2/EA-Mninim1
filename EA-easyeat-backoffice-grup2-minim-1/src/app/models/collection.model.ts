export interface ICollection {
  _id?: string;
  name: string;
  user_id: string;
  items: any[];
  tags: string[];
}