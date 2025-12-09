import swaggerJsdoc from "swagger-jsdoc"
import swaggerUi from "swagger-ui-express"
import { Express } from "express"

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Edutown Management System API",
      version: "1.0.0",
      description: "API documentation for Edutown Management System with complete CRUD operations",
      contact: {
        name: "API Support",
        email: "support@edutown.com",
      },
    },
    servers: [{ url: "http://localhost:3001/api" }],
    components: {
      schemas: {
        Teacher: {
          type: "object",
          required: ["name", "email", "subject"],
          properties: {
            id: { type: "string", description: "The auto-generated id of the teacher" },
            name: { type: "string", description: "The teacher name" },
            email: { type: "string", format: "email", description: "The teacher email" },
            phone: { type: "string", description: "The teacher phone number" },
            subject: { type: "string", description: "The subject taught by teacher" },
            experience: { type: "integer", description: "Years of experience" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Student: {
          type: "object",
          required: ["name", "email", "grade"],
          properties: {
            id: { type: "string", description: "The auto-generated id of the student" },
            name: { type: "string", description: "The student name" },
            email: { type: "string", format: "email", description: "The student email" },
            phone: { type: "string", description: "The student phone number" },
            grade: { type: "string", description: "The student grade" },
            dateOfBirth: { type: "string", format: "date", description: "The student date of birth" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Class: {
          type: "object",
          required: ["name", "teacherId", "subject", "schedule"],
          properties: {
            id: { type: "string", description: "The auto-generated id of the class" },
            name: { type: "string", description: "The class name" },
            description: { type: "string", description: "The class description" },
            teacherId: { type: "string", description: "The teacher id" },
            subject: { type: "string", description: "The subject" },
            schedule: { type: "string", description: "The class schedule" },
            maxStudents: { type: "integer", description: "Maximum number of students" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Error: {
          type: "object",
          properties: {
            status: { type: "string", example: "error" },
            message: { type: "string", example: "Error message" },
          },
        },
        Success: {
          type: "object",
          properties: {
            status: { type: "string", example: "success" },
            data: { type: "object", description: "Response data" },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
}

const swaggerSpec = swaggerJsdoc(options)

export function setupSwagger(app: Express) {
  // Simple swagger setup without CSP issues
  app.use("/api-docs", swaggerUi.serve)
  
  app.get("/api-docs", (req, res, next) => {
    // Disable CSP for this route
    res.removeHeader('Content-Security-Policy')
    return swaggerUi.setup(swaggerSpec, {
      explorer: true,
      customSiteTitle: 'Edutown API Documentation'
    })(req, res, next)
  })
  
  // JSON endpoint for raw swagger spec
  app.get("/swagger.json", (req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.send(swaggerSpec)
  })
  
  console.log(`📚 Swagger documentation available at: http://localhost:3001/api-docs`)
  console.log(`📄 Swagger JSON available at: http://localhost:3001/swagger.json`)
}
