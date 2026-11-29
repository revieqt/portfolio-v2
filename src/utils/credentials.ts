import {
  credentialTypes,
  credentials,
} from "@/src/constants/credentials";
import type { CredentialType } from "@/src/types/credential";

export function getCredentialTypeLabel(type: CredentialType) {
  return (
    credentialTypes.find((item) => item.id === type)?.label ?? type
  );
}

export function getCredentialCount(type: CredentialType) {
  return credentials.filter((credential) => credential.type === type).length;
}
