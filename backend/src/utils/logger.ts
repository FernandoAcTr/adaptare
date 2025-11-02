import winston from 'winston'

const Logger = winston.createLogger({
  transports: [
    new winston.transports.Console({
      level: 'silly',
      handleExceptions: true,
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf((info) => `[${new Date().toISOString()}] ${info.level}: ${info.message}`)
      ),
    }),
  ],
  exitOnError: false,
})

const logger = {
  info: (message: string, ...meta: any[]): winston.Logger => Logger.info(message, meta),
  error: (message: string, ...meta: any[]): winston.Logger => Logger.error(message, meta),
  warn: (message: string, ...meta: any[]): winston.Logger => Logger.warn(message, meta),
  debug: (message: string, ...meta: any[]): winston.Logger => Logger.debug(message, meta),
  silly: (message: string, ...meta: any[]): winston.Logger => Logger.silly(message, meta),
}
export default logger
