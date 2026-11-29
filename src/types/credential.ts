export type CredentialType =
  | "certificate"
  | "badge"
  | "license"
  | "course"
  | "award";

export interface CredentialTypeOption {
  id: CredentialType;
  label: string;
}

export interface Credential {
  id: string;
  type: CredentialType;
  featured?: boolean;
  title: string;
  issuer: string;
  issueDate: string;
  expirationDate: string | null;
  credentialId: string;
  credentialUrl: string;
  description?: string;
  skills?: string[];
  media?: string[];
}

export interface CredentialProps {
  credential: Credential;
}

export interface CredentialImageProps extends CredentialProps {
  featured?: boolean;
}
