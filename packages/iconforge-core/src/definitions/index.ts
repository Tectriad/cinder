import type { IconDefinition } from "../types";
import { GENERAL_ICONS } from "./general";
import { NAVIGATION_ICONS } from "./navigation";
import { DEVELOPMENT_ICONS } from "./development";
import { FRAMEWORK_ICONS } from "./frameworks";
import { AI_ICONS } from "./ai";
import { AI_ENGINEERING_ICONS } from "./ai-engineering";
import { BUSINESS_ICONS } from "./business";
import { MEDIA_ICONS } from "./media";
import { PHOTOGRAPHY_ICONS } from "./photography";
import { FILES_ICONS } from "./files";
import { COMMUNICATION_ICONS } from "./communication";
import { COLLABORATION_ICONS } from "./collaboration";
import { SOCIAL_ICONS } from "./social";
import { PRODUCTIVITY_ICONS } from "./productivity";
import { ANALYTICS_ICONS } from "./analytics";
import { ANALYTICS_DATA_ICONS } from "./analytics-data";
import { ECOMMERCE_ICONS } from "./ecommerce";
import { WEATHER_ICONS } from "./weather";
import { UTILITY_ICONS } from "./utilities";
import { SAAS_WORKFLOW_ICONS } from "./saas-workflows";
import { API_PLATFORM_ICONS } from "./api-platform";
import { SECURITY_INFRA_ICONS } from "./security-infra";
import { SECURITY_COMPLIANCE_ICONS } from "./security-compliance";
import { FINANCE_ACCOUNTING_ICONS } from "./finance-accounting";
import { LOGISTICS_SUPPLY_ICONS } from "./logistics-supply";
import { EDUCATION_ERP_ICONS } from "./education-erp";
import { TECH_LANGUAGES_ICONS } from "./tech-languages";
import { TECH_FRONTEND_ICONS } from "./tech-frontend";
import { TECH_STYLING_ICONS } from "./tech-styling";
import { TECH_BACKEND_ICONS } from "./tech-backend";
import { TECH_MOBILE_ICONS } from "./tech-mobile";
import { TECH_DATABASE_ICONS } from "./tech-databases";
import { TECH_CLOUD_ICONS } from "./tech-cloud";
import { TECH_DEVOPS_ICONS } from "./tech-devops";
import { TECH_IAC_ICONS } from "./tech-iac";
import { TECH_CICD_ICONS } from "./tech-cicd";
import { TECH_VCS_ICONS } from "./tech-vcs";
import { TECH_PACKAGE_ICONS } from "./tech-packages";
import { TECH_IDE_ICONS } from "./tech-ides";
import { TECH_API_TOOL_ICONS } from "./tech-api-tools";
import { TECH_TESTING_ICONS } from "./tech-testing";
import { TECH_MONITORING_ICONS } from "./tech-monitoring";
import { TECH_AI_PLATFORM_ICONS } from "./tech-ai-platforms";
import { TECH_AUTH_ICONS } from "./tech-auth";
import { TECH_SECURITY_TOOL_ICONS } from "./tech-security-tools";
import { TECH_CMS_ICONS } from "./tech-cms";
import { TECH_DATA_ENG_ICONS } from "./tech-data-eng";
import { TECH_OS_VIRT_ICONS } from "./tech-os-virt";
import { TECH_WEB3_ICONS } from "./tech-web3";
import { TECH_DESIGN_ICONS } from "./tech-design";

