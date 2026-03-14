import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import * as bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { PrismaService } from "../prisma/prisma.service";
import { UsersService } from "../users/users.service";
import { RegisterDto } from "./dto/register.dto";

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private users: UsersService,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    try {
      const existing = await this.users.findByEmail(dto.email);
      if (existing) throw new ConflictException("Email already in use");

      const hashedPassword = await bcrypt.hash(dto.password, 12);
      const user = await this.users.create({
        email: dto.email,
        name: dto.name,
        hashedPassword,
      });

      return this.issueTokens(user.id, user.email);
    } catch (err) {
      console.error("REGISTER ERROR:", err);
      throw err;
    }
  }

  async validateLocal(email: string, password: string) {
    const user = await this.users.findByEmail(email);
    if (!user || !user.hashedPassword) throw new UnauthorizedException();
    const valid = await bcrypt.compare(password, user.hashedPassword);
    if (!valid) throw new UnauthorizedException("Invalid credentials");
    return user;
  }

  async login(userId: string, email: string) {
    return this.issueTokens(userId, email);
  }

  async refreshTokens(userId: string, refreshToken: string) {
    const stored = await this.prisma.refreshToken.findUnique({
      where: { token: refreshToken },
    });
    if (!stored || stored.revoked || stored.expiresAt < new Date()) {
      throw new UnauthorizedException("Invalid refresh token");
    }

    // Rotate: revoke old, issue new
    await this.prisma.refreshToken.update({
      where: { id: stored.id },
      data: { revoked: true },
    });

    const user = await this.users.findById(userId);
    if (!user) throw new UnauthorizedException();
    return this.issueTokens(user.id, user.email);
  }

  async logout(refreshToken: string) {
    await this.prisma.refreshToken.updateMany({
      where: { token: refreshToken },
      data: { revoked: true },
    });
  }

  async handleGoogleCallback(googleUser: {
    googleId: string;
    email: string;
    name: string;
    avatarUrl?: string;
  }) {
    let user = await this.users.findByGoogleId(googleUser.googleId);
    if (!user) {
      user = await this.users.findByEmail(googleUser.email);
      if (user) {
        user = await this.users.update(user.id, {
          googleId: googleUser.googleId,
        });
      } else {
        user = await this.users.create({
          email: googleUser.email,
          name: googleUser.name,
          avatarUrl: googleUser.avatarUrl,
          googleId: googleUser.googleId,
        });
      }
    }
    return this.issueTokens(user.id, user.email);
  }

  private async issueTokens(userId: string, email: string) {
    const accessToken = this.jwt.sign({ sub: userId, email });

    const refreshToken = uuidv4();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.prisma.refreshToken.create({
      data: { token: refreshToken, userId, expiresAt },
    });

    return { accessToken, refreshToken };
  }
}
