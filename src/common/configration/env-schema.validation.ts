import * as Joi from 'joi';

export const envSchema = Joi.object({
  PORT: Joi.number().integer().default(4000),
  NODE_ENV: Joi.string().required(),
  DATABASE_URL: Joi.string().required(),
  SECRET_JWT_KEY: Joi.string().required(),
  EXPIRES_IN: Joi.string().required(),
});
