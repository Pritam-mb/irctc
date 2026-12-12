const winstone = require('winston');
const {format, transports} = winstone;
const {combine, timestamp, label, printf} = format;
const {config}= require('.');
const logger = winstone.createLogger({
  level: config.LOG_LEVEL,
  defaultMeta: {service: config.SERVICE_NAME},
  format: combine(
    timestamp(),
    printf(({level, message, timestamp}) => {
      return `${timestamp} ${level}: ${message}`;
    })
  ),
  transports: [
    new transports.Console(),]
  })

module.exports = logger;