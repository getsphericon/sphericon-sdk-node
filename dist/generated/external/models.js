export const ComparedFigure = {
    goal_rate: 'goal_rate',
    click_rate: 'click_rate',
    revenue_per_recipient: 'revenue_per_recipient',
};
export const AbsentFigureReason = {
    no_goal: 'no_goal',
    paths_unlike: 'paths_unlike',
};
export const AbuseMetric = {
    complaint: 'complaint',
    bounce: 'bounce',
};
export const CallbackSetup = {
    registered: 'registered',
    manual: 'manual',
    none: 'none',
};
export const AdLinkStep = {
    paste: 'paste',
    name_campaigns: 'name_campaigns',
    add_to_address: 'add_to_address',
};
export const AdSpendBatchStatus = {
    saved: 'saved',
    failed: 'failed',
};
export const ProblemCode = {
    invalid_request: 'invalid_request',
    invalid_reference: 'invalid_reference',
    unauthorized: 'unauthorized',
    license_required: 'license_required',
    forbidden: 'forbidden',
    organization_token_required: 'organization_token_required',
    api_token_required: 'api_token_required',
    not_found: 'not_found',
    invalid_state: 'invalid_state',
    already_exists: 'already_exists',
    archived: 'archived',
    in_use: 'in_use',
    gone: 'gone',
    payload_too_large: 'payload_too_large',
    input_required: 'input_required',
    rate_limited: 'rate_limited',
    backfill_in_progress: 'backfill_in_progress',
    internal_error: 'internal_error',
    unavailable: 'unavailable',
    not_processed: 'not_processed',
    required: 'required',
    invalid_type: 'invalid_type',
    invalid_value: 'invalid_value',
    unknown_property: 'unknown_property',
    second_factor_required: 'second_factor_required',
    email_verification_required: 'email_verification_required',
    staff_totp_reconfirmation_required: 'staff_totp_reconfirmation_required',
    permission_required: 'permission_required',
    signup_closed: 'signup_closed',
    bot_check_failed: 'bot_check_failed',
    bot_check_unavailable: 'bot_check_unavailable',
    migrations_pending: 'migrations_pending',
    revision_changed: 'revision_changed',
    precondition_required: 'precondition_required',
    idempotency_key_reused: 'idempotency_key_reused',
    idempotency_key_in_use: 'idempotency_key_in_use',
    unknown_api_version: 'unknown_api_version',
    postal_address_required: 'postal_address_required',
    consent_statement_required: 'consent_statement_required',
    local_time_passed: 'local_time_passed',
    unverified_from: 'unverified_from',
    workspace_suspended_in_organization: 'workspace_suspended_in_organization',
    bootstrap_token_spent: 'bootstrap_token_spent',
    confirmation_email_required: 'confirmation_email_required',
    unsubscribe_not_liftable: 'unsubscribe_not_liftable',
    image_storage_not_configured: 'image_storage_not_configured',
    topic_fixed: 'topic_fixed',
    topic_archived: 'topic_archived',
    webhook_endpoint_disabled: 'webhook_endpoint_disabled',
};
export const UsedByKind = {
    broadcast: 'broadcast',
    automation: 'automation',
    segment: 'segment',
    segmentErasure: 'segmentErasure',
    rule: 'rule',
    enrollment: 'enrollment',
    onsiteForm: 'onsiteForm',
    adAudience: 'adAudience',
    workspaceResult: 'workspaceResult',
};
export const ApiVersion = {
    '2026-12-10': '2026-12-10',
};
export const AdSpendOrigin = {
    file: 'file',
    api: 'api',
    manual: 'manual',
    connection: 'connection',
};
export const AdSpendOverlapChoice = {
    replace: 'replace',
    add: 'add',
};
export const AdSpendReadingState = {
    history: 'history',
    following: 'following',
    overlap: 'overlap',
    paused: 'paused',
};
export const SyncRunErrorCode = {
    authorization_rejected: 'authorization_rejected',
    permission_denied: 'permission_denied',
    setup_required: 'setup_required',
    settings_rejected: 'settings_rejected',
    foreign_tables: 'foreign_tables',
    records_rejected: 'records_rejected',
    stream_unsupported: 'stream_unsupported',
    service_unavailable: 'service_unavailable',
    request_refused: 'request_refused',
};
export const AnalyticsEmailRowChannel = {
    email: 'email',
};
export const FigureConfidence = {
    low: 'low',
};
export const AnalyticsSmsRowChannel = {
    sms: 'sms',
};
export const AnalyticsTelegramRowChannel = {
    telegram: 'telegram',
};
export const AnalyticsWhatsAppRowChannel = {
    whatsapp: 'whatsapp',
};
export const AnalyticsInterval = {
    day: 'day',
    week: 'week',
    month: 'month',
};
export const AnalyticsResultChannelName = {
    email: 'email',
    telegram: 'telegram',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const ApiTokenScope = {
    'ad_spend:read': 'ad_spend:read',
    'ad_spend:write': 'ad_spend:write',
    'analytics:read': 'analytics:read',
    'attention:read': 'attention:read',
    'contacts:read': 'contacts:read',
    'contacts:write': 'contacts:write',
    'contacts:export': 'contacts:export',
    'suppressions:write': 'suppressions:write',
    'events:read': 'events:read',
    'events:write': 'events:write',
    'segments:read': 'segments:read',
    'segments:write': 'segments:write',
    'topics:read': 'topics:read',
    'topics:write': 'topics:write',
    'results:read': 'results:read',
    'results:write': 'results:write',
    'broadcasts:read': 'broadcasts:read',
    'broadcasts:write': 'broadcasts:write',
    'automations:read': 'automations:read',
    'automations:write': 'automations:write',
    'enrollments:read': 'enrollments:read',
    'messages:read': 'messages:read',
    'templates:read': 'templates:read',
    'templates:write': 'templates:write',
    'webhooks:read': 'webhooks:read',
    'webhooks:rotate': 'webhooks:rotate',
    'webhooks:test': 'webhooks:test',
    'custom_fields:read': 'custom_fields:read',
    'custom_fields:write': 'custom_fields:write',
    'sending_domains:read': 'sending_domains:read',
    'tracking_domains:read': 'tracking_domains:read',
    'integrations:read': 'integrations:read',
    'emails:send': 'emails:send',
    'broadcasts:send': 'broadcasts:send',
    'automations:publish': 'automations:publish',
    'confirmations:send': 'confirmations:send',
    'mcp:send': 'mcp:send',
    'mcp:persistent_approval': 'mcp:persistent_approval',
    'contacts:import': 'contacts:import',
    'sending_domains:write': 'sending_domains:write',
    'tracking_domains:write': 'tracking_domains:write',
    'integrations:write': 'integrations:write',
    'webhooks:write': 'webhooks:write',
    'contacts:erase': 'contacts:erase',
    'captured_messages:read': 'captured_messages:read',
    'captured_messages:write': 'captured_messages:write',
    'tokens:read': 'tokens:read',
    'tokens:write': 'tokens:write',
    'audit:read': 'audit:read',
};
export const ApplyTagActionType = {
    apply_tag: 'apply_tag',
};
export const ApplyTagActionInputType = {
    apply_tag: 'apply_tag',
};
export const ApplyTagStepType = {
    apply_tag: 'apply_tag',
};
export const ApplyTagStepInputType = {
    apply_tag: 'apply_tag',
};
export const AttentionAutomationObjectType = {
    automation: 'automation',
};
export const AttentionBroadcastObjectType = {
    broadcast: 'broadcast',
};
export const BroadcastChannel = {
    email: 'email',
    telegram: 'telegram',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const AttentionConnectionObjectType = {
    connection: 'connection',
};
export const AttentionEventSourceObjectType = {
    eventSource: 'eventSource',
};
export const AttentionIntegrationObjectType = {
    integration: 'integration',
};
export const AttentionKind = {
    sendingDomainVerificationLost: 'sendingDomainVerificationLost',
    sendingDomainEnvelopeBroken: 'sendingDomainEnvelopeBroken',
    connectionProviderStopped: 'connectionProviderStopped',
    connectionProviderRefused: 'connectionProviderRefused',
    integrationProviderRefused: 'integrationProviderRefused',
    connectionSettingsUnusable: 'connectionSettingsUnusable',
    connectionImportStreamNotOffered: 'connectionImportStreamNotOffered',
    connectionTopicNotOffered: 'connectionTopicNotOffered',
    broadcastHeld: 'broadcastHeld',
    automationCannotSend: 'automationCannotSend',
    deliverabilityWarning: 'deliverabilityWarning',
    sendCapSpent: 'sendCapSpent',
    providerLimitSpent: 'providerLimitSpent',
    scheduledBroadcastOverSendCap: 'scheduledBroadcastOverSendCap',
    scheduledBroadcastOverProviderLimit: 'scheduledBroadcastOverProviderLimit',
    connectionProviderProbation: 'connectionProviderProbation',
    connectionProviderSandbox: 'connectionProviderSandbox',
    connectionProviderSilent: 'connectionProviderSilent',
    enrollmentsFailed: 'enrollmentsFailed',
    broadcastFailed: 'broadcastFailed',
    webhookDisabled: 'webhookDisabled',
    webhookDeliveriesLate: 'webhookDeliveriesLate',
    warehouseFeedFailing: 'warehouseFeedFailing',
    adSpendReadingFailing: 'adSpendReadingFailing',
    adSpendOverlap: 'adSpendOverlap',
    sendingDomainNotBulkReady: 'sendingDomainNotBulkReady',
    integrationNoInboundAdapter: 'integrationNoInboundAdapter',
    integrationSilentIngestHook: 'integrationSilentIngestHook',
    integrationNumberlessMessages: 'integrationNumberlessMessages',
    postalAddressMissing: 'postalAddressMissing',
    consentStatementMissing: 'consentStatementMissing',
    verifiedAddressRuleHeldBack: 'verifiedAddressRuleHeldBack',
    notifyCapReached: 'notifyCapReached',
    mailboxProviderRejectsSendingDomain: 'mailboxProviderRejectsSendingDomain',
    eventSourceQuiet: 'eventSourceQuiet',
    automationTriggerQuiet: 'automationTriggerQuiet',
};
export const AttentionSeverity = {
    blocked: 'blocked',
    degraded: 'degraded',
    notice: 'notice',
};
export const AttentionSendingDomainObjectType = {
    sendingDomain: 'sendingDomain',
};
export const AttentionSendingDomainEnvelopeObjectType = {
    sendingDomainEnvelope: 'sendingDomainEnvelope',
};
export const AttentionWebhookEndpointObjectType = {
    webhookEndpoint: 'webhookEndpoint',
};
export const MailboxProvider = {
    gmail: 'gmail',
    microsoft_consumer: 'microsoft_consumer',
    microsoft_365: 'microsoft_365',
    yahoo: 'yahoo',
    icloud: 'icloud',
    other: 'other',
};
export const HoldReason = {
    workspace_suspended: 'workspace_suspended',
    workspace_pending_deletion: 'workspace_pending_deletion',
    staff_hold: 'staff_hold',
    no_integration: 'no_integration',
    no_connection: 'no_connection',
    unverified_domain: 'unverified_domain',
    provider_stopped: 'provider_stopped',
    provider_refused: 'provider_refused',
    settings_unusable: 'settings_unusable',
    template_unavailable: 'template_unavailable',
    high_bounces: 'high_bounces',
    content_refused: 'content_refused',
};
export const AttentionObjectType = {
    sendingDomain: 'sendingDomain',
    sendingDomainEnvelope: 'sendingDomainEnvelope',
    integration: 'integration',
    connection: 'connection',
    broadcast: 'broadcast',
    automation: 'automation',
    webhookEndpoint: 'webhookEndpoint',
    eventSource: 'eventSource',
};
export const AttentionOpenedWebhookEventType = {
    needs_attentionopened: 'needs_attention.opened',
};
export const AttentionWebhookObjectType = {
    sendingDomain: 'sendingDomain',
    sendingDomainEnvelope: 'sendingDomainEnvelope',
    integration: 'integration',
    connection: 'connection',
    broadcast: 'broadcast',
    automation: 'automation',
    webhookEndpoint: 'webhookEndpoint',
    eventSource: 'eventSource',
    workspace: 'workspace',
};
export const AttentionResolvedWebhookEventType = {
    needs_attentionresolved: 'needs_attention.resolved',
};
export const AttentionWebhookKind = {
    sendingDomainVerificationLost: 'sendingDomainVerificationLost',
    sendingDomainEnvelopeBroken: 'sendingDomainEnvelopeBroken',
    connectionProviderStopped: 'connectionProviderStopped',
    connectionProviderRefused: 'connectionProviderRefused',
    integrationProviderRefused: 'integrationProviderRefused',
    connectionSettingsUnusable: 'connectionSettingsUnusable',
    connectionImportStreamNotOffered: 'connectionImportStreamNotOffered',
    connectionTopicNotOffered: 'connectionTopicNotOffered',
    broadcastHeld: 'broadcastHeld',
    automationCannotSend: 'automationCannotSend',
    deliverabilityWarning: 'deliverabilityWarning',
    sendCapSpent: 'sendCapSpent',
    providerLimitSpent: 'providerLimitSpent',
    scheduledBroadcastOverSendCap: 'scheduledBroadcastOverSendCap',
    scheduledBroadcastOverProviderLimit: 'scheduledBroadcastOverProviderLimit',
    connectionProviderProbation: 'connectionProviderProbation',
    connectionProviderSandbox: 'connectionProviderSandbox',
    connectionProviderSilent: 'connectionProviderSilent',
    enrollmentsFailed: 'enrollmentsFailed',
    broadcastFailed: 'broadcastFailed',
    webhookDisabled: 'webhookDisabled',
    webhookDeliveriesLate: 'webhookDeliveriesLate',
    warehouseFeedFailing: 'warehouseFeedFailing',
    adSpendReadingFailing: 'adSpendReadingFailing',
    adSpendOverlap: 'adSpendOverlap',
    sendingDomainNotBulkReady: 'sendingDomainNotBulkReady',
    integrationNoInboundAdapter: 'integrationNoInboundAdapter',
    integrationSilentIngestHook: 'integrationSilentIngestHook',
    integrationNumberlessMessages: 'integrationNumberlessMessages',
    postalAddressMissing: 'postalAddressMissing',
    consentStatementMissing: 'consentStatementMissing',
    verifiedAddressRuleHeldBack: 'verifiedAddressRuleHeldBack',
    notifyCapReached: 'notifyCapReached',
    mailboxProviderRejectsSendingDomain: 'mailboxProviderRejectsSendingDomain',
    eventSourceQuiet: 'eventSourceQuiet',
    automationTriggerQuiet: 'automationTriggerQuiet',
    workspaceSuspended: 'workspaceSuspended',
    staffHold: 'staffHold',
};
export const AttributeLeafKind = {
    attribute: 'attribute',
};
export const ContactAttribute = {
    email: 'email',
    phone: 'phone',
    subject_id: 'subject_id',
    first_name: 'first_name',
    last_name: 'last_name',
    time_zone: 'time_zone',
    country: 'country',
    locale: 'locale',
    city: 'city',
};
export const TextTestKind = {
    text: 'text',
};
export const TextOperator = {
    eq: 'eq',
    neq: 'neq',
    contains: 'contains',
    beginsWith: 'beginsWith',
};
export const PresenceTestKind = {
    presence: 'presence',
};
export const PresenceOperator = {
    set: 'set',
    notSet: 'notSet',
};
export const AttributeLeafInputKind = {
    attribute: 'attribute',
};
export const TextTestInputKind = {
    text: 'text',
};
export const PresenceTestInputKind = {
    presence: 'presence',
};
export const AuditAction = {
    ad_audienceenable: 'ad_audience.enable',
    ad_audiencetake_version: 'ad_audience.take_version',
    ad_audienceturn_off: 'ad_audience.turn_off',
    ad_audienceleave: 'ad_audience.leave',
    warehouse_feedenable: 'warehouse_feed.enable',
    warehouse_feedpause: 'warehouse_feed.pause',
    warehouse_feedresume: 'warehouse_feed.resume',
    warehouse_feedupdate: 'warehouse_feed.update',
    warehouse_feedturn_off: 'warehouse_feed.turn_off',
    warehouse_feedstart_over: 'warehouse_feed.start_over',
    ad_spend_readingenable: 'ad_spend_reading.enable',
    ad_spend_readingsettle_overlap: 'ad_spend_reading.settle_overlap',
    ad_spend_readingturn_off: 'ad_spend_reading.turn_off',
    api_tokenbootstrap: 'api_token.bootstrap',
    connectionconfigure: 'connection.configure',
    connectionsetup_failed: 'connection.setup_failed',
    connectionbusiness_event_delivery_retry: 'connection.business_event_delivery_retry',
    connectionbusiness_event_delivery_discard: 'connection.business_event_delivery_discard',
    connectionbusiness_event_delivery_acknowledge: 'connection.business_event_delivery_acknowledge',
    connectioncreate: 'connection.create',
    connectionupdate: 'connection.update',
    connectiondelete: 'connection.delete',
    connectiondiscard: 'connection.discard',
    membershipupdate: 'membership.update',
    membershipdeactivate: 'membership.deactivate',
    membershipreactivate: 'membership.reactivate',
    membershiptake_ownership: 'membership.take_ownership',
    membershipdelete: 'membership.delete',
    membershipdomain_join: 'membership.domain_join',
    membershiplink_join: 'membership.link_join',
    join_linkcreate: 'join_link.create',
    join_linkrevoke: 'join_link.revoke',
    invitationcreate: 'invitation.create',
    invitationaccept: 'invitation.accept',
    invitationrevoke: 'invitation.revoke',
    userlogin: 'user.login',
    useridentity_link: 'user.identity_link',
    useridentity_unlink: 'user.identity_unlink',
    useremail_verify: 'user.email_verify',
    userpassword_change: 'user.password_change',
    usersign_out_everywhere: 'user.sign_out_everywhere',
    usersecond_factor_enroll: 'user.second_factor_enroll',
    usersecond_factor_disable: 'user.second_factor_disable',
    usersecond_factor_reset: 'user.second_factor_reset',
    userrecovery_codes_regenerate: 'user.recovery_codes_regenerate',
    userrecovery_code_use: 'user.recovery_code_use',
    workspacecreate: 'workspace.create',
    workspaceupdate: 'workspace.update',
    workspacemarketing_email_armed: 'workspace.marketing_email_armed',
    workspacedelete: 'workspace.delete',
    workspacerestore: 'workspace.restore',
    workspacesuspend: 'workspace.suspend',
    workspaceunsuspend: 'workspace.unsuspend',
    workspaceabuse_exempt: 'workspace.abuse_exempt',
    workspaceabuse_unexempt: 'workspace.abuse_unexempt',
    workspacesend_cap_change: 'workspace.send_cap_change',
    workspacesending_rules_change: 'workspace.sending_rules_change',
    workspacecontrol_group_change: 'workspace.control_group_change',
    contactimport: 'contact.import',
    segmenterasure: 'segment.erasure',
    contacterasure: 'contact.erasure',
    contactexport: 'contact.export',
    unsubscribelift: 'unsubscribe.lift',
    audit_logexport: 'audit_log.export',
    webhook_endpointtest: 'webhook_endpoint.test',
    api_tokencreate: 'api_token.create',
    api_tokenupdate: 'api_token.update',
    api_tokendelete: 'api_token.delete',
    event_sourcecreate: 'event_source.create',
    event_sourceupdate: 'event_source.update',
    event_sourcedelete: 'event_source.delete',
    event_source_inputcreate: 'event_source_input.create',
    event_source_inputupdate: 'event_source_input.update',
    event_source_inputarchive: 'event_source_input.archive',
    event_source_inputunarchive: 'event_source_input.unarchive',
    event_source_inputdelete: 'event_source_input.delete',
    event_source_keycreate: 'event_source_key.create',
    event_source_keyupdate: 'event_source_key.update',
    event_source_keydelete: 'event_source_key.delete',
    integration_key_rotationcreate: 'integration_key_rotation.create',
    integration_key_rotationupdate: 'integration_key_rotation.update',
    integration_key_rotationdelete: 'integration_key_rotation.delete',
    automationcreate: 'automation.create',
    automationupdate: 'automation.update',
    automationdelete: 'automation.delete',
    automationarchive: 'automation.archive',
    automationunarchive: 'automation.unarchive',
    automationpublish: 'automation.publish',
    automationrevert: 'automation.revert',
    automationdeactivate: 'automation.deactivate',
    brand_kitcreate: 'brand_kit.create',
    brand_kitupdate: 'brand_kit.update',
    brand_kitdelete: 'brand_kit.delete',
    broadcastcreate: 'broadcast.create',
    broadcastupdate: 'broadcast.update',
    broadcastdelete: 'broadcast.delete',
    broadcastarchive: 'broadcast.archive',
    broadcastunarchive: 'broadcast.unarchive',
    contactcreate: 'contact.create',
    contactupdate: 'contact.update',
    contactdelete: 'contact.delete',
    custom_fieldcreate: 'custom_field.create',
    custom_fieldupdate: 'custom_field.update',
    custom_fielddelete: 'custom_field.delete',
    templatecreate: 'template.create',
    templateupdate: 'template.update',
    templatedelete: 'template.delete',
    holdcreate: 'hold.create',
    holdupdate: 'hold.update',
    holddelete: 'hold.delete',
    identity_secretcreate: 'identity_secret.create',
    identity_secretupdate: 'identity_secret.update',
    identity_secretdelete: 'identity_secret.delete',
    integrationcreate: 'integration.create',
    integrationupdate: 'integration.update',
    integrationdelete: 'integration.delete',
    integrationdiscard: 'integration.discard',
    join_domaincreate: 'join_domain.create',
    join_domainupdate: 'join_domain.update',
    join_domaindelete: 'join_domain.delete',
    onsite_formcreate: 'onsite_form.create',
    onsite_formupdate: 'onsite_form.update',
    onsite_formdelete: 'onsite_form.delete',
    onsite_formarchive: 'onsite_form.archive',
    onsite_formunarchive: 'onsite_form.unarchive',
    onsite_formpublish: 'onsite_form.publish',
    onsite_formrevert: 'onsite_form.revert',
    onsite_formdeactivate: 'onsite_form.deactivate',
    rulecreate: 'rule.create',
    ruleupdate: 'rule.update',
    ruledelete: 'rule.delete',
    rulediscard: 'rule.discard',
    rulepublish: 'rule.publish',
    rulerevert: 'rule.revert',
    ruledeactivate: 'rule.deactivate',
    segmentcreate: 'segment.create',
    segmentupdate: 'segment.update',
    segmentdelete: 'segment.delete',
    segmentarchive: 'segment.archive',
    segmentunarchive: 'segment.unarchive',
    sending_domaincreate: 'sending_domain.create',
    sending_domainupdate: 'sending_domain.update',
    sending_domaindelete: 'sending_domain.delete',
    sending_domaindiscard: 'sending_domain.discard',
    tagcreate: 'tag.create',
    tagupdate: 'tag.update',
    tagdelete: 'tag.delete',
    topiccreate: 'topic.create',
    topicupdate: 'topic.update',
    topicdelete: 'topic.delete',
    topicarchive: 'topic.archive',
    topicunarchive: 'topic.unarchive',
    tracking_domaincreate: 'tracking_domain.create',
    tracking_domainupdate: 'tracking_domain.update',
    tracking_domaindelete: 'tracking_domain.delete',
    webhook_endpointcreate: 'webhook_endpoint.create',
    webhook_endpointupdate: 'webhook_endpoint.update',
    webhook_endpointdelete: 'webhook_endpoint.delete',
    ad_spendimport: 'ad_spend.import',
    ad_spendundo_import: 'ad_spend.undo_import',
    ad_spenddelete: 'ad_spend.delete',
    ad_spend_entrycreate: 'ad_spend_entry.create',
    ad_spend_entryupdate: 'ad_spend_entry.update',
    ad_spend_entrydelete: 'ad_spend_entry.delete',
    workspace_resultcreate: 'workspace_result.create',
    workspace_resultupdate: 'workspace_result.update',
    workspace_resultdelete: 'workspace_result.delete',
};
export const AuditActorKind = {
    user: 'user',
    api_token: 'api_token',
    organization_token: 'organization_token',
    staff: 'staff',
    system: 'system',
};
export const AuditCredentialKind = {
    session: 'session',
    personal_token: 'personal_token',
    agent_connection: 'agent_connection',
    api_token: 'api_token',
    organization_token: 'organization_token',
};
export const AuditEntryWebhookEventType = {
    auditentry: 'audit.entry',
};
export const AuthorKind = {
    user: 'user',
    api_token: 'api_token',
    agent_connection: 'agent_connection',
};
export const AutomationActivityState = {
    active: 'active',
    inactive: 'inactive',
};
export const AutomationEmailFiguresChannel = {
    email: 'email',
};
export const AutomationSmsFiguresChannel = {
    sms: 'sms',
};
export const AutomationTelegramFiguresChannel = {
    telegram: 'telegram',
};
export const AutomationWhatsAppFiguresChannel = {
    whatsapp: 'whatsapp',
};
export const ChannelStateChannel = {
    email: 'email',
    telegram: 'telegram',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const AutomationCompletedHistoryEventAction = {
    automationcompleted: 'automation.completed',
};
export const AutomationCompletedWebhookEventType = {
    automationcompleted: 'automation.completed',
};
export const HostUse = {
    link: 'link',
    image: 'image',
    http: 'http',
};
export const AutomationStructuralWarningCode = {
    purchase_ending_missing: 'purchase_ending_missing',
    send_before_wait: 'send_before_wait',
    repeat_order_skipped: 'repeat_order_skipped',
};
export const AutomationWarningSetting = {
    exitEvents: 'exitEvents',
    entryPolicy: 'entryPolicy',
};
export const AutomationEnrolledHistoryEventAction = {
    automationenrolled: 'automation.enrolled',
};
export const AutomationEnrolledWebhookEventType = {
    automationenrolled: 'automation.enrolled',
};
export const AutomationExitAction = {
    onsite_formclicked: 'onsite_form.clicked',
    onsite_formsubmitted: 'onsite_form.submitted',
    contactcreated: 'contact.created',
    messageclicked: 'message.clicked',
    messagedelivered: 'message.delivered',
    messageundelivered: 'message.undelivered',
    emailopened: 'email.opened',
    emailunsubscribed: 'email.unsubscribed',
    emailconfirmed: 'email.confirmed',
    emailverified: 'email.verified',
    contacttagged: 'contact.tagged',
    contactuntagged: 'contact.untagged',
    contactfield_changed: 'contact.field_changed',
    automationenrolled: 'automation.enrolled',
    automationcompleted: 'automation.completed',
    automationgoal_reached: 'automation.goal_reached',
    automationexited: 'automation.exited',
    telegrambound: 'telegram.bound',
    telegramreceived: 'telegram.received',
    telegramunsubscribed: 'telegram.unsubscribed',
    smsreceived: 'sms.received',
    smsconfirmed: 'sms.confirmed',
    smsunsubscribed: 'sms.unsubscribed',
    whatsappreceived: 'whatsapp.received',
    whatsappconfirmed: 'whatsapp.confirmed',
    whatsappunsubscribed: 'whatsapp.unsubscribed',
    whatsappnumber_changed: 'whatsapp.number_changed',
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
};
export const AutomationExitSystemSelectionKind = {
    system: 'system',
};
export const CustomerEventSelectionKind = {
    customer: 'customer',
};
export const InstanceActivityEventSelectionKind = {
    instanceActivity: 'instanceActivity',
};
export const InstanceActivityAction = {
    instance_activitysignup_started: 'instance_activity.signup_started',
    instance_activityemail_confirmed: 'instance_activity.email_confirmed',
    instance_activityworkspace_created: 'instance_activity.workspace_created',
    instance_activitysending_domain_verified: 'instance_activity.sending_domain_verified',
    instance_activityautomation_created: 'instance_activity.automation_created',
    instance_activityautomation_published: 'instance_activity.automation_published',
    instance_activitybroadcast_created: 'instance_activity.broadcast_created',
    instance_activitybroadcast_sending_started: 'instance_activity.broadcast_sending_started',
};
export const EventFilterKind = {
    group: 'group',
};
export const ConditionCombinator = {
    and: 'and',
    or: 'or',
};
export const FilterPropertyLeafKind = {
    property: 'property',
};
export const NumberTestKind = {
    number: 'number',
};
export const NumberOperator = {
    gt: 'gt',
    gte: 'gte',
    lt: 'lt',
    lte: 'lte',
};
export const BooleanPropertyTestKind = {
    boolean: 'boolean',
};
export const BooleanPropertyOperator = {
    isTrue: 'isTrue',
    isFalse: 'isFalse',
};
export const ListTestKind = {
    list: 'list',
};
export const ElementFilterKind = {
    group: 'group',
};
export const ElementPropertyLeafKind = {
    property: 'property',
};
export const SentByLeafKind = {
    sentBy: 'sentBy',
};
export const MessageSender = {
    broadcast: 'broadcast',
    automation: 'automation',
};
export const AutomationExitSystemSelectionInputKind = {
    system: 'system',
};
export const CustomerEventSelectionInputKind = {
    customer: 'customer',
};
export const InstanceActivityEventSelectionInputKind = {
    instanceActivity: 'instanceActivity',
};
export const EventFilterInputKind = {
    group: 'group',
};
export const FilterPropertyLeafInputKind = {
    property: 'property',
};
export const NumberTestInputKind = {
    number: 'number',
};
export const BooleanPropertyTestInputKind = {
    boolean: 'boolean',
};
export const ListTestInputKind = {
    list: 'list',
};
export const ElementFilterInputKind = {
    group: 'group',
};
export const ElementPropertyLeafInputKind = {
    property: 'property',
};
export const SentByLeafInputKind = {
    sentBy: 'sentBy',
};
export const AutomationExitedHistoryEventAction = {
    automationexited: 'automation.exited',
};
export const EnrollmentExitReason = {
    configured: 'configured',
    deactivated: 'deactivated',
    direct: 'direct',
    telegram_link: 'telegram_link',
    merged: 'merged',
};
export const AutomationExitedWebhookEventType = {
    automationexited: 'automation.exited',
};
export const AutomationFailedHistoryEventAction = {
    automationfailed: 'automation.failed',
};
export const EnrollmentFailureKind = {
    timeout: 'timeout',
    blocked_address: 'blocked_address',
    http_status: 'http_status',
    dns: 'dns',
    connection_refused: 'connection_refused',
    connection_reset: 'connection_reset',
    tls: 'tls',
    protocol: 'protocol',
    network: 'network',
    execution: 'execution',
    invalid_body: 'invalid_body',
};
export const AutomationFailedWebhookEventType = {
    automationfailed: 'automation.failed',
};
export const AutomationGoalAction = {
    onsite_formclicked: 'onsite_form.clicked',
    onsite_formsubmitted: 'onsite_form.submitted',
    contactcreated: 'contact.created',
    messageclicked: 'message.clicked',
    messagedelivered: 'message.delivered',
    messageundelivered: 'message.undelivered',
    emailopened: 'email.opened',
    emailunsubscribed: 'email.unsubscribed',
    emailconfirmed: 'email.confirmed',
    emailverified: 'email.verified',
    contacttagged: 'contact.tagged',
    contactuntagged: 'contact.untagged',
    contactfield_changed: 'contact.field_changed',
    automationenrolled: 'automation.enrolled',
    automationcompleted: 'automation.completed',
    automationgoal_reached: 'automation.goal_reached',
    automationexited: 'automation.exited',
    telegrambound: 'telegram.bound',
    telegramreceived: 'telegram.received',
    telegramunsubscribed: 'telegram.unsubscribed',
    smsreceived: 'sms.received',
    smsconfirmed: 'sms.confirmed',
    smsunsubscribed: 'sms.unsubscribed',
    whatsappreceived: 'whatsapp.received',
    whatsappconfirmed: 'whatsapp.confirmed',
    whatsappunsubscribed: 'whatsapp.unsubscribed',
    whatsappnumber_changed: 'whatsapp.number_changed',
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
};
export const AutomationGoalReachedHistoryEventAction = {
    automationgoal_reached: 'automation.goal_reached',
};
export const AutomationGoalReachedWebhookEventType = {
    automationgoal_reached: 'automation.goal_reached',
};
export const AutomationGoalSystemSelectionKind = {
    system: 'system',
};
export const AutomationGoalSystemSelectionInputKind = {
    system: 'system',
};
export const AutomationHttpErrorKind = {
    invalid_body: 'invalid_body',
};
export const EmailStepType = {
    email: 'email',
};
export const TelegramStepType = {
    telegram: 'telegram',
};
export const SmsStepType = {
    sms: 'sms',
};
export const WhatsAppStepType = {
    whatsapp: 'whatsapp',
};
export const WhatsAppMediaKind = {
    image: 'image',
    video: 'video',
    document: 'document',
};
export const WaitStepType = {
    wait: 'wait',
};
export const WaitUntilStepType = {
    wait_until: 'wait_until',
};
export const WaitUntilTimeOfDayForm = {
    time_of_day: 'time_of_day',
};
export const Weekday = {
    monday: 'monday',
    tuesday: 'tuesday',
    wednesday: 'wednesday',
    thursday: 'thursday',
    friday: 'friday',
    saturday: 'saturday',
    sunday: 'sunday',
};
export const WaitUntilDateForm = {
    date: 'date',
};
export const BirthdayDateFieldKind = {
    birthday: 'birthday',
};
export const CustomFieldDateFieldKind = {
    customField: 'customField',
};
export const DateRecurrence = {
    yearly: 'yearly',
    once: 'once',
};
export const RemoveTagStepType = {
    remove_tag: 'remove_tag',
};
export const HttpStepType = {
    http: 'http',
};
export const EndStepType = {
    end: 'end',
};
export const BranchStepType = {
    branch: 'branch',
};
export const BranchConditionKind = {
    group: 'group',
};
export const BirthdayLeafKind = {
    birthday: 'birthday',
};
export const MomentTestKind = {
    moment: 'moment',
};
export const MomentOperator = {
    before: 'before',
    after: 'after',
};
export const WithinLastTestKind = {
    withinLast: 'withinLast',
};
export const TagLeafKind = {
    tag: 'tag',
};
export const HasOperator = {
    has: 'has',
    doesNotHave: 'doesNotHave',
};
export const ChannelStateLeafKind = {
    channelState: 'channelState',
};
export const ChannelStateOperator = {
    is: 'is',
    isNot: 'isNot',
};
export const ChannelState = {
    none: 'none',
    may_receive: 'may_receive',
    needs_confirmation: 'needs_confirmation',
    not_verified: 'not_verified',
    opted_out: 'opted_out',
    suppressed: 'suppressed',
};
export const EngagementTrackingLeafKind = {
    engagementTracking: 'engagementTracking',
};
export const EngagementTrackingChannel = {
    email: 'email',
    telegram: 'telegram',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const EngagementTrackingStateTestKind = {
    text: 'text',
};
export const StateOperator = {
    eq: 'eq',
    neq: 'neq',
};
export const EngagementTrackingState = {
    granted: 'granted',
    denied: 'denied',
};
export const SourceLeafKind = {
    source: 'source',
};
export const SourcePosition = {
    first: 'first',
    last: 'last',
};
export const SourceKindStateTestKind = {
    text: 'text',
};
export const ContactSourceKind = {
    paid_search: 'paid_search',
    paid_social: 'paid_social',
    paid_other: 'paid_other',
    organic_search: 'organic_search',
    organic_social: 'organic_social',
    email: 'email',
    message: 'message',
    ai_assistant: 'ai_assistant',
    referral: 'referral',
    direct: 'direct',
};
export const SourceDetailLeafKind = {
    sourceDetail: 'sourceDetail',
};
export const SourceDetail = {
    campaignId: 'campaignId',
    campaignName: 'campaignName',
    utmSource: 'utmSource',
    utmMedium: 'utmMedium',
    utmTerm: 'utmTerm',
    utmContent: 'utmContent',
    referrer: 'referrer',
};
export const CustomFieldLeafKind = {
    customField: 'customField',
};
export const EventLeafKind = {
    event: 'event',
};
export const CountSystemEventSelectionKind = {
    system: 'system',
};
export const CountSystemEventAction = {
    onsite_formshown: 'onsite_form.shown',
    onsite_formclosed: 'onsite_form.closed',
    onsite_formclicked: 'onsite_form.clicked',
    onsite_formsubmitted: 'onsite_form.submitted',
    visitstarted: 'visit.started',
    contactcreated: 'contact.created',
    messageclicked: 'message.clicked',
    messagesent: 'message.sent',
    messageskipped: 'message.skipped',
    messagefailed: 'message.failed',
    messageunconfirmed: 'message.unconfirmed',
    messagedelivered: 'message.delivered',
    messageundelivered: 'message.undelivered',
    emaildelayed: 'email.delayed',
    emaildropped: 'email.dropped',
    emailopened: 'email.opened',
    emailunsubscribed: 'email.unsubscribed',
    emailbounced: 'email.bounced',
    emailcomplained: 'email.complained',
    emailconfirmed: 'email.confirmed',
    emailverified: 'email.verified',
    contacttagged: 'contact.tagged',
    contactuntagged: 'contact.untagged',
    contactfield_changed: 'contact.field_changed',
    automationenrolled: 'automation.enrolled',
    automationcompleted: 'automation.completed',
    automationgoal_reached: 'automation.goal_reached',
    automationexited: 'automation.exited',
    automationfailed: 'automation.failed',
    telegrambound: 'telegram.bound',
    telegramunbound: 'telegram.unbound',
    telegramreceived: 'telegram.received',
    telegramunsubscribed: 'telegram.unsubscribed',
    telegramresubscribed: 'telegram.resubscribed',
    smsreceived: 'sms.received',
    smsconfirmed: 'sms.confirmed',
    smsunsubscribed: 'sms.unsubscribed',
    whatsappreceived: 'whatsapp.received',
    whatsappread: 'whatsapp.read',
    whatsappconfirmed: 'whatsapp.confirmed',
    whatsappunsubscribed: 'whatsapp.unsubscribed',
    whatsappresubscribed: 'whatsapp.resubscribed',
    whatsappnumber_changed: 'whatsapp.number_changed',
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
    emailresubscribed: 'email.resubscribed',
};
export const EventCountOperator = {
    atLeast: 'atLeast',
    atMost: 'atMost',
};
export const OrderLeafKind = {
    order: 'order',
};
export const OrderCountTestMeasure = {
    count: 'count',
};
export const LineFilterKind = {
    group: 'group',
};
export const LineFilterPropertyLeafKind = {
    property: 'property',
};
export const LineKey = {
    product_id: 'product_id',
    sku: 'sku',
    name: 'name',
    category: 'category',
    brand: 'brand',
    variant: 'variant',
    quantity: 'quantity',
    price: 'price',
};
export const OrderRevenueTestMeasure = {
    revenue: 'revenue',
};
export const OrderLastTestMeasure = {
    last: 'last',
};
export const BranchPropertyLeafKind = {
    property: 'property',
};
export const TriggerSourceKind = {
    trigger: 'trigger',
};
export const AwaitedSourceKind = {
    awaited: 'awaited',
};
export const HttpSourceKind = {
    http: 'http',
};
export const StepMessageLeafKind = {
    stepMessage: 'stepMessage',
};
export const MessageEngagement = {
    opened: 'opened',
    clicked: 'clicked',
};
export const SplitStepType = {
    split: 'split',
};
export const WaitForEventStepType = {
    wait_for_event: 'wait_for_event',
};
export const AwaitedEventKind = {
    event: 'event',
};
export const AutomationWaitSystemSelectionKind = {
    system: 'system',
};
export const AutomationWaitAction = {
    onsite_formclicked: 'onsite_form.clicked',
    onsite_formsubmitted: 'onsite_form.submitted',
    contactcreated: 'contact.created',
    messageclicked: 'message.clicked',
    messagedelivered: 'message.delivered',
    messageundelivered: 'message.undelivered',
    emailopened: 'email.opened',
    emailunsubscribed: 'email.unsubscribed',
    emailconfirmed: 'email.confirmed',
    emailverified: 'email.verified',
    contacttagged: 'contact.tagged',
    contactuntagged: 'contact.untagged',
    contactfield_changed: 'contact.field_changed',
    automationenrolled: 'automation.enrolled',
    automationcompleted: 'automation.completed',
    automationgoal_reached: 'automation.goal_reached',
    automationexited: 'automation.exited',
    telegrambound: 'telegram.bound',
    telegramreceived: 'telegram.received',
    telegramunsubscribed: 'telegram.unsubscribed',
    smsreceived: 'sms.received',
    smsconfirmed: 'sms.confirmed',
    smsunsubscribed: 'sms.unsubscribed',
    whatsappreceived: 'whatsapp.received',
    whatsappconfirmed: 'whatsapp.confirmed',
    whatsappunsubscribed: 'whatsapp.unsubscribed',
    whatsappnumber_changed: 'whatsapp.number_changed',
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
};
export const WaitForEventConditionKind = {
    group: 'group',
};
export const WaitForEventPropertyLeafKind = {
    property: 'property',
};
export const AwaitedMessageKind = {
    message: 'message',
};
export const EnrollStepType = {
    enroll: 'enroll',
};
export const SetFieldStepType = {
    set_field: 'set_field',
};
export const SetFieldLiteralKind = {
    literal: 'literal',
};
export const SetFieldClearKind = {
    clear: 'clear',
};
export const SetFieldStepPropertyKind = {
    property: 'property',
};
export const NotifyStepType = {
    notify: 'notify',
};
export const RecordOptOutStepType = {
    record_opt_out: 'record_opt_out',
};
export const SendingSourceKind = {
    everything: 'everything',
    broadcasts: 'broadcasts',
    automation: 'automation',
    topic: 'topic',
};
export const EmailStepInputType = {
    email: 'email',
};
export const TelegramStepInputType = {
    telegram: 'telegram',
};
export const SmsStepInputType = {
    sms: 'sms',
};
export const WhatsAppStepInputType = {
    whatsapp: 'whatsapp',
};
export const WaitStepInputType = {
    wait: 'wait',
};
export const WaitUntilStepInputType = {
    wait_until: 'wait_until',
};
export const WaitUntilTimeOfDayInputForm = {
    time_of_day: 'time_of_day',
};
export const WaitUntilDateInputForm = {
    date: 'date',
};
export const BirthdayDateFieldInputKind = {
    birthday: 'birthday',
};
export const CustomFieldDateFieldInputKind = {
    customField: 'customField',
};
export const RemoveTagStepInputType = {
    remove_tag: 'remove_tag',
};
export const HttpStepInputType = {
    http: 'http',
};
export const EndStepInputType = {
    end: 'end',
};
export const BranchStepInputType = {
    branch: 'branch',
};
export const BranchConditionInputKind = {
    group: 'group',
};
export const BirthdayLeafInputKind = {
    birthday: 'birthday',
};
export const MomentTestInputKind = {
    moment: 'moment',
};
export const WithinLastTestInputKind = {
    withinLast: 'withinLast',
};
export const TagLeafInputKind = {
    tag: 'tag',
};
export const ChannelStateLeafInputKind = {
    channelState: 'channelState',
};
export const EngagementTrackingLeafInputKind = {
    engagementTracking: 'engagementTracking',
};
export const EngagementTrackingStateTestInputKind = {
    text: 'text',
};
export const SourceLeafInputKind = {
    source: 'source',
};
export const SourceKindStateTestInputKind = {
    text: 'text',
};
export const SourceDetailLeafInputKind = {
    sourceDetail: 'sourceDetail',
};
export const CustomFieldLeafInputKind = {
    customField: 'customField',
};
export const EventLeafInputKind = {
    event: 'event',
};
export const CountSystemEventSelectionInputKind = {
    system: 'system',
};
export const CountCustomerEventSelectionInputKind = {
    customer: 'customer',
};
export const OrderLeafInputKind = {
    order: 'order',
};
export const OrderCountTestInputMeasure = {
    count: 'count',
};
export const LineFilterInputKind = {
    group: 'group',
};
export const LineFilterPropertyLeafInputKind = {
    property: 'property',
};
export const OrderRevenueTestInputMeasure = {
    revenue: 'revenue',
};
export const OrderLastTestInputMeasure = {
    last: 'last',
};
export const BranchPropertyLeafInputKind = {
    property: 'property',
};
export const TriggerSourceInputKind = {
    trigger: 'trigger',
};
export const AwaitedSourceInputKind = {
    awaited: 'awaited',
};
export const HttpSourceInputKind = {
    http: 'http',
};
export const StepMessageLeafInputKind = {
    stepMessage: 'stepMessage',
};
export const SplitStepInputType = {
    split: 'split',
};
export const WaitForEventStepInputType = {
    wait_for_event: 'wait_for_event',
};
export const AwaitedEventInputKind = {
    event: 'event',
};
export const AutomationWaitSystemSelectionInputKind = {
    system: 'system',
};
export const WaitForEventConditionInputKind = {
    group: 'group',
};
export const WaitForEventPropertyLeafInputKind = {
    property: 'property',
};
export const AwaitedMessageInputKind = {
    message: 'message',
};
export const EnrollStepInputType = {
    enroll: 'enroll',
};
export const SetFieldStepInputType = {
    set_field: 'set_field',
};
export const SetFieldLiteralInputKind = {
    literal: 'literal',
};
export const SetFieldClearInputKind = {
    clear: 'clear',
};
export const SetFieldStepPropertyInputKind = {
    property: 'property',
};
export const NotifyStepInputType = {
    notify: 'notify',
};
export const RecordOptOutStepInputType = {
    record_opt_out: 'record_opt_out',
};
export const SkippedReason = {
    suppressed: 'suppressed',
    unsubscribed_everything: 'unsubscribed_everything',
    unsubscribed_source: 'unsubscribed_source',
    control_group: 'control_group',
    no_confirmation: 'no_confirmation',
    address_not_verified: 'address_not_verified',
    no_destination: 'no_destination',
    contact_erased: 'contact_erased',
    no_local_time: 'no_local_time',
    frequency_cap: 'frequency_cap',
};
export const DeferralCause = {
    provider_limit: 'provider_limit',
    send_cap: 'send_cap',
    provider: 'provider',
    provider_not_answering: 'provider_not_answering',
    sending_window: 'sending_window',
    frequency_cap: 'frequency_cap',
};
export const ComparisonStatus = {
    collecting: 'collecting',
    significant: 'significant',
    not_significant: 'not_significant',
};
export const ComparisonDirection = {
    better: 'better',
    worse: 'worse',
};
export const EventTriggerKind = {
    event: 'event',
};
export const AutomationStartSystemSelectionKind = {
    system: 'system',
};
export const AutomationStartAction = {
    onsite_formclicked: 'onsite_form.clicked',
    onsite_formsubmitted: 'onsite_form.submitted',
    contactcreated: 'contact.created',
    messageclicked: 'message.clicked',
    messagedelivered: 'message.delivered',
    messageundelivered: 'message.undelivered',
    emailopened: 'email.opened',
    emailunsubscribed: 'email.unsubscribed',
    emailconfirmed: 'email.confirmed',
    emailverified: 'email.verified',
    contacttagged: 'contact.tagged',
    contactuntagged: 'contact.untagged',
    contactfield_changed: 'contact.field_changed',
    automationenrolled: 'automation.enrolled',
    automationcompleted: 'automation.completed',
    automationgoal_reached: 'automation.goal_reached',
    automationexited: 'automation.exited',
    telegrambound: 'telegram.bound',
    telegramreceived: 'telegram.received',
    telegramunsubscribed: 'telegram.unsubscribed',
    smsreceived: 'sms.received',
    smsconfirmed: 'sms.confirmed',
    smsunsubscribed: 'sms.unsubscribed',
    whatsappreceived: 'whatsapp.received',
    whatsappconfirmed: 'whatsapp.confirmed',
    whatsappunsubscribed: 'whatsapp.unsubscribed',
    whatsappnumber_changed: 'whatsapp.number_changed',
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
};
export const EntryPolicy = {
    once: 'once',
    again: 'again',
};
export const DateTriggerKind = {
    date: 'date',
};
export const AutomationStartSystemSelectionInputKind = {
    system: 'system',
};
export const AutomationStepKind = {
    apply_tag: 'apply_tag',
    remove_tag: 'remove_tag',
    enroll: 'enroll',
    http: 'http',
    notify: 'notify',
    set_field: 'set_field',
    record_opt_out: 'record_opt_out',
    email: 'email',
    telegram: 'telegram',
    sms: 'sms',
    whatsapp: 'whatsapp',
    wait: 'wait',
    wait_until: 'wait_until',
    end: 'end',
    branch: 'branch',
    split: 'split',
    wait_for_event: 'wait_for_event',
};
export const EventTriggerInputKind = {
    event: 'event',
};
export const DateTriggerInputKind = {
    date: 'date',
};
export const BounceKind = {
    hard: 'hard',
    soft: 'soft',
    sender: 'sender',
};
export const LintCode = {
    invalid_content: 'invalid_content',
    missing_alt: 'missing_alt',
    low_contrast: 'low_contrast',
    no_reply_sender: 'no_reply_sender',
    reserved_host: 'reserved_host',
    hidden_text: 'hidden_text',
    hidden_characters: 'hidden_characters',
    images_only: 'images_only',
    insecure_url: 'insecure_url',
    url_shortener: 'url_shortener',
    missing_unsubscribe_url: 'missing_unsubscribe_url',
    missing_postal_address: 'missing_postal_address',
};
export const BroadcastSendState = {
    draft: 'draft',
    scheduled: 'scheduled',
    sending: 'sending',
    sent: 'sent',
    failed: 'failed',
    cancelled: 'cancelled',
};
export const MomentScheduleKind = {
    moment: 'moment',
};
export const LocalTimeScheduleKind = {
    localTime: 'localTime',
};
export const WinnerMetric = {
    click_rate: 'click_rate',
    revenue_per_recipient: 'revenue_per_recipient',
};
export const WinnerVerdict = {
    picked_by_hand: 'picked_by_hand',
    significant: 'significant',
    no_significant_winner: 'no_significant_winner',
};
export const ReviewWarningCode = {
    content: 'content',
    send_cap: 'send_cap',
    provider_limit: 'provider_limit',
    volume_jump: 'volume_jump',
    split_test_variants: 'split_test_variants',
};
export const MomentScheduleInputKind = {
    moment: 'moment',
};
export const LocalTimeScheduleInputKind = {
    localTime: 'localTime',
};
export const BusinessEventDeliveryOutcome = {
    ignored: 'ignored',
    pending: 'pending',
    applied: 'applied',
    conflict: 'conflict',
    invalid: 'invalid',
    failed: 'failed',
    discarded: 'discarded',
};
export const BusinessOperationKind = {
    identify: 'identify',
    track: 'track',
    order: 'order',
    other: 'other',
};
export const BusinessOperationOutcome = {
    pending: 'pending',
    accepted: 'accepted',
    ignored: 'ignored',
    refused: 'refused',
    conflict: 'conflict',
    failed: 'failed',
    discarded: 'discarded',
};
export const BusinessOperationLeftOut = {
    phone: 'phone',
    firstName: 'firstName',
    lastName: 'lastName',
    timeZone: 'timeZone',
    country: 'country',
    locale: 'locale',
    birthday: 'birthday',
    city: 'city',
    avatar: 'avatar',
};
export const CallFailureKind = {
    timeout: 'timeout',
    blocked_address: 'blocked_address',
    http_status: 'http_status',
    dns: 'dns',
    connection_refused: 'connection_refused',
    connection_reset: 'connection_reset',
    tls: 'tls',
    protocol: 'protocol',
    network: 'network',
};
export const CampaignRowKind = {
    campaign: 'campaign',
    spend_without_visits: 'spend_without_visits',
    visits_without_campaign: 'visits_without_campaign',
    orders_without_source: 'orders_without_source',
};
export const CapturedMessageSurface = {
    broadcast: 'broadcast',
    automation: 'automation',
    transactional: 'transactional',
    confirmation: 'confirmation',
    test: 'test',
};
export const ConfirmationProvenance = {
    double_opt_in: 'double_opt_in',
    keyword: 'keyword',
    imported: 'imported',
    carried: 'carried',
};
export const SuppressionReason = {
    bounce: 'bounce',
    soft_bounce_run: 'soft_bounce_run',
    complaint: 'complaint',
    manual: 'manual',
};
export const OptOutVia = {
    keyword: 'keyword',
    button: 'button',
    block: 'block',
    link: 'link',
    one_click: 'one_click',
    refused_send: 'refused_send',
    manual: 'manual',
    api: 'api',
    imported: 'imported',
    address_change: 'address_change',
    merge: 'merge',
    action: 'action',
};
export const EngagementTrackingReading = {
    granted: 'granted',
    denied: 'denied',
    default: 'default',
};
export const EngagementTrackingProvenance = {
    page: 'page',
    manual: 'manual',
    imported: 'imported',
    onsite_form: 'onsite_form',
    merge: 'merge',
};
export const EngagementTrackingDecision = {
    track: 'track',
    dont_track: 'dont_track',
};
export const ConsentHistoryKind = {
    confirmed: 'confirmed',
    opted_out: 'opted_out',
    returned: 'returned',
    suppressed: 'suppressed',
    suppression_lifted: 'suppression_lifted',
    tracking_granted: 'tracking_granted',
    tracking_denied: 'tracking_denied',
};
export const ConsentReturnVia = {
    confirmation: 'confirmation',
    page: 'page',
    api: 'api',
    account: 'account',
    start: 'start',
    unblock: 'unblock',
};
export const MessageDeliveryChannel = {
    email: 'email',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const CnameRecordType = {
    CNAME: 'CNAME',
};
export const ConditionTruth = {
    true: 'true',
    false: 'false',
    unknown: 'unknown',
};
export const ConsentChannel = {
    email: 'email',
    telegram: 'telegram',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const ConfirmationRequestOutcome = {
    sent: 'sent',
    alreadyConfirmed: 'alreadyConfirmed',
};
export const ConnectionCheckState = {
    available: 'available',
    unavailable: 'unavailable',
    unknown: 'unknown',
};
export const ConnectionCheckIssue = {
    unsupported: 'unsupported',
    invalidCredentials: 'invalidCredentials',
    permissionDenied: 'permissionDenied',
    setupRequired: 'setupRequired',
    requestRefused: 'requestRefused',
    temporarilyUnavailable: 'temporarilyUnavailable',
};
export const ProviderCapability = {
    smsSend: 'smsSend',
    deliveryCallbacks: 'deliveryCallbacks',
    hookSetup: 'hookSetup',
    telegramBot: 'telegramBot',
    emailSend: 'emailSend',
    whatsappSend: 'whatsappSend',
    warehouseFeed: 'warehouseFeed',
};
export const ConnectionHookState = {
    setupRequired: 'setupRequired',
    configured: 'configured',
    verified: 'verified',
};
export const WarehouseFeedTableName = {
    events: 'events',
    contacts: 'contacts',
    tags: 'tags',
    orders: 'orders',
    order_movements: 'order_movements',
    broadcasts: 'broadcasts',
    automations: 'automations',
    ad_spend: 'ad_spend',
};
export const SenderWarningCode = {
    settingNotFound: 'settingNotFound',
    settingsOutdated: 'settingsOutdated',
};
export const IntegrationChannel = {
    email: 'email',
    telegram: 'telegram',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const ProviderLimitSource = {
    manual: 'manual',
    provider: 'provider',
};
export const ProviderLimitWarning = {
    unlimited: 'unlimited',
};
export const ProviderEnforcement = {
    probation: 'probation',
    shutdown: 'shutdown',
};
export const ConnectionSettingsFault = {
    unreadable: 'unreadable',
    unsupportedVersion: 'unsupportedVersion',
    invalid: 'invalid',
};
export const ConnectionStandingWarning = {
    providerQuotaUnavailable: 'providerQuotaUnavailable',
    providerStopped: 'providerStopped',
    providerProbation: 'providerProbation',
    providerSandbox: 'providerSandbox',
    providerSilent: 'providerSilent',
};
export const ConnectionStatus = {
    paused: 'paused',
    settings_unusable: 'settings_unusable',
    provider_stopped: 'provider_stopped',
    provider_refused: 'provider_refused',
    needs_attention: 'needs_attention',
    needs_setup: 'needs_setup',
    working: 'working',
};
export const ConsentObservation = {
    stop: 'stop',
    start: 'start',
    tracking_denied: 'tracking_denied',
    tracking_granted: 'tracking_granted',
};
export const ContactAliasKey = {
    email: 'email',
    phone: 'phone',
    subject_id: 'subject_id',
};
export const ContactBatchStatus = {
    created: 'created',
    updated: 'updated',
    failed: 'failed',
};
export const ContactBatchWarning = {
    disposable_email: 'disposable_email',
    role_email: 'role_email',
    email_typo: 'email_typo',
    consent_time_in_future: 'consent_time_in_future',
    keys_name_two_contacts: 'keys_name_two_contacts',
    phone_consent_not_carried: 'phone_consent_not_carried',
    email_not_verified: 'email_not_verified',
};
export const ContactConsentSupersededHistoryEventAction = {
    contactconsent_superseded: 'contact.consent_superseded',
};
export const ContactConsentSupersededWebhookEventType = {
    contactconsent_superseded: 'contact.consent_superseded',
};
export const ContactCoreField = {
    firstName: 'firstName',
    lastName: 'lastName',
    timeZone: 'timeZone',
    country: 'country',
    locale: 'locale',
    birthday: 'birthday',
    city: 'city',
    avatar: 'avatar',
};
export const ContactCreateWarning = {
    email_not_verified: 'email_not_verified',
    email_typo: 'email_typo',
};
export const ContactCreatedVia = {
    manual: 'manual',
    api: 'api',
    tracker: 'tracker',
    import: 'import',
    event_source: 'event_source',
    onsite_form: 'onsite_form',
    data_source: 'data_source',
};
export const ContactCreatedHistoryEventAction = {
    contactcreated: 'contact.created',
};
export const ContactCreatedWebhookEventType = {
    contactcreated: 'contact.created',
};
export const ErasureIdentifierKind = {
    email: 'email',
    visitor_id: 'visitor_id',
    contact_id: 'contact_id',
    user_id: 'user_id',
    phone: 'phone',
};
export const ErasureRequesterKind = {
    user: 'user',
    api_token: 'api_token',
};
export const ContactErasedHistoryEventAction = {
    contacterased: 'contact.erased',
};
export const ContactErasedWebhookEventType = {
    contacterased: 'contact.erased',
};
export const ContactEventFieldKind = {
    core: 'core',
    custom: 'custom',
};
export const EmailVerifiedVia = {
    person: 'person',
    server: 'server',
    import: 'import',
    connection: 'connection',
};
export const ContactFieldChangedHistoryEventAction = {
    contactfield_changed: 'contact.field_changed',
};
export const ContactFieldOperation = {
    set: 'set',
    cleared: 'cleared',
};
export const ContactFieldChangedWebhookEventType = {
    contactfield_changed: 'contact.field_changed',
};
export const ContactMergedHistoryEventAction = {
    contactmerged: 'contact.merged',
};
export const ContactMergedWebhookEventType = {
    contactmerged: 'contact.merged',
};
export const ContactOptOutsCarriedHistoryEventAction = {
    contactopt_outs_carried: 'contact.opt_outs_carried',
};
export const ContactOptOutsCarriedHistoryEventChannel = {
    email: 'email',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const ContactOptOutsCarriedWebhookEventType = {
    contactopt_outs_carried: 'contact.opt_outs_carried',
};
export const ContactTaggedHistoryEventAction = {
    contacttagged: 'contact.tagged',
};
export const ContactTaggedWebhookEventType = {
    contacttagged: 'contact.tagged',
};
export const ContactUntaggedHistoryEventAction = {
    contactuntagged: 'contact.untagged',
};
export const ContactUntaggedWebhookEventType = {
    contactuntagged: 'contact.untagged',
};
export const FirstSenderGenericConfigKind = {
    generic: 'generic',
};
export const EmailBroadcastVariantInputChannel = {
    email: 'email',
};
export const GenericConfigInputKind = {
    generic: 'generic',
};
export const OrganizationGrantedRole = {
    member: 'member',
    admin: 'admin',
};
export const RuleSystemEventSelectionInputKind = {
    system: 'system',
};
export const RuleTriggerAction = {
    onsite_formclicked: 'onsite_form.clicked',
    onsite_formsubmitted: 'onsite_form.submitted',
    contactcreated: 'contact.created',
    messageclicked: 'message.clicked',
    messagedelivered: 'message.delivered',
    messageundelivered: 'message.undelivered',
    emailopened: 'email.opened',
    emailunsubscribed: 'email.unsubscribed',
    emailconfirmed: 'email.confirmed',
    emailverified: 'email.verified',
    contacttagged: 'contact.tagged',
    contactuntagged: 'contact.untagged',
    contactfield_changed: 'contact.field_changed',
    automationenrolled: 'automation.enrolled',
    automationcompleted: 'automation.completed',
    automationgoal_reached: 'automation.goal_reached',
    automationexited: 'automation.exited',
    telegrambound: 'telegram.bound',
    telegramreceived: 'telegram.received',
    telegramunsubscribed: 'telegram.unsubscribed',
    telegramresubscribed: 'telegram.resubscribed',
    smsreceived: 'sms.received',
    smsconfirmed: 'sms.confirmed',
    smsunsubscribed: 'sms.unsubscribed',
    whatsappreceived: 'whatsapp.received',
    whatsappread: 'whatsapp.read',
    whatsappconfirmed: 'whatsapp.confirmed',
    whatsappunsubscribed: 'whatsapp.unsubscribed',
    whatsappresubscribed: 'whatsapp.resubscribed',
    whatsappnumber_changed: 'whatsapp.number_changed',
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
    emailresubscribed: 'email.resubscribed',
};
export const RuleConditionInputKind = {
    group: 'group',
};
export const RulePropertyLeafInputKind = {
    property: 'property',
};
export const RemoveTagActionInputType = {
    remove_tag: 'remove_tag',
};
export const EnrollActionInputType = {
    enroll: 'enroll',
};
export const HttpActionInputType = {
    http: 'http',
};
export const NotifyActionInputType = {
    notify: 'notify',
};
export const SetFieldActionInputType = {
    set_field: 'set_field',
};
export const SetFieldPropertyInputKind = {
    property: 'property',
};
export const RecordOptOutActionInputType = {
    record_opt_out: 'record_opt_out',
};
export const SegmentConditionInputKind = {
    group: 'group',
};
export const SmsBroadcastVariantInputChannel = {
    sms: 'sms',
};
export const SuppressionChannel = {
    email: 'email',
    telegram: 'telegram',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const TelegramBroadcastVariantInputChannel = {
    telegram: 'telegram',
};
export const TemplatePurpose = {
    marketing: 'marketing',
    transactional: 'transactional',
};
export const SystemWebhookSelectionInputKind = {
    system: 'system',
};
export const SystemEventAction = {
    onsite_formshown: 'onsite_form.shown',
    onsite_formclosed: 'onsite_form.closed',
    onsite_formclicked: 'onsite_form.clicked',
    onsite_formsubmitted: 'onsite_form.submitted',
    visitstarted: 'visit.started',
    contactcreated: 'contact.created',
    messageclicked: 'message.clicked',
    messagesent: 'message.sent',
    messageskipped: 'message.skipped',
    messagefailed: 'message.failed',
    messageunconfirmed: 'message.unconfirmed',
    messagedelivered: 'message.delivered',
    messageundelivered: 'message.undelivered',
    emaildelayed: 'email.delayed',
    emaildropped: 'email.dropped',
    emailopened: 'email.opened',
    emailunsubscribed: 'email.unsubscribed',
    emailbounced: 'email.bounced',
    emailcomplained: 'email.complained',
    emailconfirmed: 'email.confirmed',
    emailverified: 'email.verified',
    contacttagged: 'contact.tagged',
    contactuntagged: 'contact.untagged',
    contactfield_changed: 'contact.field_changed',
    automationenrolled: 'automation.enrolled',
    automationcompleted: 'automation.completed',
    automationgoal_reached: 'automation.goal_reached',
    automationexited: 'automation.exited',
    automationfailed: 'automation.failed',
    telegrambound: 'telegram.bound',
    telegramunbound: 'telegram.unbound',
    telegramreceived: 'telegram.received',
    telegramunsubscribed: 'telegram.unsubscribed',
    telegramresubscribed: 'telegram.resubscribed',
    smsreceived: 'sms.received',
    smsconfirmed: 'sms.confirmed',
    smsunsubscribed: 'sms.unsubscribed',
    whatsappreceived: 'whatsapp.received',
    whatsappread: 'whatsapp.read',
    whatsappconfirmed: 'whatsapp.confirmed',
    whatsappunsubscribed: 'whatsapp.unsubscribed',
    whatsappresubscribed: 'whatsapp.resubscribed',
    whatsappnumber_changed: 'whatsapp.number_changed',
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
    emailresubscribed: 'email.resubscribed',
    contactmerged: 'contact.merged',
    contacterased: 'contact.erased',
    contactconsent_superseded: 'contact.consent_superseded',
    contactopt_outs_carried: 'contact.opt_outs_carried',
};
export const CustomerWebhookSelectionInputKind = {
    customer: 'customer',
};
export const InstanceActivityWebhookSelectionInputKind = {
    instanceActivity: 'instanceActivity',
};
export const OperationalWebhookSelectionInputKind = {
    operational: 'operational',
};
export const WebhookOperationalAction = {
    auditentry: 'audit.entry',
    needs_attentionopened: 'needs_attention.opened',
    needs_attentionresolved: 'needs_attention.resolved',
    suppressionadded: 'suppression.added',
    suppressionlifted: 'suppression.lifted',
};
export const WhatsAppBroadcastVariantInputChannel = {
    whatsapp: 'whatsapp',
};
export const WorkspaceResultSystemSelectionInputKind = {
    system: 'system',
};
export const WorkspaceResultAction = {
    onsite_formclicked: 'onsite_form.clicked',
    onsite_formsubmitted: 'onsite_form.submitted',
    contactcreated: 'contact.created',
    emailconfirmed: 'email.confirmed',
    emailverified: 'email.verified',
    contacttagged: 'contact.tagged',
    contactuntagged: 'contact.untagged',
    contactfield_changed: 'contact.field_changed',
    automationenrolled: 'automation.enrolled',
    automationcompleted: 'automation.completed',
    automationgoal_reached: 'automation.goal_reached',
    automationexited: 'automation.exited',
    telegrambound: 'telegram.bound',
    smsconfirmed: 'sms.confirmed',
    whatsappconfirmed: 'whatsapp.confirmed',
    whatsappnumber_changed: 'whatsapp.number_changed',
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
};
export const OrganizationInvitationSkipReason = {
    already_member: 'already_member',
    deactivated_member: 'deactivated_member',
};
export const CustomFieldType = {
    string: 'string',
    number: 'number',
    bool: 'bool',
    datetime: 'datetime',
};
export const CustomerImportMode = {
    disabled: 'disabled',
    all: 'all',
    manual: 'manual',
};
export const DnsRecordType = {
    TXT: 'TXT',
};
export const Effect = {
    read: 'read',
    create: 'create',
    change: 'change',
    remove: 'remove',
    send: 'send',
};
export const EmailBouncedHistoryEventAction = {
    emailbounced: 'email.bounced',
};
export const EmailBouncedHistoryEventChannel = {
    email: 'email',
};
export const EmailBouncedWebhookEventType = {
    emailbounced: 'email.bounced',
};
export const MessageSurface = {
    broadcast: 'broadcast',
    automation: 'automation',
    transactional: 'transactional',
    confirmation: 'confirmation',
    test: 'test',
    preference: 'preference',
};
export const EmailBroadcastResourceChannel = {
    email: 'email',
};
export const EmailBroadcastVariantChannel = {
    email: 'email',
};
export const EmailComplainedHistoryEventAction = {
    emailcomplained: 'email.complained',
};
export const EmailComplainedHistoryEventChannel = {
    email: 'email',
};
export const EmailComplainedWebhookEventType = {
    emailcomplained: 'email.complained',
};
export const EmailConfirmedHistoryEventAction = {
    emailconfirmed: 'email.confirmed',
};
export const EmailConfirmedHistoryEventChannel = {
    email: 'email',
};
export const EmailConfirmedWebhookEventType = {
    emailconfirmed: 'email.confirmed',
};
export const EmailDelayedHistoryEventAction = {
    emaildelayed: 'email.delayed',
};
export const EmailDelayedHistoryEventChannel = {
    email: 'email',
};
export const EmailDelayedWebhookEventType = {
    emaildelayed: 'email.delayed',
};
export const EmailDroppedHistoryEventAction = {
    emaildropped: 'email.dropped',
};
export const EmailDroppedHistoryEventChannel = {
    email: 'email',
};
export const EmailDroppedWebhookEventType = {
    emaildropped: 'email.dropped',
};
export const EmailEngagementTrackingDeniedHistoryEventAction = {
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
};
export const EmailEngagementTrackingDeniedHistoryEventChannel = {
    email: 'email',
};
export const EmailEngagementTrackingDeniedWebhookEventType = {
    emailengagement_tracking_denied: 'email.engagement_tracking_denied',
};
export const EmailEngagementTrackingGrantedHistoryEventAction = {
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
};
export const EmailEngagementTrackingGrantedHistoryEventChannel = {
    email: 'email',
};
export const EmailEngagementTrackingGrantedWebhookEventType = {
    emailengagement_tracking_granted: 'email.engagement_tracking_granted',
};
export const EmailOpenedHistoryEventAction = {
    emailopened: 'email.opened',
};
export const EmailOpenedHistoryEventChannel = {
    email: 'email',
};
export const EmailOpenedWebhookEventType = {
    emailopened: 'email.opened',
};
export const EmailResubscribedHistoryEventAction = {
    emailresubscribed: 'email.resubscribed',
};
export const EmailResubscribedHistoryEventChannel = {
    email: 'email',
};
export const EmailResubscribedWebhookEventType = {
    emailresubscribed: 'email.resubscribed',
};
export const EmailUnsubscribedHistoryEventAction = {
    emailunsubscribed: 'email.unsubscribed',
};
export const EmailUnsubscribedHistoryEventChannel = {
    email: 'email',
};
export const EmailUnsubscribedWebhookEventType = {
    emailunsubscribed: 'email.unsubscribed',
};
export const EmailVerifiedHistoryEventAction = {
    emailverified: 'email.verified',
};
export const EmailVerifiedHistoryEventChannel = {
    email: 'email',
};
export const EmailVerifiedWebhookEventType = {
    emailverified: 'email.verified',
};
export const EngagementTrackingOutcome = {
    applied: 'applied',
    superseded: 'superseded',
};
export const EnrollActionType = {
    enroll: 'enroll',
};
export const YearlyEnrollmentOccurrenceRecurrence = {
    yearly: 'yearly',
};
export const OnceEnrollmentOccurrenceRecurrence = {
    once: 'once',
};
export const EnrollmentProgressState = {
    active: 'active',
    completed: 'completed',
    failed: 'failed',
    exited: 'exited',
    goal_reached: 'goal_reached',
};
export const HttpBodyDropped = {
    not_json: 'not_json',
    not_object: 'not_object',
    too_large: 'too_large',
};
export const WaitUntilWentOn = {
    past: 'past',
    no_date: 'no_date',
    beyond_bound: 'beyond_bound',
};
export const StepOutcome = {
    done: 'done',
    skipped: 'skipped',
    path: 'path',
};
export const StepMessageState = {
    pending: 'pending',
    sent: 'sent',
    skipped: 'skipped',
    failed: 'failed',
    unconfirmed: 'unconfirmed',
};
export const StepSkipReason = {
    suppressed: 'suppressed',
    unsubscribed_everything: 'unsubscribed_everything',
    unsubscribed_source: 'unsubscribed_source',
    control_group: 'control_group',
    no_confirmation: 'no_confirmation',
    address_not_verified: 'address_not_verified',
    no_destination: 'no_destination',
    contact_erased: 'contact_erased',
    no_local_time: 'no_local_time',
    frequency_cap: 'frequency_cap',
    no_enrollment_key: 'no_enrollment_key',
    cycle: 'cycle',
    active_enrollment: 'active_enrollment',
    once: 'once',
    cooldown: 'cooldown',
    enrollment_ceiling: 'enrollment_ceiling',
    inactive_target: 'inactive_target',
    date_trigger: 'date_trigger',
    no_property: 'no_property',
    type_mismatch: 'type_mismatch',
    no_field: 'no_field',
    no_members: 'no_members',
    no_system_sender: 'no_system_sender',
    notify_cap: 'notify_cap',
    render_failed: 'render_failed',
};
export const EntryVerdict = {
    enrolled: 'enrolled',
    skipped: 'skipped',
};
export const SystemEventSelectionKind = {
    system: 'system',
};
export const EventPropertyType = {
    text: 'text',
    number: 'number',
    boolean: 'boolean',
    list: 'list',
    object: 'object',
    null: 'null',
};
export const EventResultStatus = {
    accepted: 'accepted',
    failed: 'failed',
};
export const EventWarning = {
    contact_not_found: 'contact_not_found',
};
export const FrequencyCapChannel = {
    email: 'email',
    telegram: 'telegram',
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const GenericConfigKind = {
    generic: 'generic',
};
export const GrantableScope = {
    'ad_spend:read': 'ad_spend:read',
    'ad_spend:write': 'ad_spend:write',
    'analytics:read': 'analytics:read',
    'attention:read': 'attention:read',
    'contacts:read': 'contacts:read',
    'contacts:write': 'contacts:write',
    'contacts:export': 'contacts:export',
    'suppressions:write': 'suppressions:write',
    'events:read': 'events:read',
    'events:write': 'events:write',
    'segments:read': 'segments:read',
    'segments:write': 'segments:write',
    'topics:read': 'topics:read',
    'topics:write': 'topics:write',
    'results:read': 'results:read',
    'results:write': 'results:write',
    'broadcasts:read': 'broadcasts:read',
    'broadcasts:write': 'broadcasts:write',
    'automations:read': 'automations:read',
    'automations:write': 'automations:write',
    'enrollments:read': 'enrollments:read',
    'messages:read': 'messages:read',
    'templates:read': 'templates:read',
    'templates:write': 'templates:write',
    'webhooks:read': 'webhooks:read',
    'webhooks:rotate': 'webhooks:rotate',
    'webhooks:test': 'webhooks:test',
    'custom_fields:read': 'custom_fields:read',
    'custom_fields:write': 'custom_fields:write',
    'sending_domains:read': 'sending_domains:read',
    'tracking_domains:read': 'tracking_domains:read',
    'integrations:read': 'integrations:read',
};
export const HttpActionType = {
    http: 'http',
};
export const ImageType = {
    png: 'png',
    jpeg: 'jpeg',
    gif: 'gif',
};
export const InstanceActivityWebhookSelectionKind = {
    instanceActivity: 'instanceActivity',
};
export const MailFromRecordType = {
    MX: 'MX',
    TXT: 'TXT',
};
export const MailFromStatus = {
    pending: 'pending',
    success: 'success',
    failed: 'failed',
    temporary_failure: 'temporary_failure',
};
export const MessageClickedHistoryEventAction = {
    messageclicked: 'message.clicked',
};
export const MessageClickedWebhookEventType = {
    messageclicked: 'message.clicked',
};
export const MessageDeliveredHistoryEventAction = {
    messagedelivered: 'message.delivered',
};
export const MessageDeliveredWebhookEventType = {
    messagedelivered: 'message.delivered',
};
export const MessageDeliveryState = {
    pending: 'pending',
    sent: 'sent',
    skipped: 'skipped',
    failed: 'failed',
    unconfirmed: 'unconfirmed',
    delivered: 'delivered',
    bounced: 'bounced',
    undelivered: 'undelivered',
};
export const MessageFailedHistoryEventAction = {
    messagefailed: 'message.failed',
};
export const MessageOutcomeReason = {
    suppressed: 'suppressed',
    unsubscribed_everything: 'unsubscribed_everything',
    unsubscribed_source: 'unsubscribed_source',
    control_group: 'control_group',
    no_confirmation: 'no_confirmation',
    address_not_verified: 'address_not_verified',
    no_destination: 'no_destination',
    contact_erased: 'contact_erased',
    no_local_time: 'no_local_time',
    frequency_cap: 'frequency_cap',
    invalid_content: 'invalid_content',
    provider_refused: 'provider_refused',
    settings_unusable: 'settings_unusable',
    retries_exhausted: 'retries_exhausted',
    recipient_failed: 'recipient_failed',
    provider_answer_unknown: 'provider_answer_unknown',
    lease_expired: 'lease_expired',
};
export const MessageFailedWebhookEventType = {
    messagefailed: 'message.failed',
};
export const MessageKind = {
    broadcast: 'broadcast',
    automation: 'automation',
    transactional: 'transactional',
    confirmation: 'confirmation',
    preference: 'preference',
};
export const MessageSentHistoryEventAction = {
    messagesent: 'message.sent',
};
export const MessageSentWebhookEventType = {
    messagesent: 'message.sent',
};
export const MessageSkippedHistoryEventAction = {
    messageskipped: 'message.skipped',
};
export const MessageSkippedWebhookEventType = {
    messageskipped: 'message.skipped',
};
export const MessageUnconfirmedHistoryEventAction = {
    messageunconfirmed: 'message.unconfirmed',
};
export const MessageUnconfirmedWebhookEventType = {
    messageunconfirmed: 'message.unconfirmed',
};
export const MessageUndeliveredHistoryEventAction = {
    messageundelivered: 'message.undelivered',
};
export const MessageUndeliveredHistoryEventChannel = {
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const MessageUndeliveredWebhookEventType = {
    messageundelivered: 'message.undelivered',
};
export const MxFailureBehavior = {
    fall_back: 'fall_back',
    reject: 'reject',
};
export const NotifyActionType = {
    notify: 'notify',
};
export const OnsiteFormClickedHistoryEventAction = {
    onsite_formclicked: 'onsite_form.clicked',
};
export const OnsiteFormClickedWebhookEventType = {
    onsite_formclicked: 'onsite_form.clicked',
};
export const OnsiteFormClosedHistoryEventAction = {
    onsite_formclosed: 'onsite_form.closed',
};
export const OnsiteFormClosedWebhookEventType = {
    onsite_formclosed: 'onsite_form.closed',
};
export const OnsiteFormShownHistoryEventAction = {
    onsite_formshown: 'onsite_form.shown',
};
export const OnsiteFormShownWebhookEventType = {
    onsite_formshown: 'onsite_form.shown',
};
export const OnsiteFormSubmittedHistoryEventAction = {
    onsite_formsubmitted: 'onsite_form.submitted',
};
export const OnsiteFormSubmittedWebhookEventType = {
    onsite_formsubmitted: 'onsite_form.submitted',
};
export const OperationalWebhookSelectionKind = {
    operational: 'operational',
};
export const OrganizationPersonRole = {
    member: 'member',
    admin: 'admin',
    owner: 'owner',
};
export const OrganizationPersonOrganizationRole = {
    owner: 'owner',
    billing_member: 'billing_member',
};
export const OrganizationTokenScope = {
    'workspaces:read': 'workspaces:read',
    'workspaces:write': 'workspaces:write',
    'people:read': 'people:read',
    'people:write': 'people:write',
};
export const PathPreviewVersion = {
    draft: 'draft',
    live: 'live',
};
export const PreviewWaitOutcome = {
    arrived: 'arrived',
    timed_out: 'timed_out',
};
export const PreviewSendVerdict = {
    sent: 'sent',
    deferred: 'deferred',
    skipped: 'skipped',
};
export const Permission = {
    'members:manage': 'members:manage',
    'audit:read': 'audit:read',
    'audit:configure': 'audit:configure',
    'tokens:manage': 'tokens:manage',
    'integrations:manage': 'integrations:manage',
    'event_sources:manage': 'event_sources:manage',
    'webhooks:manage': 'webhooks:manage',
    'sending_domains:manage': 'sending_domains:manage',
    'contacts:erase': 'contacts:erase',
    'contacts:merge': 'contacts:merge',
    'contacts:export': 'contacts:export',
    'contacts:import': 'contacts:import',
    'custom_fields:manage': 'custom_fields:manage',
    'suppressions:manage': 'suppressions:manage',
    'second_factor:manage': 'second_factor:manage',
    'workspace:update': 'workspace:update',
    'workspace:timezone': 'workspace:timezone',
    'revenue:configure': 'revenue:configure',
    'ad_spend:manage': 'ad_spend:manage',
    'brand_kit:manage': 'brand_kit:manage',
    'join_domains:manage': 'join_domains:manage',
    'tracking_domains:manage': 'tracking_domains:manage',
    'onsite_forms:publish': 'onsite_forms:publish',
    'results:manage': 'results:manage',
    'holds:resolve': 'holds:resolve',
    'workspace:delete': 'workspace:delete',
    'owners:manage': 'owners:manage',
    'release:read': 'release:read',
};
export const ProviderMaturity = {
    stable: 'stable',
    beta: 'beta',
    experimental: 'experimental',
    deprecated: 'deprecated',
};
export const ProviderSetup = {
    oauth: 'oauth',
    oauthNotConfigured: 'oauthNotConfigured',
    accountSchema: 'accountSchema',
    eventSource: 'eventSource',
    guideOnly: 'guideOnly',
    unsupportedProvider: 'unsupportedProvider',
    unavailable: 'unavailable',
    upgradeRequired: 'upgradeRequired',
    executorUnavailable: 'executorUnavailable',
    executorUnconfigured: 'executorUnconfigured',
    restricted: 'restricted',
    retired: 'retired',
};
export const ProviderSchemaProblem = {
    doesNotCompile: 'doesNotCompile',
    tooLarge: 'tooLarge',
    rootNotObject: 'rootNotObject',
    rootNotClosed: 'rootNotClosed',
    propertyNotString: 'propertyNotString',
    propertyNameNotPlain: 'propertyNameNotPlain',
    requiredNotDeclared: 'requiredNotDeclared',
};
export const RecordOptOutActionType = {
    record_opt_out: 'record_opt_out',
};
export const RemoveTagActionType = {
    remove_tag: 'remove_tag',
};
export const ReservedActionPrefix = {
    email: 'email.',
    marketing: 'marketing.',
    contact: 'contact.',
    automation: 'automation.',
    telegram: 'telegram.',
    sms: 'sms.',
    whatsapp: 'whatsapp.',
    message: 'message.',
    onsite_form: 'onsite_form.',
    visit: 'visit.',
    audit: 'audit.',
    needs_attention: 'needs_attention.',
    suppression: 'suppression.',
    instance_activity: 'instance_activity.',
};
export const WorkspaceResultSystemSelectionKind = {
    system: 'system',
};
export const SetFieldActionType = {
    set_field: 'set_field',
};
export const SetFieldPropertyKind = {
    property: 'property',
};
export const RuleActionType = {
    apply_tag: 'apply_tag',
    remove_tag: 'remove_tag',
    enroll: 'enroll',
    http: 'http',
    notify: 'notify',
    set_field: 'set_field',
    record_opt_out: 'record_opt_out',
};
export const RuleActionStatus = {
    succeeded: 'succeeded',
    failed: 'failed',
    skipped: 'skipped',
    pending: 'pending',
};
export const RuleActivityState = {
    active: 'active',
    inactive: 'inactive',
};
export const RuleConditionKind = {
    group: 'group',
};
export const RulePropertyLeafKind = {
    property: 'property',
};
export const RuleDryRunOutcome = {
    would_fire: 'would_fire',
    not_triggered: 'not_triggered',
    no_contact: 'no_contact',
    machine: 'machine',
    backfill: 'backfill',
    condition_not_met: 'condition_not_met',
};
export const RuleSystemEventSelectionKind = {
    system: 'system',
};
export const SegmentConditionKind = {
    group: 'group',
};
export const SendScope = {
    'emails:send': 'emails:send',
    'broadcasts:send': 'broadcasts:send',
    'automations:publish': 'automations:publish',
    'confirmations:send': 'confirmations:send',
    'mcp:send': 'mcp:send',
    'mcp:persistent_approval': 'mcp:persistent_approval',
};
export const SendingDomainEnvelopeState = {
    provider_default: 'provider_default',
    custom: 'custom',
    unknown: 'unknown',
    set_at_provider: 'set_at_provider',
};
export const SendingWindowChannel = {
    sms: 'sms',
    whatsapp: 'whatsapp',
};
export const SetupScope = {
    'contacts:import': 'contacts:import',
    'sending_domains:write': 'sending_domains:write',
    'tracking_domains:write': 'tracking_domains:write',
    'integrations:write': 'integrations:write',
    'webhooks:write': 'webhooks:write',
};
export const SkippedEntryReason = {
    no_enrollment_key: 'no_enrollment_key',
    cycle: 'cycle',
    active_enrollment: 'active_enrollment',
    once: 'once',
    cooldown: 'cooldown',
    enrollment_ceiling: 'enrollment_ceiling',
    missed: 'missed',
    send_locked: 'send_locked',
};
export const SmsBroadcastResourceChannel = {
    sms: 'sms',
};
export const SmsBroadcastVariantChannel = {
    sms: 'sms',
};
export const SmsConfirmedHistoryEventAction = {
    smsconfirmed: 'sms.confirmed',
};
export const SmsConfirmedHistoryEventChannel = {
    sms: 'sms',
};
export const SmsConfirmedWebhookEventType = {
    smsconfirmed: 'sms.confirmed',
};
export const SmsEngagementTrackingDeniedHistoryEventAction = {
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
};
export const SmsEngagementTrackingDeniedHistoryEventChannel = {
    sms: 'sms',
};
export const SmsEngagementTrackingDeniedWebhookEventType = {
    smsengagement_tracking_denied: 'sms.engagement_tracking_denied',
};
export const SmsEngagementTrackingGrantedHistoryEventAction = {
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
};
export const SmsEngagementTrackingGrantedHistoryEventChannel = {
    sms: 'sms',
};
export const SmsEngagementTrackingGrantedWebhookEventType = {
    smsengagement_tracking_granted: 'sms.engagement_tracking_granted',
};
export const SmsReceivedHistoryEventAction = {
    smsreceived: 'sms.received',
};
export const SmsReceivedHistoryEventChannel = {
    sms: 'sms',
};
export const SmsReceivedWebhookEventType = {
    smsreceived: 'sms.received',
};
export const SmsUnsubscribedHistoryEventAction = {
    smsunsubscribed: 'sms.unsubscribed',
};
export const SmsUnsubscribedHistoryEventChannel = {
    sms: 'sms',
};
export const SmsUnsubscribedWebhookEventType = {
    smsunsubscribed: 'sms.unsubscribed',
};
export const StreamImportState = {
    idle: 'idle',
    running: 'running',
    paused: 'paused',
    complete: 'complete',
    failed: 'failed',
};
export const SuppressionAddedWebhookEventType = {
    suppressionadded: 'suppression.added',
};
export const SuppressionOrigin = {
    manual: 'manual',
    provider: 'provider',
    imported: 'imported',
};
export const SuppressionLiftedWebhookEventType = {
    suppressionlifted: 'suppression.lifted',
};
export const SyncRunKind = {
    import: 'import',
    reconciliation: 'reconciliation',
    warehouse_feed: 'warehouse_feed',
    ad_spend: 'ad_spend',
};
export const SyncRunState = {
    running: 'running',
    paused: 'paused',
    succeeded: 'succeeded',
    failed: 'failed',
    stopped: 'stopped',
};
export const SyncRunAction = {
    retry: 'retry',
    authorize: 'authorize',
    wait: 'wait',
};
export const SyncRunSkipReason = {
    email_invalid: 'email_invalid',
    phone_invalid: 'phone_invalid',
    data_invalid: 'data_invalid',
    record_unreadable: 'record_unreadable',
    record_unsupported: 'record_unsupported',
    order_conflict: 'order_conflict',
};
export const VisitStartedHistoryEventAction = {
    visitstarted: 'visit.started',
};
export const TelegramBoundHistoryEventAction = {
    telegrambound: 'telegram.bound',
};
export const TelegramBoundHistoryEventChannel = {
    telegram: 'telegram',
};
export const TelegramUnboundHistoryEventAction = {
    telegramunbound: 'telegram.unbound',
};
export const TelegramUnboundHistoryEventChannel = {
    telegram: 'telegram',
};
export const TelegramUnboundVia = {
    moved: 'moved',
    gone: 'gone',
};
export const TelegramReceivedHistoryEventAction = {
    telegramreceived: 'telegram.received',
};
export const TelegramReceivedHistoryEventChannel = {
    telegram: 'telegram',
};
export const TelegramUnsubscribedHistoryEventAction = {
    telegramunsubscribed: 'telegram.unsubscribed',
};
export const TelegramUnsubscribedHistoryEventChannel = {
    telegram: 'telegram',
};
export const TelegramResubscribedHistoryEventAction = {
    telegramresubscribed: 'telegram.resubscribed',
};
export const TelegramResubscribedHistoryEventChannel = {
    telegram: 'telegram',
};
export const TelegramEngagementTrackingGrantedHistoryEventAction = {
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
};
export const TelegramEngagementTrackingGrantedHistoryEventChannel = {
    telegram: 'telegram',
};
export const TelegramEngagementTrackingDeniedHistoryEventAction = {
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
};
export const TelegramEngagementTrackingDeniedHistoryEventChannel = {
    telegram: 'telegram',
};
export const WhatsappReceivedHistoryEventAction = {
    whatsappreceived: 'whatsapp.received',
};
export const WhatsappReceivedHistoryEventChannel = {
    whatsapp: 'whatsapp',
};
export const WhatsappReadHistoryEventAction = {
    whatsappread: 'whatsapp.read',
};
export const WhatsappReadHistoryEventChannel = {
    whatsapp: 'whatsapp',
};
export const WhatsappConfirmedHistoryEventAction = {
    whatsappconfirmed: 'whatsapp.confirmed',
};
export const WhatsappConfirmedHistoryEventChannel = {
    whatsapp: 'whatsapp',
};
export const WhatsappUnsubscribedHistoryEventAction = {
    whatsappunsubscribed: 'whatsapp.unsubscribed',
};
export const WhatsappUnsubscribedHistoryEventChannel = {
    whatsapp: 'whatsapp',
};
export const WhatsappResubscribedHistoryEventAction = {
    whatsappresubscribed: 'whatsapp.resubscribed',
};
export const WhatsappResubscribedHistoryEventChannel = {
    whatsapp: 'whatsapp',
};
export const WhatsappNumberChangedHistoryEventAction = {
    whatsappnumber_changed: 'whatsapp.number_changed',
};
export const WhatsappNumberChangedHistoryEventChannel = {
    whatsapp: 'whatsapp',
};
export const WhatsappEngagementTrackingGrantedHistoryEventAction = {
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
};
export const WhatsappEngagementTrackingGrantedHistoryEventChannel = {
    whatsapp: 'whatsapp',
};
export const WhatsappEngagementTrackingDeniedHistoryEventAction = {
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
};
export const WhatsappEngagementTrackingDeniedHistoryEventChannel = {
    whatsapp: 'whatsapp',
};
export const TelegramBoundWebhookEventType = {
    telegrambound: 'telegram.bound',
};
export const TelegramBroadcastResourceChannel = {
    telegram: 'telegram',
};
export const TelegramBroadcastVariantChannel = {
    telegram: 'telegram',
};
export const TelegramEngagementTrackingDeniedWebhookEventType = {
    telegramengagement_tracking_denied: 'telegram.engagement_tracking_denied',
};
export const TelegramEngagementTrackingGrantedWebhookEventType = {
    telegramengagement_tracking_granted: 'telegram.engagement_tracking_granted',
};
export const TelegramReceivedWebhookEventType = {
    telegramreceived: 'telegram.received',
};
export const TelegramResubscribedWebhookEventType = {
    telegramresubscribed: 'telegram.resubscribed',
};
export const TelegramUnboundWebhookEventType = {
    telegramunbound: 'telegram.unbound',
};
export const TelegramUnsubscribedWebhookEventType = {
    telegramunsubscribed: 'telegram.unsubscribed',
};
export const TestSendSender = {
    system: 'system',
    integration: 'integration',
};
export const TokenOnlyScope = {
    'contacts:erase': 'contacts:erase',
    'captured_messages:read': 'captured_messages:read',
    'captured_messages:write': 'captured_messages:write',
    'tokens:read': 'tokens:read',
    'tokens:write': 'tokens:write',
    'audit:read': 'audit:read',
};
export const TopicSubscriptionState = {
    inactive: 'inactive',
    active: 'active',
    pending: 'pending',
    failed: 'failed',
};
export const TrackingDomainRotationState = {
    current: 'current',
    replacement: 'replacement',
    retired: 'retired',
};
export const TrackingDomainServingState = {
    pending: 'pending',
    dns_verified: 'dns_verified',
    serving: 'serving',
};
export const TrackingReason = {
    host_taken: 'host_taken',
};
export const WarehouseFeedInterval = {
    '30m': '30m',
    '1h': '1h',
    '3h': '3h',
    '6h': '6h',
    '12h': '12h',
    '24h': '24h',
};
export const UpdateEmailBroadcastVariantInputChannel = {
    email: 'email',
};
export const UpdateSmsBroadcastVariantInputChannel = {
    sms: 'sms',
};
export const UpdateTelegramBroadcastVariantInputChannel = {
    telegram: 'telegram',
};
export const UpdateWhatsAppBroadcastVariantInputChannel = {
    whatsapp: 'whatsapp',
};
export const Versions = {
    '100': '1.0.0',
};
export const VisitStartedWebhookEventType = {
    visitstarted: 'visit.started',
};
export const WarehouseFeedState = {
    running: 'running',
    paused: 'paused',
};
export const WarehouseFeedLoadState = {
    first: 'first',
    following: 'following',
    again: 'again',
};
export const WarehouseFeedStartOverReason = {
    stood_still: 'stood_still',
    database_moved: 'database_moved',
    table_missing: 'table_missing',
    by_hand: 'by_hand',
    columns_gained: 'columns_gained',
};
export const WebhookAttemptOrigin = {
    schedule: 'schedule',
    redelivery: 'redelivery',
    test: 'test',
};
export const WebhookAttemptOutcome = {
    delivered: 'delivered',
    failed: 'failed',
};
export const WebhookErrorKind = {
    timeout: 'timeout',
    blocked_address: 'blocked_address',
    http_status: 'http_status',
    dns: 'dns',
    connection_refused: 'connection_refused',
    connection_reset: 'connection_reset',
    tls: 'tls',
    protocol: 'protocol',
    network: 'network',
    expired: 'expired',
};
export const WebhookChangeSourceKind = {
    user: 'user',
    api_token: 'api_token',
    organization_token: 'organization_token',
    staff: 'staff',
    system: 'system',
    contact: 'contact',
    personal_token: 'personal_token',
    agent_connection: 'agent_connection',
};
export const WebhookDisabledReason = {
    owner: 'owner',
    gone: 'gone',
    persistent_failure: 'persistent_failure',
};
export const WhatsappConfirmedWebhookEventType = {
    whatsappconfirmed: 'whatsapp.confirmed',
};
export const WhatsappUnsubscribedWebhookEventType = {
    whatsappunsubscribed: 'whatsapp.unsubscribed',
};
export const WhatsappReceivedWebhookEventType = {
    whatsappreceived: 'whatsapp.received',
};
export const WhatsappReadWebhookEventType = {
    whatsappread: 'whatsapp.read',
};
export const WhatsappResubscribedWebhookEventType = {
    whatsappresubscribed: 'whatsapp.resubscribed',
};
export const WhatsappNumberChangedWebhookEventType = {
    whatsappnumber_changed: 'whatsapp.number_changed',
};
export const WhatsappEngagementTrackingGrantedWebhookEventType = {
    whatsappengagement_tracking_granted: 'whatsapp.engagement_tracking_granted',
};
export const WhatsappEngagementTrackingDeniedWebhookEventType = {
    whatsappengagement_tracking_denied: 'whatsapp.engagement_tracking_denied',
};
export const WhatsAppBroadcastResourceChannel = {
    whatsapp: 'whatsapp',
};
export const WhatsAppBroadcastVariantChannel = {
    whatsapp: 'whatsapp',
};
export const WhatsAppButtonKind = {
    url: 'url',
    phone_number: 'phone_number',
    quick_reply: 'quick_reply',
    other: 'other',
};
