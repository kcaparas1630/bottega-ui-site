import { installedVersion } from "@/shared/package-facts";
import { markdownResponse } from "@/shared/rich-text";
import { siteAddress } from "@/shared/site-map";
import { agentLesson } from "../model/agent-lesson";

export function agentLessonResponse() {
  return markdownResponse(agentLesson(siteAddress, installedVersion()));
}
