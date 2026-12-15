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
  description: "Common governed interface for cloud-itonami/app-itonami-sanae under ADR-2608130100 and ADR-0093.",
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

export const objFieldCell = defineObject({
  apiName: "FieldCell",
  displayName: "Field Cell",
  pluralDisplayName: "Field Cells",
  description: "A bounded agricultural field cell managed by sanae robotics, representing a discrete plot for seeding, weeding, or harvest operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellCode: str(),
    regionName: str(),
    areaHectares: dbl(),
    soilType: str(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedingAttestation = defineObject({
  apiName: "SeedingAttestation",
  displayName: "Seeding Attestation",
  pluralDisplayName: "Seeding Attestations",
  description: "A verified record of a precision-seeding operation within a field cell, attesting to seed density, timing, and viability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    seedDensityPerM2: dbl(),
    seedingDate: ts(),
    viabilityScore: dbl(),
    isVerified: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeedingPassRecord = defineObject({
  apiName: "WeedingPassRecord",
  displayName: "Weeding Pass Record",
  pluralDisplayName: "Weeding Pass Records",
  description: "A record of a herbicide-free weeding pass within a field cell, documenting coverage, method, and labour-liberation metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    passId: str(),
    coveragePercent: dbl(),
    passDate: ts(),
    methodCode: str(),
    labourHoursSaved: dbl(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestAttestation = defineObject({
  apiName: "HarvestAttestation",
  displayName: "Harvest Attestation",
  pluralDisplayName: "Harvest Attestations",
  description: "A verified record of a harvest operation within a field cell, attesting to yield, quality, and post-harvest handling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    harvestId: str(),
    yieldTonsPerHectare: dbl(),
    harvestDate: ts(),
    qualityGrade: str(),
    isVerified: bool(),
    storageLocation: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoilRegenerationReport = defineObject({
  apiName: "SoilRegenerationReport",
  displayName: "Soil Regeneration Report",
  pluralDisplayName: "Soil Regeneration Reports",
  description: "An audit report on soil health regeneration within a field cell, tracking nutrient recovery, microbial activity, and erosion metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    nutrientRecoveryIndex: dbl(),
    reportDate: ts(),
    microbialActivityScore: dbl(),
    erosionRiskLevel: str(),
    isAuditComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabourLiberationGate = defineObject({
  apiName: "LabourLiberationGate",
  displayName: "Labour Liberation Gate",
  pluralDisplayName: "Labour Liberation Gates",
  description: "A governance gate that must be satisfied before sanae can deploy live robotic actuation, ensuring displacement-dividend coupling and human oversight.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    gateType: str(),
    isSatisfied: bool(),
    satisfiedDate: ts(),
    requiredApprovals: int(),
    currentApprovals: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellHasSeedingAttestation = defineLink({
  apiName: "cellHasSeedingAttestation",
  one: {
    object: objFieldCell,
    metadata: {
      apiName: "seedingAttestations",
      displayName: "seedingAttestations",
      pluralDisplayName: "seedingAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeedingAttestation,
    metadata: {
      apiName: "fieldCell",
      displayName: "fieldCell",
      pluralDisplayName: "fieldCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellHasWeedingPass = defineLink({
  apiName: "cellHasWeedingPass",
  one: {
    object: objFieldCell,
    metadata: {
      apiName: "weedingPasses",
      displayName: "weedingPasses",
      pluralDisplayName: "weedingPasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeedingPassRecord,
    metadata: {
      apiName: "fieldCell",
      displayName: "fieldCell",
      pluralDisplayName: "fieldCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellHasHarvestAttestation = defineLink({
  apiName: "cellHasHarvestAttestation",
  one: {
    object: objFieldCell,
    metadata: {
      apiName: "harvestAttestations",
      displayName: "harvestAttestations",
      pluralDisplayName: "harvestAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestAttestation,
    metadata: {
      apiName: "fieldCell",
      displayName: "fieldCell",
      pluralDisplayName: "fieldCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellHasSoilRegenerationReport = defineLink({
  apiName: "cellHasSoilRegenerationReport",
  one: {
    object: objFieldCell,
    metadata: {
      apiName: "soilRegenerationReports",
      displayName: "soilRegenerationReports",
      pluralDisplayName: "soilRegenerationReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoilRegenerationReport,
    metadata: {
      apiName: "fieldCell",
      displayName: "fieldCell",
      pluralDisplayName: "fieldCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellGatedByLabourLiberation = defineLink({
  apiName: "cellGatedByLabourLiberation",
  one: {
    object: objFieldCell,
    metadata: {
      apiName: "labourLiberationGates",
      displayName: "labourLiberationGates",
      pluralDisplayName: "labourLiberationGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabourLiberationGate,
    metadata: {
      apiName: "fieldCell",
      displayName: "fieldCell",
      pluralDisplayName: "fieldCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterFieldCell = defineCreateObjectAction({
  objectType: objFieldCell,
  apiName: "register-field-cell",
  displayName: "Register Field Cell",
  description: "Registers a new agricultural field cell into the sanae management system with initial soil and area metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellCode: reqStr(),
    regionName: reqStr(),
    areaHectares: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestSeedingOperation = defineCreateObjectAction({
  objectType: objSeedingAttestation,
  apiName: "attest-seeding-operation",
  displayName: "Attest Seeding Operation",
  description: "Creates a seeding attestation record for a field cell, capturing seed density, timing, and viability metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    seedDensityPerM2: reqDbl(),
    seedingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogWeedingPass = defineCreateObjectAction({
  objectType: objWeedingPassRecord,
  apiName: "log-weeding-pass",
  displayName: "Log Weeding Pass",
  description: "Records a herbicide-free weeding pass against a field cell, including coverage and labour-hours-saved metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    passId: reqStr(),
    coveragePercent: reqDbl(),
    passDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyHarvestAttestation = defineCreateObjectAction({
  objectType: objHarvestAttestation,
  apiName: "certify-harvest-attestation",
  displayName: "Certify Harvest Attestation",
  description: "Creates and cryptographically verifies a harvest attestation for a completed harvest operation in a field cell.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    harvestId: reqStr(),
    yieldTonsPerHectare: reqDbl(),
    harvestDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateSoilRegenerationReport = defineCreateObjectAction({
  objectType: objSoilRegenerationReport,
  apiName: "generate-soil-regeneration-report",
  displayName: "Generate Soil Regeneration Report",
  description: "Produces a soil regeneration audit report for a field cell, measuring nutrient recovery and microbial activity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    nutrientRecoveryIndex: reqDbl(),
    reportDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveLabourLiberationGate = defineCreateObjectAction({
  objectType: objLabourLiberationGate,
  apiName: "approve-labour-liberation-gate",
  displayName: "Approve Labour Liberation Gate",
  description: "Records an approval against a labour liberation gate, incrementing the current approval count toward satisfaction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    gateType: reqStr(),
    isSatisfied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
