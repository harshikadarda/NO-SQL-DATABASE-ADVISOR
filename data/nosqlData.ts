import type { NoSqlDatabase } from '../types';

export const nosqlDatabases: NoSqlDatabase[] = [
  {
    name: 'MongoDB',
    category: 'Document (JSON/BSON)',
    matchingCriteria: {
      dataModel: ['Document (JSON/BSON)'],
      priority: ['High Read Throughput', 'Scalability'],
      scale: ['Medium (startup/SME)', 'Large (enterprise)', 'Web-Scale (millions of users)'],
      queryPattern: ['Complex queries with filters/aggregations', 'Geospatial queries'],
      consistency: ['Strong Consistency is a must', 'Read-after-write consistency is needed'],
    },
    keyFeatures: ['Flexible JSON-like documents', 'Rich query language', 'Horizontal scaling with sharding', 'Secondary indexes', 'Aggregation framework'],
    useCases: ['Content management systems', 'E-commerce platforms', 'Mobile applications', 'Real-time analytics'],
  },
  {
    name: 'Redis',
    category: 'Key-Value',
    matchingCriteria: {
      dataModel: ['Key-Value'],
      priority: ['Low Latency', 'High Write Throughput', 'High Read Throughput'],
      scale: ['Small (hobby project)', 'Medium (startup/SME)', 'Large (enterprise)'],
      queryPattern: ['Simple key lookups'],
      consistency: ['Eventual Consistency is acceptable', 'Read-after-write consistency is needed'],
    },
    keyFeatures: ['In-memory data store', 'Extremely fast read/write operations', 'Supports various data structures (strings, lists, sets)', 'Pub/Sub messaging', 'Persistence options'],
    useCases: ['Caching', 'Real-time leaderboards', 'Session management', 'Queuing'],
  },
  {
    name: 'Cassandra',
    category: 'Column-Family',
    matchingCriteria: {
      dataModel: ['Column-Family', 'Time-Series'],
      priority: ['High Write Throughput', 'Scalability'],
      scale: ['Large (enterprise)', 'Web-Scale (millions of users)'],
      queryPattern: ['Simple key lookups', 'Complex queries with filters/aggregations'],
      consistency: ['Eventual Consistency is acceptable'],
    },
    keyFeatures: ['Masterless architecture (no single point of failure)', 'Linear scalability', 'Tunable consistency', 'Excellent for write-heavy workloads', 'Fault-tolerant'],
    useCases: ['IoT data storage', 'Messaging services', 'Fraud detection', 'Logging and monitoring'],
  },
  {
    name: 'Neo4j',
    category: 'Graph (Nodes/Edges)',
    matchingCriteria: {
      dataModel: ['Graph (Nodes/Edges)'],
      priority: ['Low Latency'],
      scale: ['Small (hobby project)', 'Medium (startup/SME)', 'Large (enterprise)'],
      queryPattern: ['Graph traversals'],
      consistency: ['Strong Consistency is a must'],
    },
    keyFeatures: ['Native graph storage and processing', 'Cypher query language for intuitive graph queries', 'ACID transactions', 'High performance for connected data'],
    useCases: ['Social networks', 'Recommendation engines', 'Fraud detection', 'Knowledge graphs'],
  },
  {
    name: 'Amazon DynamoDB',
    category: 'Key-Value',
    matchingCriteria: {
      dataModel: ['Key-Value', 'Document (JSON/BSON)'],
      priority: ['Low Latency', 'Scalability', 'High Read Throughput', 'High Write Throughput'],
      scale: ['Medium (startup/SME)', 'Large (enterprise)', 'Web-Scale (millions of users)'],
      queryPattern: ['Simple key lookups'],
      consistency: ['Strong Consistency is a must', 'Eventual Consistency is acceptable'],
    },
    keyFeatures: ['Fully managed serverless database', 'Single-digit millisecond performance at any scale', 'Global tables for multi-region applications', 'Fine-grained access control'],
    useCases: ['Serverless applications', 'Gaming', 'Ad tech', 'Mobile backends'],
  },
  {
    name: 'InfluxDB',
    category: 'Time-Series',
    matchingCriteria: {
      dataModel: ['Time-Series'],
      priority: ['High Write Throughput'],
      scale: ['Medium (startup/SME)', 'Large (enterprise)'],
      queryPattern: ['Complex queries with filters/aggregations'],
      consistency: ['Eventual Consistency is acceptable'],
    },
    keyFeatures: ['Purpose-built for time-stamped data', 'High-performance data ingestion and compression', 'SQL-like query language (Flux/InfluxQL)', 'Data retention policies'],
    useCases: ['DevOps monitoring', 'Real-time analytics', 'IoT sensor data', 'Financial data analysis'],
  },
];
