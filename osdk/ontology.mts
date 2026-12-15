import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1324 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSkuInventoryRecord = defineObject({
  apiName: "SkuInventoryRecord",
  displayName: "SKU Inventory Record",
  pluralDisplayName: "SKU Inventory Records",
  description: "A registered stock-keeping unit with on-hand quantity and approved carrier set.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    skuCode: str(),
    onHandQuantity: int(),
    approvedCarrierIds: str(),
    lastUpdated: ts(),
    isHazardous: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarrierProfile = defineObject({
  apiName: "CarrierProfile",
  displayName: "Carrier Profile",
  pluralDisplayName: "Carrier Profiles",
  description: "A logistics carrier with approval status and operational scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carrierCode: str(),
    carrierName: str(),
    isApproved: bool(),
    approvalDate: ts(),
    operationalRegion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAllocationProposal = defineObject({
  apiName: "AllocationProposal",
  displayName: "Allocation Proposal",
  pluralDisplayName: "Allocation Proposals",
  description: "A proposed stock allocation from a SKU to a carrier for distribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    requestedQuantity: int(),
    proposedCarrierId: str(),
    status: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A governance decision record capturing approve, hold, or reject outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresEscalation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording state transitions and actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionRoute = defineObject({
  apiName: "DistributionRoute",
  displayName: "Distribution Route",
  pluralDisplayName: "Distribution Routes",
  description: "A defined distribution route connecting a SKU to a carrier for fulfillment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeId: str(),
    originWarehouse: str(),
    destinationRegion: str(),
    estimatedTransitDays: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSkuHasApprovedCarrier = defineLink({
  apiName: "skuHasApprovedCarrier",
  one: {
    object: objSkuInventoryRecord,
    metadata: {
      apiName: "approvedCarriers",
      displayName: "approvedCarriers",
      pluralDisplayName: "approvedCarriers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarrierProfile,
    metadata: {
      apiName: "skuRecords",
      displayName: "skuRecords",
      pluralDisplayName: "skuRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAllocationTargetsSku = defineLink({
  apiName: "allocationTargetsSku",
  one: {
    object: objAllocationProposal,
    metadata: {
      apiName: "allocationProposals",
      displayName: "allocationProposals",
      pluralDisplayName: "allocationProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSkuInventoryRecord,
    metadata: {
      apiName: "skuRecord",
      displayName: "skuRecord",
      pluralDisplayName: "skuRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAllocationAssignedToCarrier = defineLink({
  apiName: "allocationAssignedToCarrier",
  one: {
    object: objAllocationProposal,
    metadata: {
      apiName: "carrierAllocations",
      displayName: "carrierAllocations",
      pluralDisplayName: "carrierAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarrierProfile,
    metadata: {
      apiName: "allocationProposal",
      displayName: "allocationProposal",
      pluralDisplayName: "allocationProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionGovernsAllocation = defineLink({
  apiName: "decisionGovernsAllocation",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAllocationProposal,
    metadata: {
      apiName: "allocationProposal",
      displayName: "allocationProposal",
      pluralDisplayName: "allocationProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteConnectsSkuToCarrier = defineLink({
  apiName: "routeConnectsSkuToCarrier",
  one: {
    object: objDistributionRoute,
    metadata: {
      apiName: "carrierRoutes",
      displayName: "carrierRoutes",
      pluralDisplayName: "carrierRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarrierProfile,
    metadata: {
      apiName: "distributionRoute",
      displayName: "distributionRoute",
      pluralDisplayName: "distributionRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeAllocation = defineCreateObjectAction({
  objectType: objAllocationProposal,
  apiName: "propose-allocation",
  displayName: "Propose Allocation",
  description: "Create a new allocation proposal for a SKU and carrier, validating stock arithmetic and carrier membership.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    requestedQuantity: reqInt(),
    proposedCarrierId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveAllocation = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-allocation",
  displayName: "Approve Allocation",
  description: "Record a governance approval decision for a pending allocation proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectAllocation = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "reject-allocation",
  displayName: "Reject Allocation",
  description: "Record a governance rejection decision with rationale for a pending allocation proposal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCarrierApproval = defineCreateObjectAction({
  objectType: objCarrierProfile,
  apiName: "register-carrier-approval",
  displayName: "Register Carrier Approval",
  description: "Grant or revoke carrier approval status for a carrier profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    carrierCode: reqStr(),
    carrierName: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSkuStock = defineCreateObjectAction({
  objectType: objSkuInventoryRecord,
  apiName: "update-sku-stock",
  displayName: "Update SKU Stock",
  description: "Update the on-hand quantity for a SKU inventory record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    skuCode: reqStr(),
    onHandQuantity: reqInt(),
    approvedCarrierIds: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateDistributionRoute = defineCreateObjectAction({
  objectType: objDistributionRoute,
  apiName: "activate-distribution-route",
  displayName: "Activate Distribution Route",
  description: "Activate or deactivate a distribution route for operational use.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeId: reqStr(),
    originWarehouse: reqStr(),
    destinationRegion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
