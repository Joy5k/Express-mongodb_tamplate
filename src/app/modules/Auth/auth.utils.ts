import jwt, { JwtPayload } from 'jsonwebtoken';
import { Types } from 'mongoose';

export const createToken = (
  jwtPayload: { userId: string | Types.ObjectId; role: string; email: string },
  secret: string,
  expiresIn: string,
): string => {
  // Convert ObjectId to string for JWT payload
  const payloadWithUserIdAsString = {
    ...jwtPayload,
    userId: jwtPayload.userId.toString()
  };

  return jwt.sign(payloadWithUserIdAsString, secret, { expiresIn } as jwt.SignOptions);
};
export const verifyToken = (token: string, secret: string) => {
   
  return  jwt.verify(
    token,
    secret,
  ) as JwtPayload;
 }
