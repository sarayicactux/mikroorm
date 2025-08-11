import { User } from './User.entity';
export class UserToken {
  readonly id: number;
  userId: number;
  device: string;
  ip: string;
  jwtToken: string;
  secretKey?: string;
  fireBaseToken?: string;
  lastConfirmationId?: number;
  User?: User;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;

  constructor(data: {
    id?: number;
    userId: number;
    device?: string;
    ip: string;
    jwtToken: string;
    secretKey?: string;
    fireBaseToken?: string;
    lastConfirmationId?: number;
    User?: User;
    createdAt?: Date;
    updatedAt?: Date;
    deletedAt?: Date;
  }) {
    this.id = data.id;
    this.userId = data.userId;
    this.device = data.device;
    this.ip = data.ip;
    this.jwtToken = data.jwtToken;
    this.secretKey = data.secretKey;
    this.fireBaseToken = data.fireBaseToken;
    this.lastConfirmationId = data.lastConfirmationId;
    this.User = data.User;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
    this.deletedAt = data.deletedAt || null;
  }
}
