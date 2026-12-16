import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFieldCell = defineObject({
  apiName: "FieldCell",
  displayName: "Field Cell",
  pluralDisplayName: "Field Cells",
  description: "A bounded agricultural field cell managed by the Sanae robotics organ, representing a discrete plot for seeding, weeding, or harvest operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellId: str(),
    cellName: str(),
    areaHectares: dbl(),
    soilType: str(),
    isActive: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedingAttestation = defineObject({
  apiName: "SeedingAttestation",
  displayName: "Seeding Attestation",
  pluralDisplayName: "Seeding Attestations",
  description: "A governed attestation record documenting a precision seeding operation within a field cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    seedVariety: str(),
    seedingDensity: dbl(),
    operationTimestamp: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeedingPassRecord = defineObject({
  apiName: "WeedingPassRecord",
  displayName: "Weeding Pass Record",
  pluralDisplayName: "Weeding Pass Records",
  description: "A record of a herbicide-free weeding pass executed by the Sanae autonomous weeding cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    passId: str(),
    passTimestamp: ts(),
    areaCoveredHectares: dbl(),
    weedDensityBefore: dbl(),
    weedDensityAfter: dbl(),
    isCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHarvestAttestation = defineObject({
  apiName: "HarvestAttestation",
  displayName: "Harvest Attestation",
  pluralDisplayName: "Harvest Attestations",
  description: "A governed attestation record documenting a harvest operation and yield metrics within a field cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    yieldTonnesPerHectare: dbl(),
    harvestTimestamp: ts(),
    isCertified: bool(),
    grainQualityGrade: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoilRegenerationReport = defineObject({
  apiName: "SoilRegenerationReport",
  displayName: "Soil Regeneration Report",
  pluralDisplayName: "Soil Regeneration Reports",
  description: "An audit report documenting soil health metrics and regeneration outcomes for a field cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    phLevel: dbl(),
    organicMatterPercent: dbl(),
    nutrientIndex: int(),
    reportTimestamp: ts(),
    isRegenerationConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabourLiberationGate = defineObject({
  apiName: "LabourLiberationGate",
  displayName: "Labour Liberation Gate",
  pluralDisplayName: "Labour Liberation Gates",
  description: "A governance gate controlling displacement-dividend coupling for agricultural labour liberation decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    gateStatus: str(),
    labourHoursFreed: int(),
    dividendCouplingRatio: dbl(),
    approvalTimestamp: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "weedingPassRecords",
      displayName: "weedingPassRecords",
      pluralDisplayName: "weedingPassRecords",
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

export const linkHarvestAttestationGatesLabourLiberation = defineLink({
  apiName: "harvestAttestationGatesLabourLiberation",
  one: {
    object: objHarvestAttestation,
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
      apiName: "harvestAttestation",
      displayName: "harvestAttestation",
      pluralDisplayName: "harvestAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sanaeFieldAgricultureRoboticsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sanaeFieldAgricultureRoboticsGovernedRecords",
      displayName: "sanaeFieldAgricultureRoboticsGovernedRecords",
      pluralDisplayName: "sanaeFieldAgricultureRoboticsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldCell,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "sanaeFieldAgricultureRoboticsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sanaeFieldAgricultureRoboticsDomainItems",
      displayName: "sanaeFieldAgricultureRoboticsDomainItems",
      pluralDisplayName: "sanaeFieldAgricultureRoboticsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldCell,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterFieldCell = defineCreateObjectAction({
  objectType: objFieldCell,
  apiName: "register-field-cell",
  displayName: "Register Field Cell",
  description: "Registers a new field cell into the Sanae cultivation registry with initial soil and area parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellId: reqStr(),
    cellName: reqStr(),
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
  description: "Creates a governed attestation for a precision seeding operation, binding the validation digest to execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    seedVariety: reqStr(),
    seedingDensity: reqDbl(),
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
  description: "Records a herbicide-free weeding pass with before-and-after weed density measurements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    passId: reqStr(),
    passTimestamp: reqTs(),
    areaCoveredHectares: reqDbl(),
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
  description: "Certifies a harvest attestation by validating yield metrics and assigning a grain quality grade.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    yieldTonnesPerHectare: reqDbl(),
    harvestTimestamp: reqTs(),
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
  description: "Generates a soil regeneration audit report capturing pH, organic matter, and nutrient index metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    phLevel: reqDbl(),
    organicMatterPercent: reqDbl(),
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
  description: "Approves a labour liberation gate decision, enabling displacement-dividend coupling for freed agricultural labour.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    gateStatus: reqStr(),
    labourHoursFreed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
