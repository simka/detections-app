export type Detection = {
    /** @description primary id (uuid) */
    id?: string;
    /**
     * @description Internal identifier of a customer company/organization
     * @example EyeD-3890128301
     */
    eyed?: string;
    /**
     * @description status of the detection. All detections go through the same stages. A detection will be acknowledged when the security analyst is performing triage. A detection will be resolved after triage is done.
     * @enum {string}
     */
    status?: "triggered" | "acknowledged" | "resolved";
    /**
     * @description resolution status of the detection. If there was malicious action, the resolution status is TP.
     * @enum {string}
     */
    resolutionStatus?: "TP" | "FP";
    /**
     * @description the security vendor that generated the detection
     * @enum {string}
     */
    service?: "mcafee" | "norton_antivirus" | "defender_for_endpoint" | "sentinel";
    /**
     * @description Title of the detection
     * @example Disable or Modify Tools - dllhost.exe
     */
    title?: string;
    /**
     * @description Severity of the detection
     * @enum {string}
     */
    severity?: "low" | "high";
    /**
     * Format: date-time
     * @description Timestamp of creation in our detections-service
     * @example 2023-01-01T00:00:00Z
     */
    createdAt?: string;
    /**
     * Format: date-time
     * @example 2023-01-01T01:00:00Z
     */
    updatedAt?: string;
    /**
     * Format: date-time
     * @description Timestamp of creation in the vendor (e.g. McAfee)
     * @example 2023-01-01T00:05:00Z
     */
    triggeredAt?: string;
    /**
     * Format: date-time
     * @description Timestamp of acknowledgement by security analyst
     * @example 2023-01-01T01:30:00Z
     */
    acknowledgedAt?: string;
    /**
     * @description Email of security analyst
     * @example gandalf@eye.security
     */
    acknowledgedBy?: string;
    /**
     * Format: date-time
     * @description Timestamp of resolve by security analyst
     * @example 2023-01-02T00:00:00Z
     */
    resolvedAt?: string;
    /**
     * @description Email of security analyst
     * @example frodo@eye.security
     */
    resolvedBy?: string;
    /**
     * @description Category of a detection
     * @enum {string}
     */
    categoryRef?: "malicious_behavior_on_a_system" | "unusual_login_or_user_activity" | "execution_with_malicious_intent" | "unusual_software_activity" | "unauthorized_data_access" | "uncategorized";
}

export type Category = NonNullable<Detection["categoryRef"]>
export type SeverityLevel = NonNullable<Detection["severity"]>
export type Service = NonNullable<Detection["service"]>
export type Status = NonNullable<Detection["status"]>