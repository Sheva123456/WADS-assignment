import swaggerJsdoc from "swagger-jsdoc"

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Assignment Log Book API",
      version: "1.0.0",
      description: "API for managing assignments"
    },
    servers: [
      {
        url: "http://localhost:3000/api"
      }
    ]
  },
  apis: ["./app/api/**/*.ts"]
}

export const swaggerSpec = swaggerJsdoc(options)