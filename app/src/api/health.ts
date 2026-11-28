import { getJson } from "./httpClient";

export type ApplicationStatus = {
  status: string;
  timestamp: string;
};

export function getApplicationStatus(): Promise<ApplicationStatus> {
  return getJson<ApplicationStatus>("/api/health");
}
