const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "TGH Backend API",
      version: "1.0.0",
      description: "API documentation for TGH student task system",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },
  apis: ["./routes/*.js"], // where your route docs are written
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
