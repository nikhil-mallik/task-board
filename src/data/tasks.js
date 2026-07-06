import { TASK_STATUS } from '../constants/appConstants';

const tasks = [
  {
    id: 1,
    title: 'Design System Setup',
    description: 'Define a clean typography scale, core color system, and layout grid for the dashboard components.',
    status: TASK_STATUS.TODO,
    assignedTo: 'Leanne Graham',
    order: 0
  },
  {
    id: 2,
    title: 'Write API Documentation',
    description:
      'Document all endpoints, payloads, error responses, and authorization flows using OpenAPI specification.',
    status: TASK_STATUS.TODO,
    assignedTo: 'Ervin Howell',
    order: 1
  },
  {
    id: 3,
    title: 'User Authentication',
    description: 'Integrate OAuth2 authentication flow and protected routes. Support social and password login.',
    status: TASK_STATUS.PROGRESS,
    assignedTo: 'Clementine Bauch',
    order: 0
  },
  {
    id: 4,
    title: 'Hero Section Component',
    description:
      'Develop the front-facing landing page hero component with modern scroll-driven typography animations.',
    status: TASK_STATUS.PROGRESS,
    assignedTo: 'Patricia Lebsack',
    order: 1
  },
  {
    id: 5,
    title: 'Database Migration',
    description: 'Migrate Postgres relational schema to include workspace separation and project-scoped tables.',
    status: TASK_STATUS.DONE,
    assignedTo: 'Chelsey Dietrich',
    order: 0
  },
  {
    id: 6,
    title: 'Setup CI/CD Pipeline',
    description: 'Configure GitHub Actions workflow for automated testing, bundle analysis, and deployment to staging.',
    status: TASK_STATUS.DONE,
    assignedTo: 'Kurtis Weissnat',
    order: 1
  },
  {
    id: 7,
    title: 'A11y Lint Verification',
    description: 'Perform accessibility audit to guarantee focus traps, keyboard navigation, and contrast levels.',
    status: TASK_STATUS.TODO,
    assignedTo: 'Leanne Graham',
    order: 2
  }
];

export default tasks;
