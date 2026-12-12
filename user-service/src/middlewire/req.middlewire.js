const logger = require('../config/logger')
const reqlogger = (req, res, next) => {
    logger.debug( `[${req.method}] ${req.originalUrl} - ${req.ip}`); //set the log level to debug in .env file to see this log in console
    const  start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        logger.debug(`[${req.method}] ${req.originalUrl} - ${res.statusCode} - ${duration}ms`); //it is the content that logger print in logger.js
    });
    next();
};

module.exports = reqlogger;