import { z } from "zod";
/**
 * Delivery options for one destination. Their shape belongs to the
 * destination's channel kind (`@sazabi/notifications` destination options),
 * so this contract only carries them and asks that registry to validate.
 */
export declare const AlertRuleDestinationOptionsSchema: z.ZodRecord<z.ZodString, z.ZodUnknown>;
export declare const AlertRuleDestinationInputSchema: z.ZodObject<{
    channel: z.ZodEnum<{
        better_stack: "better_stack";
        discord_channel: "discord_channel";
        incident_io: "incident_io";
        pagerduty: "pagerduty";
        rootly: "rootly";
        slack_channel: "slack_channel";
        teams_channel: "teams_channel";
        webhook: "webhook";
    }>;
    destinationKey: z.ZodString;
    options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>;
export declare const AlertRuleDestinationSchema: z.ZodObject<{
    id: z.ZodString;
    channel: z.ZodEnum<{
        better_stack: "better_stack";
        discord_channel: "discord_channel";
        incident_io: "incident_io";
        pagerduty: "pagerduty";
        rootly: "rootly";
        slack_channel: "slack_channel";
        teams_channel: "teams_channel";
        webhook: "webhook";
    }>;
    destinationKey: z.ZodString;
    displayName: z.ZodString;
    options: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, z.core.$strip>;
export declare const AlertRuleConditionSchema: z.ZodObject<{
    severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        critical: "critical";
        high: "high";
        low: "low";
        medium: "medium";
    }>>>;
    types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        correctness: "correctness";
        efficiency: "efficiency";
        reliability: "reliability";
        security: "security";
    }>>>;
    teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strict>;
export declare const AlertRuleProjectSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export declare const AlertRuleIdSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    alertRuleId: z.ZodString;
}, z.core.$strict>;
export declare const CreateAlertRuleInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    enabled: z.ZodDefault<z.ZodBoolean>;
    condition: z.ZodDefault<z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
    componentIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
    destinations: z.ZodOptional<z.ZodArray<z.ZodObject<{
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>>;
    sendUpdates: z.ZodDefault<z.ZodBoolean>;
    sendReminders: z.ZodDefault<z.ZodBoolean>;
    sendClosures: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strict>;
export declare const UpdateAlertRuleInputSchema: z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    alertRuleId: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    condition: z.ZodOptional<z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
    componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    sendUpdates: z.ZodOptional<z.ZodBoolean>;
    sendReminders: z.ZodOptional<z.ZodBoolean>;
    sendClosures: z.ZodOptional<z.ZodBoolean>;
    destinations: z.ZodOptional<z.ZodArray<z.ZodObject<{
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>>;
}, z.core.$strict>;
export declare const AlertRuleSchema: z.ZodObject<{
    name: z.ZodString;
    enabled: z.ZodBoolean;
    condition: z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>;
    componentIds: z.ZodArray<z.ZodString>;
    sendUpdates: z.ZodBoolean;
    sendReminders: z.ZodBoolean;
    sendClosures: z.ZodBoolean;
    id: z.ZodString;
    projectId: z.ZodString;
    isDefault: z.ZodBoolean;
    destinations: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        displayName: z.ZodString;
        options: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strip>;
export declare const AlertRuleListSchema: z.ZodObject<{
    rules: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        enabled: z.ZodBoolean;
        condition: z.ZodObject<{
            severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                critical: "critical";
                high: "high";
                low: "low";
                medium: "medium";
            }>>>;
            types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>;
        componentIds: z.ZodArray<z.ZodString>;
        sendUpdates: z.ZodBoolean;
        sendReminders: z.ZodBoolean;
        sendClosures: z.ZodBoolean;
        id: z.ZodString;
        projectId: z.ZodString;
        isDefault: z.ZodBoolean;
        destinations: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            channel: z.ZodEnum<{
                better_stack: "better_stack";
                discord_channel: "discord_channel";
                incident_io: "incident_io";
                pagerduty: "pagerduty";
                rootly: "rootly";
                slack_channel: "slack_channel";
                teams_channel: "teams_channel";
                webhook: "webhook";
            }>;
            destinationKey: z.ZodString;
            displayName: z.ZodString;
            options: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, z.core.$strip>>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>>;
    recordingWithoutDestinations: z.ZodBoolean;
}, z.core.$strip>;
export declare const AlertRuleOptionsSchema: z.ZodObject<{
    destinations: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        displayName: z.ZodString;
        isDeliverable: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    notificationTypes: z.ZodArray<z.ZodObject<{
        notificationType: z.ZodEnum<{
            automation_run_failed: "automation_run_failed";
            issue_ignored: "issue_ignored";
            issue_ongoing: "issue_ongoing";
            issue_rejected: "issue_rejected";
            issue_reopened: "issue_reopened";
            issue_resolved: "issue_resolved";
            issue_triggered: "issue_triggered";
            issue_updated: "issue_updated";
            signal_created: "signal_created";
        }>;
        label: z.ZodString;
        conditions: z.ZodArray<z.ZodEnum<{
            component: "component";
            severity: "severity";
            type: "type";
        }>>;
        channels: z.ZodDefault<z.ZodArray<z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>>>;
    }, z.core.$strip>>;
    components: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        lifecycle: z.ZodEnum<{
            active: "active";
            inactive: "inactive";
            merged: "merged";
        }>;
    }, z.core.$strip>>;
    teams: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        ownedComponentCount: z.ZodNumber;
    }, z.core.$strip>>;
    channelCatalogs: z.ZodOptional<z.ZodObject<{
        slack: z.ZodNullable<z.ZodObject<{
            status: z.ZodEnum<{
                error: "error";
                pending: "pending";
                ready: "ready";
                refreshing: "refreshing";
            }>;
            lastSucceededAt: z.ZodNullable<z.ZodString>;
            isInitialSyncPending: z.ZodBoolean;
        }, z.core.$strip>>;
        microsoftTeams: z.ZodNullable<z.ZodObject<{
            status: z.ZodEnum<{
                error: "error";
                pending: "pending";
                ready: "ready";
                refreshing: "refreshing";
            }>;
            lastSucceededAt: z.ZodNullable<z.ZodString>;
            isInitialSyncPending: z.ZodBoolean;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const DeleteAlertRuleOutputSchema: z.ZodObject<{
    removed: z.ZodBoolean;
}, z.core.$strip>;
export declare const listAlertRules: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    rules: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        enabled: z.ZodBoolean;
        condition: z.ZodObject<{
            severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                critical: "critical";
                high: "high";
                low: "low";
                medium: "medium";
            }>>>;
            types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                correctness: "correctness";
                efficiency: "efficiency";
                reliability: "reliability";
                security: "security";
            }>>>;
            teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>;
        componentIds: z.ZodArray<z.ZodString>;
        sendUpdates: z.ZodBoolean;
        sendReminders: z.ZodBoolean;
        sendClosures: z.ZodBoolean;
        id: z.ZodString;
        projectId: z.ZodString;
        isDefault: z.ZodBoolean;
        destinations: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            channel: z.ZodEnum<{
                better_stack: "better_stack";
                discord_channel: "discord_channel";
                incident_io: "incident_io";
                pagerduty: "pagerduty";
                rootly: "rootly";
                slack_channel: "slack_channel";
                teams_channel: "teams_channel";
                webhook: "webhook";
            }>;
            destinationKey: z.ZodString;
            displayName: z.ZodString;
            options: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, z.core.$strip>>;
        createdAt: z.ZodString;
        updatedAt: z.ZodString;
    }, z.core.$strip>>;
    recordingWithoutDestinations: z.ZodBoolean;
}, z.core.$strip>, "api">;
export declare const getAlertRule: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    alertRuleId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    name: z.ZodString;
    enabled: z.ZodBoolean;
    condition: z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>;
    componentIds: z.ZodArray<z.ZodString>;
    sendUpdates: z.ZodBoolean;
    sendReminders: z.ZodBoolean;
    sendClosures: z.ZodBoolean;
    id: z.ZodString;
    projectId: z.ZodString;
    isDefault: z.ZodBoolean;
    destinations: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        displayName: z.ZodString;
        options: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const getAlertRuleOptions: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    destinations: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        displayName: z.ZodString;
        isDeliverable: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    notificationTypes: z.ZodArray<z.ZodObject<{
        notificationType: z.ZodEnum<{
            automation_run_failed: "automation_run_failed";
            issue_ignored: "issue_ignored";
            issue_ongoing: "issue_ongoing";
            issue_rejected: "issue_rejected";
            issue_reopened: "issue_reopened";
            issue_resolved: "issue_resolved";
            issue_triggered: "issue_triggered";
            issue_updated: "issue_updated";
            signal_created: "signal_created";
        }>;
        label: z.ZodString;
        conditions: z.ZodArray<z.ZodEnum<{
            component: "component";
            severity: "severity";
            type: "type";
        }>>;
        channels: z.ZodDefault<z.ZodArray<z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>>>;
    }, z.core.$strip>>;
    components: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        lifecycle: z.ZodEnum<{
            active: "active";
            inactive: "inactive";
            merged: "merged";
        }>;
    }, z.core.$strip>>;
    teams: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        ownedComponentCount: z.ZodNumber;
    }, z.core.$strip>>;
    channelCatalogs: z.ZodOptional<z.ZodObject<{
        slack: z.ZodNullable<z.ZodObject<{
            status: z.ZodEnum<{
                error: "error";
                pending: "pending";
                ready: "ready";
                refreshing: "refreshing";
            }>;
            lastSucceededAt: z.ZodNullable<z.ZodString>;
            isInitialSyncPending: z.ZodBoolean;
        }, z.core.$strip>>;
        microsoftTeams: z.ZodNullable<z.ZodObject<{
            status: z.ZodEnum<{
                error: "error";
                pending: "pending";
                ready: "ready";
                refreshing: "refreshing";
            }>;
            lastSucceededAt: z.ZodNullable<z.ZodString>;
            isInitialSyncPending: z.ZodBoolean;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
export declare const createAlertRule: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    enabled: z.ZodDefault<z.ZodBoolean>;
    condition: z.ZodDefault<z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
    componentIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
    destinations: z.ZodOptional<z.ZodArray<z.ZodObject<{
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>>;
    sendUpdates: z.ZodDefault<z.ZodBoolean>;
    sendReminders: z.ZodDefault<z.ZodBoolean>;
    sendClosures: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strict>, z.ZodObject<{
    name: z.ZodString;
    enabled: z.ZodBoolean;
    condition: z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>;
    componentIds: z.ZodArray<z.ZodString>;
    sendUpdates: z.ZodBoolean;
    sendReminders: z.ZodBoolean;
    sendClosures: z.ZodBoolean;
    id: z.ZodString;
    projectId: z.ZodString;
    isDefault: z.ZodBoolean;
    destinations: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        displayName: z.ZodString;
        options: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const updateAlertRule: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    alertRuleId: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    enabled: z.ZodOptional<z.ZodBoolean>;
    condition: z.ZodOptional<z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
    componentIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    sendUpdates: z.ZodOptional<z.ZodBoolean>;
    sendReminders: z.ZodOptional<z.ZodBoolean>;
    sendClosures: z.ZodOptional<z.ZodBoolean>;
    destinations: z.ZodOptional<z.ZodArray<z.ZodObject<{
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>>;
}, z.core.$strict>, z.ZodObject<{
    name: z.ZodString;
    enabled: z.ZodBoolean;
    condition: z.ZodObject<{
        severities: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            critical: "critical";
            high: "high";
            low: "low";
            medium: "medium";
        }>>>;
        types: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            correctness: "correctness";
            efficiency: "efficiency";
            reliability: "reliability";
            security: "security";
        }>>>;
        teamIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>;
    componentIds: z.ZodArray<z.ZodString>;
    sendUpdates: z.ZodBoolean;
    sendReminders: z.ZodBoolean;
    sendClosures: z.ZodBoolean;
    id: z.ZodString;
    projectId: z.ZodString;
    isDefault: z.ZodBoolean;
    destinations: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        displayName: z.ZodString;
        options: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, z.core.$strip>, "api">;
export declare const deleteAlertRule: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodOptional<z.ZodString>;
    alertRuleId: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    removed: z.ZodBoolean;
}, z.core.$strip>, "api">;
/** A rule's id, or `default` for the project's default rule (created on first use). */
export declare const AppendAlertRuleTargetSchema: z.ZodUnion<readonly [z.ZodLiteral<"default">, z.ZodString]>;
export declare const AppendAlertRuleDestinationsInputSchema: z.ZodObject<{
    projectId: z.ZodString;
    alertRuleId: z.ZodUnion<readonly [z.ZodLiteral<"default">, z.ZodString]>;
    destinations: z.ZodArray<z.ZodObject<{
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
}, z.core.$strict>;
/** The requested destinations as saved, in request order. */
export declare const AppendAlertRuleDestinationsOutputSchema: z.ZodObject<{
    destinations: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        displayName: z.ZodString;
        options: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const appendAlertRuleDestinations: import("../orpc-contracts/index.js").OperationDefinition<z.ZodObject<{
    projectId: z.ZodString;
    alertRuleId: z.ZodUnion<readonly [z.ZodLiteral<"default">, z.ZodString]>;
    destinations: z.ZodArray<z.ZodObject<{
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
}, z.core.$strict>, z.ZodObject<{
    destinations: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        channel: z.ZodEnum<{
            better_stack: "better_stack";
            discord_channel: "discord_channel";
            incident_io: "incident_io";
            pagerduty: "pagerduty";
            rootly: "rootly";
            slack_channel: "slack_channel";
            teams_channel: "teams_channel";
            webhook: "webhook";
        }>;
        destinationKey: z.ZodString;
        displayName: z.ZodString;
        options: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$strip>>;
}, z.core.$strip>, "api">;