export const ALL_ICONS: IconDefinition[] = [
  ...GENERAL_ICONS,
  ...NAVIGATION_ICONS,
  ...DEVELOPMENT_ICONS,
  ...FRAMEWORK_ICONS,
  ...AI_ICONS,
  ...AI_ENGINEERING_ICONS,
  ...BUSINESS_ICONS,
  ...MEDIA_ICONS,
  ...PHOTOGRAPHY_ICONS,
  ...FILES_ICONS,
  ...COMMUNICATION_ICONS,
  ...COLLABORATION_ICONS,
  ...SOCIAL_ICONS,
  ...PRODUCTIVITY_ICONS,
  ...ANALYTICS_ICONS,
  ...ANALYTICS_DATA_ICONS,
  ...ECOMMERCE_ICONS,
  ...WEATHER_ICONS,
  ...UTILITY_ICONS,
  ...SAAS_WORKFLOW_ICONS,
  ...API_PLATFORM_ICONS,
  ...SECURITY_INFRA_ICONS,
  ...SECURITY_COMPLIANCE_ICONS,
  ...FINANCE_ACCOUNTING_ICONS,
  ...LOGISTICS_SUPPLY_ICONS,
  ...EDUCATION_ERP_ICONS,
  ...TECH_LANGUAGES_ICONS,
  ...TECH_FRONTEND_ICONS,
  ...TECH_STYLING_ICONS,
  ...TECH_BACKEND_ICONS,
  ...TECH_MOBILE_ICONS,
  ...TECH_DATABASE_ICONS,
  ...TECH_CLOUD_ICONS,
  ...TECH_DEVOPS_ICONS,
  ...TECH_IAC_ICONS,
  ...TECH_CICD_ICONS,
  ...TECH_VCS_ICONS,
  ...TECH_PACKAGE_ICONS,
  ...TECH_IDE_ICONS,
  ...TECH_API_TOOL_ICONS,
  ...TECH_TESTING_ICONS,
  ...TECH_MONITORING_ICONS,
  ...TECH_AI_PLATFORM_ICONS,
  ...TECH_AUTH_ICONS,
  ...TECH_SECURITY_TOOL_ICONS,
  ...TECH_CMS_ICONS,
  ...TECH_DATA_ENG_ICONS,
  ...TECH_OS_VIRT_ICONS,
  ...TECH_WEB3_ICONS,
  ...TECH_DESIGN_ICONS,
];

const ICONS_BY_NAME = new Map<string, IconDefinition>();

for (const icon of ALL_ICONS) {
  for (const alias of icon.aliases) {
    ICONS_BY_NAME.set(alias.toLowerCase(), icon);
  }
}

for (const icon of ALL_ICONS) {
  ICONS_BY_NAME.set(icon.name.toLowerCase(), icon);
}

export function getIconDefinition(name: string): IconDefinition | undefined {
  return ICONS_BY_NAME.get(name.toLowerCase());
}

export {
  GENERAL_ICONS,
  NAVIGATION_ICONS,
  DEVELOPMENT_ICONS,
  FRAMEWORK_ICONS,
  AI_ICONS,
  AI_ENGINEERING_ICONS,
  BUSINESS_ICONS,
  MEDIA_ICONS,
  PHOTOGRAPHY_ICONS,
  FILES_ICONS,
  COMMUNICATION_ICONS,
  COLLABORATION_ICONS,
  SOCIAL_ICONS,
  PRODUCTIVITY_ICONS,
  ANALYTICS_ICONS,
  ANALYTICS_DATA_ICONS,
  ECOMMERCE_ICONS,
  WEATHER_ICONS,
  UTILITY_ICONS,
  SAAS_WORKFLOW_ICONS,
  API_PLATFORM_ICONS,
  SECURITY_INFRA_ICONS,
  SECURITY_COMPLIANCE_ICONS,
  FINANCE_ACCOUNTING_ICONS,
  LOGISTICS_SUPPLY_ICONS,
  EDUCATION_ERP_ICONS,
  TECH_LANGUAGES_ICONS,
  TECH_FRONTEND_ICONS,
  TECH_STYLING_ICONS,
  TECH_BACKEND_ICONS,
  TECH_MOBILE_ICONS,
  TECH_DATABASE_ICONS,
  TECH_CLOUD_ICONS,
  TECH_DEVOPS_ICONS,
  TECH_IAC_ICONS,
  TECH_CICD_ICONS,
  TECH_VCS_ICONS,
  TECH_PACKAGE_ICONS,
  TECH_IDE_ICONS,
  TECH_API_TOOL_ICONS,
  TECH_TESTING_ICONS,
  TECH_MONITORING_ICONS,
  TECH_AI_PLATFORM_ICONS,
  TECH_AUTH_ICONS,
  TECH_SECURITY_TOOL_ICONS,
  TECH_CMS_ICONS,
  TECH_DATA_ENG_ICONS,
  TECH_OS_VIRT_ICONS,
  TECH_WEB3_ICONS,
  TECH_DESIGN_ICONS,
};
