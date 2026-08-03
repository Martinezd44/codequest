import { fundamentalsTopic } from './topics/fundamentals';
import { dsaTopic } from './topics/dsa-expanded';
import { securityTopic } from './topics/security';
import { terminalTopic } from './topics/terminal';
import { webdevTopic, jobprepTopic } from './topics/other';
import { networkingTopic } from './topics/networking-expanded';
import { gamedevTopic } from './topics/gamedev-expanded';
import { operatingSystemsTopic, databasesTopic } from './topics/os-databases';
import { softwareEngineeringTopic } from './topics/software-engineering';
import { javascriptTopic, reactNodeTopic } from './topics/webdev-expanded';
import { cloudDevopsTopic } from './topics/cloud-devops';
import { aiMlTopic } from './topics/ai-ml';
import { computerArchitectureTopic } from './topics/computer-architecture';
import { competitiveProgrammingTopic } from './topics/competitive-programming';
import { mobileDevelopmentTopic } from './topics/mobile-dev';
import { lowLevelTopic } from './topics/low-level';
import { cybersecurityAdvancedTopic } from './topics/cybersecurity-expanded';
import type { Topic } from '../types';

export const topics: Topic[] = [
  fundamentalsTopic,
  dsaTopic,
  javascriptTopic,
  reactNodeTopic,
  webdevTopic,
  operatingSystemsTopic,
  databasesTopic,
  softwareEngineeringTopic,
  securityTopic,
  cloudDevopsTopic,
  aiMlTopic,
  computerArchitectureTopic,
  terminalTopic,
  networkingTopic,
  gamedevTopic,
  jobprepTopic,
  competitiveProgrammingTopic,
  mobileDevelopmentTopic,
  lowLevelTopic,
  cybersecurityAdvancedTopic,
];

export function getTopicById(id: string): Topic | undefined {
  return topics.find(t => t.id === id);
}

export function getLessonById(topicId: string, lessonId: string) {
  return getTopicById(topicId)?.lessons.find(l => l.id === lessonId);
}
