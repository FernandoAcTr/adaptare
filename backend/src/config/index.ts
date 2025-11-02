export const config = Object.freeze({
  PORT: process.env.PORT || 3000,
  SECRET: process.env.SECRET || 'somesecrettoken',
  DB_URL: process.env.DB_URL || 'postgresql://user:password@localhost:5432/dbname?schema=public',
  MAILER: {
    HOST: process.env.MAIL_HOST,
    PORT: process.env.MAIL_PORT,
    USERNAME: process.env.MAIL_USERNAME,
    PASSWORD: process.env.MAIL_PASSWORD,
    FROM_ADDRESS: process.env.MAIL_FROM_ADDRESS,
    FROM_NAME: process.env.MAIL_FROM_NAME,
  },
})
