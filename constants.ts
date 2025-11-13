
import type { Question } from './types';

export const questions: Question[] = [
  {
    id: 'dataModel',
    label: 'What is your primary data model?',
    options: ['Key-Value', 'Document (JSON/BSON)', 'Graph (Nodes/Edges)', 'Column-Family', 'Time-Series'],
  },
  {
    id: 'priority',
    label: 'What is your highest priority?',
    options: ['High Read Throughput', 'High Write Throughput', 'Low Latency', 'Scalability', 'Strong Consistency'],
  },
  {
    id: 'scale',
    label: 'What is your expected scale?',
    options: ['Small (hobby project)', 'Medium (startup/SME)', 'Large (enterprise)', 'Web-Scale (millions of users)'],
  },
  {
    id: 'queryPattern',
    label: 'What are your primary query patterns?',
    options: ['Simple key lookups', 'Complex queries with filters/aggregations', 'Graph traversals', 'Full-text search', 'Geospatial queries'],
  },
  {
    id: 'consistency',
    label: 'How important is data consistency?',
    options: ['Eventual Consistency is acceptable', 'Read-after-write consistency is needed', 'Strong Consistency is a must'],
  },
];
