export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1324" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-132-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.supplydistributionmanagement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1324" as const;
export const ONTOLOGY_DISPLAY_NAME = "Supply Distribution Management Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 1324 (Supply, Distribution and Related Managers) covering SKU inventory, carrier approval, allocation decisions, and governance workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/supply-distribution-management-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SkuInventoryRecord": "entityId",
  "CarrierProfile": "entityId",
  "AllocationProposal": "entityId",
  "GovernanceDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "DistributionRoute": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-allocation": {
    "objectType": "AllocationProposal",
    "primaryKey": "entityId"
  },
  "approve-allocation": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "reject-allocation": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "register-carrier-approval": {
    "objectType": "CarrierProfile",
    "primaryKey": "entityId"
  },
  "update-sku-stock": {
    "objectType": "SkuInventoryRecord",
    "primaryKey": "entityId"
  },
  "activate-distribution-route": {
    "objectType": "DistributionRoute",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
