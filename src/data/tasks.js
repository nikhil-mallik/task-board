import { TaskStatus } from '../constants/taskStatus';

const tasks = [
  {
    id: 1,
    title: "Design System Setup",
    description: "Define a clean typography scale, core color system, and layout grid for the dashboard components.",
    status: TaskStatus.TODO
  },
  {
    id: 2,
    title: "Write API Documentation",
    description: "Document all endpoints, payloads, error responses, and authorization flows using OpenAPI specification.",
    status: TaskStatus.TODO
  },
  {
    id: 3,
    title: "User Authentication",
    description: "Integrate OAuth2 authentication flow and protected routes. Support social and password login.",
    status: TaskStatus.PROGRESS
  },
  {
    id: 4,
    title: "Hero Section Component",
    description: "Develop the front-facing landing page hero component with modern scroll-driven typography animations.",
    status: TaskStatus.PROGRESS
  },
  {
    id: 5,
    title: "Database Migration",
    description: "Migrate Postgres relational schema to include workspace separation and project-scoped tables.",
    status: TaskStatus.DONE
  },
  {
    id: 6,
    title: "Setup CI/CD Pipeline",
    description: "Configure GitHub Actions workflow for automated testing, bundle analysis, and deployment to staging.",
    status: TaskStatus.DONE
  },
  {
    id: 7,
    title: "A11y Lint Verification",
    description: "Perform accessibility audit to guarantee focus traps, keyboard navigation, and contrast levels.",
    status: TaskStatus.TODO
  }
];

export default tasks;
