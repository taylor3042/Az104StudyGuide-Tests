// Adapted from the AZ-104 Prep study guide supplied by the user.
// Source: https://claude.ai/artifact/K7k1V8RaeYSemsxSuLcbKG
// Question IDs remain stable for saved attempts.
var EXAM = {
  "domains": [
    {
      "id": "identity",
      "name": "Identities & governance",
      "full": "Manage Azure identities and governance",
      "weight": "20–25%",
      "w": 22.5,
      "topics": [
        {
          "id": "entra",
          "title": "Entra ID users, groups, licenses & SSPR",
          "skills": [
            "Create users and groups",
            "Manage user and group properties",
            "Manage licenses in Microsoft Entra ID",
            "Manage external users",
            "Configure SSPR"
          ],
          "traps": [
            "Dynamic user groups require enough qualifying licenses to cover their unique user members. Dynamic device members do not need individual licenses.",
            "<b>Dynamic device groups can only be security groups.</b> Microsoft 365 groups cannot hold devices.",
            "<b>Group-based licensing</b> needs P1, or an Office 365 E3 / Microsoft 365 plan that includes it. A user needs a <b>Usage location</b> before any license can be assigned. This is a classic 'why did the assignment fail' answer.",
            "<b>Guest (B2B) users</b> are invited from <i>External Identities / New user → Invite external user</i>. They get UserType = Guest. You can bulk invite with a CSV.",
            "<b>SSPR for cloud-only users</b>: Microsoft 365 Business Standard or higher, or Entra ID P1/P2. <b>Password writeback</b> for synced users: P1/P2 or M365 Business Premium. Entra ID Free does NOT include SSPR (reset) for users.",
            "SSPR scope is <b>None / Selected (ONE group) / All</b>. If the question says 'pilot for group X', the answer is 'Selected' pointed at that group. The admin center lets you pick only one group, but nested members of that group are included.",
            "Administrators are <b>always</b> enabled for SSPR and must use two methods. The SSPR policy scope doesn't turn this off.",
            "Deleted users, Microsoft 365 groups and eligible cloud security groups in public-cloud tenants can be restored for 30 days.",
            "Synced users (from on-prem AD via Entra Connect) must be edited <b>on-premises</b>. You can't change their name/UPN in the portal."
          ],
          "summary": [
            "Entra ID (formerly Azure AD) is the identity provider for Azure. Tenant = one directory instance.",
            "User types: <b>Member</b> (internal) and <b>Guest</b> (B2B). Sources: cloud-only, synced from AD DS, or invited external.",
            "Group types: <b>Security</b> (access to resources, RBAC, apps) and <b>Microsoft 365</b> (mailbox, SharePoint, Teams). Membership: <b>Assigned</b>, <b>Dynamic user</b>, <b>Dynamic device</b>.",
            "Bulk operations: bulk create, invite, delete, and download from CSV in the portal.",
            "Licenses: assign directly or via group (P1). Every user needs a Usage location first.",
            "SSPR: choose methods (mobile app, SMS, email, security questions, office phone), how many are required (1 or 2), registration at sign-in, and notifications.",
            "Administrative units: limit an admin's scope to a subset of users/groups/devices, like an OU. Using them needs P1."
          ],
          "deep": "\n<h4>How dynamic membership works</h4>\n<p>A dynamic group has a <b>membership rule</b>, for example <code>(user.department -eq \"Sales\") -and (user.country -eq \"Belgium\")</code>. Entra ID evaluates the rule continuously and adds or removes members. You <b>cannot manually add</b> members to a dynamic group. To change the type, switch the membership type (assigned ↔ dynamic) on the group's properties.</p>\n<p>Device rules use <code>device.</code> attributes such as <code>device.deviceOSType -eq \"Windows\"</code>. They only apply to security groups.</p>\n<h4>Licensing flow</h4>\n<ol><li>Set <b>Usage location</b> on the user. It's required because some services are not available in every country.</li>\n<li>Assign the license to the user directly, or to a group (group-based licensing). Group licenses are inherited. You can disable individual service plans per assignment.</li>\n<li>Conflicts, such as two mutually exclusive plans or not enough licenses, show up as errors on the group's <i>Licenses</i> blade.</li></ol>\n<h4>External identities (B2B)</h4>\n<p>You invite a partner by email. They redeem with their own identity (their Entra tenant, Microsoft account, Google, or a one-time passcode). <b>External collaboration settings</b> control who may invite (admins only, members, or guests too) and which domains are allowed or blocked. Guests can get Azure RBAC roles like any user.</p>\n<h4>SSPR configuration steps</h4>\n<ol><li>Entra ID → Password reset → Properties: enable for <i>Selected</i> group or <i>All</i>.</li>\n<li>Authentication methods: number required (1–2) and allowed methods.</li>\n<li>Registration: require users to register at sign-in, and re-confirm every N days.</li>\n<li>Notifications: notify users on reset, and notify admins when another admin resets.</li>\n<li>On-premises integration: password writeback (Entra Connect / Cloud Sync) for hybrid users.</li></ol>\n<h4>Entra roles vs Azure roles</h4>\n<p><b>Entra roles</b> (Global Administrator, User Administrator, etc.) control the <i>directory</i>. <b>Azure RBAC roles</b> (Owner, Contributor, etc.) control <i>Azure resources</i>. A Global Administrator has no Azure resource access by default. They can <b>elevate access</b> to become User Access Administrator at root scope \"/\" (Entra ID → Properties → \"Access management for Azure resources\").</p>",
          "learn": [
            [
              "Dynamic membership rules",
              "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
            ],
            [
              "SSPR licensing",
              "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-licensing"
            ],
            [
              "Group-based licensing",
              "https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing"
            ]
          ]
        },
        {
          "id": "groups",
          "title": "Groups: security vs Microsoft 365, dynamic membership & licensing",
          "skills": [
            "Create users and groups",
            "Manage user and group properties",
            "Manage licenses in Microsoft Entra ID"
          ],
          "traps": [
            "<b>Microsoft 365 groups hold users only.</b> No devices, no service principals, no nested groups. <b>Security groups</b> can hold users, devices, service principals, and other groups.",
            "<b>Dynamic device</b> membership only works on <b>security</b> groups. A rule is either a user rule or a device rule, never both. Device rules can't use the device owner's attributes.",
            "<b>Dynamic membership needs Entra ID P1</b> for every unique <b>user</b> in dynamic groups (you must own enough licenses, not necessarily assign them). <b>Dynamic device groups need no license.</b>",
            "You <b>can't add or remove members manually</b> in a dynamic group. Converting <b>Assigned → Dynamic</b> removes existing members who don't match the rule and adds everyone who does.",
            "Rule string comparisons are <b>case-insensitive</b> (Sales = sales). <code>user.objectId -ne null</code> = all users <b>including guests</b>. Add <code>-and (user.userType -eq \"Member\")</code> to exclude them.",
            "<b>Direct reports rule</b>: <code>Direct Reports for \"&lt;managerObjectId&gt;\"</code>. It covers direct reports only (not their reports) and can't be combined with other expressions.",
            "<b>Group-based licensing ignores nested groups.</b> Only first-level (direct) members get the license. It works with security groups, mail-enabled security groups, and Microsoft 365 groups, assigned or dynamic.",
            "Group-based licensing needs <b>P1</b> (or an M365/O365 plan that includes it). A user without a usage location <b>inherits the tenant's location</b> via group licensing. Direct assignment fails without one.",
            "<b>Role-assignable groups</b> (to give Entra roles to a group): set <b>isAssignableToRole at creation only</b>, <b>Assigned</b> membership only (no dynamic), <b>no nesting</b>, P1, max 500 per tenant. Creating one needs <b>Privileged Role Administrator</b>.",
            "Deleted users, Microsoft 365 groups and eligible cloud security groups in public-cloud tenants can be restored for 30 days.",
            "<b>Expiration policy</b> applies to <b>Microsoft 365 groups only</b>, needs P1, minimum 30 days, and active groups auto-renew. Owners get mails at 30, 15, and 1 days before expiry.",
            "<b>Distribution lists and mail-enabled security groups</b> are managed in the Exchange or Microsoft 365 admin center, not the Entra admin center. <b>Synced groups</b> (from AD DS) are managed on-premises.",
            "Users requesting to join a group and owners approving it in My Groups (self-service group management) need <b>P1</b>.",
            "Azure RBAC on a group is <b>transitive</b>: members of a nested group also get the role (unlike group-based licensing). Use <b>security groups</b> for access to Azure resources."
          ],
          "summary": [
            "<b>Security group</b>: access control for Azure RBAC, apps, licensing, Conditional Access, and SharePoint permissions. Members: users, devices, service principals, groups. Owners: users or service principals.",
            "<b>Microsoft 365 group</b>: collaboration (shared mailbox, calendar, SharePoint site, Planner, Teams). Members: users only (including guests). Can be dynamic (users). Supports expiration and a 30-day restore.",
            "<b>Membership types</b>: Assigned (manual), Dynamic user (rule on user attributes), Dynamic device (rule on device attributes, security groups only).",
            "<b>Licensing summary</b>: dynamic user groups need P1 per member user. Group-based licensing needs P1 (or an included plan). Role-assignable groups need P1. Self-service join/approve needs P1. Expiration policy needs P1. Basic assigned groups are free.",
            "Group creation settings: 'Users can create security groups' and 'Users can create Microsoft 365 groups' (Yes/No). To allow only some users, give them a role such as Groups Administrator."
          ],
          "deep": "\n<h4>Security group vs Microsoft 365 group</h4>\n<table class=\"mini\"><tr><th></th><th>Security group</th><th>Microsoft 365 group</th></tr>\n<tr><td>Purpose</td><td>Access to resources, apps, licenses</td><td>Collaboration (mailbox, SharePoint, Teams, Planner)</td></tr>\n<tr><td>Members</td><td>Users, devices, service principals, groups</td><td>Users only (incl. guests)</td></tr>\n<tr><td>Nesting</td><td>Yes (can contain groups)</td><td>No</td></tr>\n<tr><td>Dynamic user</td><td>Yes (P1)</td><td>Yes (P1)</td></tr>\n<tr><td>Dynamic device</td><td>Yes (no license needed)</td><td>No</td></tr>\n<tr><td>Azure RBAC / app assignment</td><td>Yes, the standard choice</td><td>Use security groups for this</td></tr>\n<tr><td>Group-based licensing</td><td>Yes</td><td>Yes</td></tr>\n<tr><td>Role-assignable option</td><td>Yes (at creation)</td><td>Yes (at creation)</td></tr>\n<tr><td>Deleted → restore</td><td>30 days for eligible cloud security groups</td><td>30 days</td></tr>\n<tr><td>Expiration policy</td><td>No</td><td>Yes (P1)</td></tr>\n<tr><td>Managed in</td><td>Entra admin center</td><td>Entra or Microsoft 365 admin center</td></tr></table>\n<p>Mail-enabled security groups and distribution lists also exist, but they're managed in Exchange / the Microsoft 365 admin center.</p>\n<h4>Dynamic rule examples to recognize</h4>\n<pre>user.department -eq \"Sales\"                               # case-insensitive value\n(user.department -eq \"Sales\") -and (user.country -eq \"BE\")\nuser.department -in [\"Sales\",\"Marketing\"]\nuser.jobTitle -startsWith \"Engineer\"\nuser.objectId -ne null                                    # all users incl. guests\n(user.objectId -ne null) -and (user.userType -eq \"Member\") # members only\ndevice.deviceOSType -eq \"Windows\"                         # security group only\nDirect Reports for \"&lt;manager objectId&gt;\"                  # alone, direct reports only</pre>\n<p>Device rules can't reference user attributes. Up to 15,000 dynamic groups per tenant. Rules up to 3,072 characters.</p>\n<h4>Licensing scenarios</h4>\n<ul><li><b>Assign licenses by department automatically</b>: dynamic user group (P1) + group-based licensing.</li>\n<li><b>Group contains another group</b>: members of the nested group do <b>not</b> receive the license. Assign to the nested group directly, or flatten the membership.</li>\n<li><b>License errors with groups</b> (not enough licenses, conflicting plans, usage location not allowed) show later on the group's Licenses page. Fix them, then <b>Reprocess</b>.</li>\n<li><b>Direct + group assignment</b> of the same product: the user keeps one license. Remove the direct assignment to manage everything by group.</li></ul>\n<h4>Giving Entra roles to a group</h4>\n<p>Create a new group with <b>\"Microsoft Entra roles can be assigned to the group\" = Yes</b> (you can't convert an existing group). Membership is assigned only. No nested groups. Privileged Role Administrator creates it. For just-in-time activation use PIM (P2).</p>",
          "learn": [
            [
              "Compare groups",
              "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups"
            ],
            [
              "Dynamic membership rules",
              "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
            ],
            [
              "Group-based licensing",
              "https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing"
            ],
            [
              "Role-assignable groups",
              "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/groups-concept"
            ],
            [
              "M365 group expiration",
              "https://learn.microsoft.com/en-us/entra/identity/users/groups-lifecycle"
            ]
          ]
        },
        {
          "id": "rbac",
          "title": "Azure RBAC: roles, scopes & interpreting access",
          "skills": [
            "Manage built-in Azure roles",
            "Assign roles at different scopes",
            "Interpret access assignments"
          ],
          "traps": [
            "<b>Contributor cannot assign roles.</b> To grant access you need Owner, User Access Administrator, or Role Based Access Control Administrator.",
            "<b>Role Based Access Control Administrator</b> can manage role assignments but NOT resources. You can add <b>conditions</b> to it, for example 'may only assign Backup Operator'. This is the least-privilege answer for delegating access management.",
            "RBAC is <b>additive</b>. Reader at subscription plus Contributor on a resource group means Contributor on that RG. Only <b>deny assignments</b> override, and you can't create them yourself: Blueprints, managed apps, and deployment stacks create them.",
            "Assignments <b>inherit downward</b>: management group → subscription → resource group → resource. You can't block inheritance.",
            "<b>Control plane vs data plane</b>: Owner on a storage account does NOT let you read blobs with Entra auth. You need <b>Storage Blob Data Reader/Contributor</b>. Owner can list keys though, and keys give full access.",
            "Custom roles: <code>Actions</code> / <code>NotActions</code> are control plane, <code>DataActions</code> / <code>NotDataActions</code> are data plane, and <code>AssignableScopes</code> sets where the role can be used. NotActions is <i>not</i> a deny. It just subtracts from Actions.",
            "Custom roles can have a management group in AssignableScopes, but only one management group per role, and they can't include DataActions at MG scope.",
            "<b>Virtual Machine Contributor</b> manages VMs but gives NO access to the VM's OS, and not to the VNet or storage it connects to. For signing in with Entra you need <b>Virtual Machine Administrator Login</b> or <b>Virtual Machine User Login</b>."
          ],
          "summary": [
            "A role assignment = <b>security principal</b> (user, group, service principal, managed identity) + <b>role definition</b> + <b>scope</b>.",
            "Four fundamental roles: <b>Owner</b> (everything + assign roles), <b>Contributor</b> (everything except assigning access), <b>Reader</b> (view), <b>User Access Administrator</b> (manage access only).",
            "Plus <b>Role Based Access Control Administrator</b>: assign roles, can be limited with conditions.",
            "Scopes: management group, subscription, resource group, resource. Assign at the narrowest scope that works.",
            "<i>Access control (IAM) → Check access</i> and <i>Role assignments</i> show effective access, including inherited assignments.",
            "Managed identities: <b>system-assigned</b> (tied to one resource's lifecycle) or <b>user-assigned</b> (standalone, shareable across resources)."
          ],
          "deep": "\n<h4>How Azure evaluates access</h4>\n<ol><li>The user gets a token from Entra ID that contains their group memberships.</li>\n<li>Azure Resource Manager collects every role assignment that applies at the target scope, including inherited ones from parents, for the user and their groups.</li>\n<li>It checks deny assignments first. If one matches, the request is blocked.</li>\n<li>It checks whether any assigned role's <code>Actions</code> (minus <code>NotActions</code>) cover the operation, for example <code>Microsoft.Compute/virtualMachines/start/action</code>.</li>\n<li>If there's a condition (ABAC), it evaluates it.</li></ol>\n<h4>Reading a custom role definition</h4>\n<pre>{\n  \"Name\": \"VM Operator\",\n  \"Actions\": [\n    \"Microsoft.Compute/virtualMachines/read\",\n    \"Microsoft.Compute/virtualMachines/start/action\",\n    \"Microsoft.Compute/virtualMachines/restart/action\"\n  ],\n  \"NotActions\": [],\n  \"DataActions\": [],\n  \"AssignableScopes\": [\"/subscriptions/&lt;id&gt;/resourceGroups/rg-prod\"]\n}</pre>\n<p>This role can read, start, and restart VMs, but <b>not deallocate</b> (<code>deallocate/action</code>) or stop (<code>powerOff/action</code>). It can only be assigned inside rg-prod. Exam questions often show a JSON like this and ask what the user can do. Read each action string literally.</p>\n<p><b>Wildcards</b>: <code>Microsoft.Compute/*</code> means every compute operation. <code>*/read</code> means read on all types.</p>\n<h4>Tools</h4>\n<p>Portal (IAM blade), <code>New-AzRoleAssignment</code>, <code>az role assignment create --assignee --role --scope</code>. For custom roles: <code>New-AzRoleDefinition -InputFile role.json</code> or <code>az role definition create</code>.</p>\n<h4>Classic roles</h4>\n<p>Co-Administrator and Service Administrator are retired. If an option mentions them, it's almost always wrong.</p>",
          "learn": [
            [
              "Built-in roles",
              "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles"
            ],
            [
              "Custom roles",
              "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles"
            ],
            [
              "Delegate with conditions",
              "https://learn.microsoft.com/en-us/azure/role-based-access-control/delegate-role-assignments-overview"
            ]
          ]
        },
        {
          "id": "governance",
          "title": "Policy, locks, tags, management groups & cost",
          "skills": [
            "Implement and manage Azure Policy",
            "Configure resource locks",
            "Apply and manage tags",
            "Manage resource groups",
            "Manage subscriptions",
            "Manage costs (alerts, budgets, Advisor)",
            "Configure management groups"
          ],
          "traps": [
            "<b>Tags are NOT inherited.</b> A tag on a resource group doesn't flow to its resources. Use the Azure Policy <i>'Inherit a tag from the resource group'</i> (Modify effect) and run a remediation task for existing resources.",
            "Some resource types don't support tags, and tags on a resource group are not applied to billing of resources in it.",
            "<b>Locks apply to everyone, including Owners.</b> To delete a locked resource, remove the lock first (you need Owner or User Access Administrator, i.e. <code>Microsoft.Authorization/locks/*</code>).",
            "<b>ReadOnly lock side effects</b>: on a storage account it blocks <b>List Keys</b> (a POST), so portal users can't open data with key auth. On a VM it blocks start/stop/restart. On an App Service plan it blocks scaling. On a resource group it blocks adding resources.",
            "<b>CanNotDelete</b> still allows modification. Locks inherit from parent scope. The most restrictive lock wins.",
            "<b>Policy vs RBAC</b>: RBAC controls <i>who</i> can act, Policy controls <i>what</i> the resource may look like. A Deny policy blocks even an Owner.",
            "Existing non-compliant resources are <b>not</b> changed by a new Deny or Audit policy. They show as non-compliant. Only <b>Modify</b> and <b>DeployIfNotExists</b> can fix them, and only through a <b>remediation task</b>, which needs a <b>managed identity</b> on the assignment.",
            "Compliance isn't instant: a new assignment is applied within minutes and then evaluated, and the standard compliance scan runs every 24 hours. You can trigger a scan on demand (<code>az policy state trigger-scan</code>).",
            "<b>Management group depth</b>: 6 levels below the root. A subscription has exactly one parent MG. Moving a subscription requires rights on both the source and the target MG.",
            "<b>Moving resources</b>: both source and target RG are locked for writes during the move. The resource keeps its <b>region</b>. The resource ID changes, so update scripts. Not every type can move (check the move-support list)."
          ],
          "summary": [
            "Hierarchy: <b>Root management group → management groups → subscriptions → resource groups → resources</b>.",
            "<b>Azure Policy</b>: definition (the rule) → assignment (at a scope, with optional exclusions/parameters) → compliance. Group definitions into an <b>initiative</b>.",
            "Effects, in evaluation order: <b>Disabled → Append/Modify → Deny/DenyAction → Audit → AuditIfNotExists / DeployIfNotExists</b>.",
            "<b>Exemptions</b> (waiver/mitigated) apply to specific resources. <b>Exclusions</b> (notScopes) are part of the assignment.",
            "Locks: <b>CanNotDelete</b> (Delete) and <b>ReadOnly</b>. Set them at subscription, RG, or resource scope.",
            "Tags: name/value pairs, 50 per resource. Used for cost reporting and automation.",
            "Cost Management: <b>budgets</b> (alert at % of actual or forecast spend; can trigger action groups, but do not stop resources by themselves), <b>cost alerts</b>, <b>cost analysis</b>, and <b>Advisor</b> recommendations (cost, security, reliability, operational excellence, performance)."
          ],
          "deep": "\n<h4>Policy effects in detail</h4>\n<table class=\"mini\"><tr><th>Effect</th><th>What it does</th><th>Fixes existing?</th></tr>\n<tr><td>Deny</td><td>Blocks create/update that doesn't match</td><td>No (reports non-compliant)</td></tr>\n<tr><td>DenyAction</td><td>Blocks specific actions (for example delete) on matching resources</td><td>n/a</td></tr>\n<tr><td>Audit</td><td>Logs a warning; resource created anyway</td><td>No</td></tr>\n<tr><td>Append</td><td>Adds fields during create/update (for example IP rules)</td><td>No</td></tr>\n<tr><td>Modify</td><td>Adds/updates/removes tags or properties</td><td>Yes, through a remediation task</td></tr>\n<tr><td>AuditIfNotExists</td><td>Audits if a related resource is missing (for example no extension)</td><td>No</td></tr>\n<tr><td>DeployIfNotExists</td><td>Deploys the missing related resource (for example diagnostic settings)</td><td>Yes, through a remediation task</td></tr></table>\n<p>Modify and DeployIfNotExists need a <b>managed identity</b> on the policy assignment, with the right RBAC roles (roleDefinitionIds in the policy). The portal creates it when you tick <i>Create a remediation task</i>.</p>\n<h4>Allowed locations vs allowed resource types</h4>\n<p>Two classic built-ins: <b>Allowed locations</b> (resources) and <b>Allowed locations for resource groups</b> are separate policies. If a question says \"RGs must be in West Europe\", pick the resource-group one. <b>Allowed resource types</b> and <b>Not allowed resource types</b> restrict what can be deployed.</p>\n<h4>Locks and ARM operations</h4>\n<p>Locks act on the <b>control plane</b> (management.azure.com). A ReadOnly lock on a storage account doesn't stop data writes with an existing SAS or key. It only blocks management operations, and <i>listKeys</i> is one of those. That's why portal data access breaks.</p>\n<h4>Subscriptions</h4>\n<p>You can transfer billing ownership, change the directory (tenant) a subscription trusts, rename, or cancel it. <b>Changing the tenant deletes all RBAC role assignments</b> and breaks managed identities. They must be recreated.</p>\n<h4>Cost tooling</h4>\n<ul><li><b>Budgets</b>: scope (MG, subscription, RG), amount, reset period, thresholds on <b>Actual</b> or <b>Forecasted</b> cost, email recipients, and action groups. An action group can call a runbook or Logic App to shut things down. The budget itself never stops anything.</li>\n<li><b>Cost alerts</b>: budget alerts, credit alerts, department spending quota alerts, anomaly alerts.</li>\n<li><b>Advisor</b>: right-size or shut down underused VMs, buy reservations, delete idle resources. The score is per category.</li>\n<li>Savings options: <b>Reservations</b> (1 or 3 years, specific SKU/region), <b>Savings plans</b> (hourly commitment, flexible across SKUs), <b>Azure Hybrid Benefit</b> (bring your Windows Server/SQL licenses), Spot VMs, auto-shutdown.</li></ul>",
          "learn": [
            [
              "Policy effects",
              "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-basics"
            ],
            [
              "Resource locks",
              "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
            ],
            [
              "Management groups",
              "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"
            ],
            [
              "Budgets",
              "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
            ]
          ]
        }
      ]
    },
    {
      "id": "storage",
      "name": "Storage",
      "full": "Implement and manage storage",
      "weight": "15–20%",
      "w": 17.5,
      "topics": [
        {
          "id": "stg-access",
          "title": "Storage access: keys, SAS, policies, firewall, Files identity",
          "skills": [
            "Configure Azure Storage firewalls and virtual networks",
            "Create and use SAS tokens",
            "Configure stored access policies",
            "Manage access keys",
            "Configure identity-based access for Azure Files"
          ],
          "traps": [
            "User delegation SAS uses an Entra-authorized delegation key. REST version 2025-07-05 extended support to Files, Queues, and Tables. A delegation key can be valid for up to seven days.",
            "To revoke an <b>ad hoc SAS</b>, you must <b>regenerate the key that signed it</b>, which breaks everything else using that key. To revoke a SAS without rotating keys, it has to be tied to a <b>stored access policy</b>: delete or change the policy.",
            "Stored access policies: max <b>5 per container / file share / queue / table</b>. They only work with a <b>service SAS</b>, never an account SAS or user delegation SAS.",
            "If <b>'Allow storage account key access'</b> is disabled, every SAS signed with a key (service/account) stops working. User delegation SAS still works.",
            "Key rotation without downtime: move apps to <b>key2</b> → regenerate <b>key1</b> → move apps back to key1 → regenerate key2. Two keys exist exactly for this.",
            "Firewall 'selected networks' + VNet rule needs a <b>service endpoint for Microsoft.Storage</b> on the subnet. IP rules only accept <b>public</b> IPs. Private ranges (10.x, 192.168.x) are rejected.",
            "Service endpoint = the traffic stays on the Azure backbone, but the storage account keeps its <b>public</b> endpoint/IP. Private endpoint = the account gets a <b>private IP in your VNet</b>, usable from on-premises over VPN/ExpressRoute and from peered VNets. Service endpoints do NOT work from on-premises.",
            "A private endpoint is per <b>sub-resource</b> (blob, file, queue, table, dfs, web). You need a <b>private DNS zone</b> such as <code>privatelink.blob.core.windows.net</code> linked to the VNet, or name resolution still returns the public IP.",
            "Azure Files identity auth: <b>share-level</b> permissions come from Azure RBAC (<i>Storage File Data SMB Share Reader / Contributor / Elevated Contributor</i>). <b>Directory/file-level</b> permissions are Windows ACLs (NTFS). You need both. 'Elevated Contributor' is the one that can change ACLs.",
            "Only <b>one</b> identity source per storage account for Files: AD DS, Entra Domain Services, or Entra Kerberos. SMB uses <b>TCP 445</b>. If a question says the client can't connect, check outbound 445 (often blocked by ISPs)."
          ],
          "summary": [
            "Authorization options for data: <b>Entra ID (RBAC data roles)</b> (preferred), <b>shared key</b> (account keys), <b>SAS</b>, and anonymous public read (Blob, if allowed).",
            "SAS types: <b>User delegation</b> (Entra user delegation key), <b>Service</b> (one service; can reference a stored access policy), <b>Account</b> (multiple services, service-level operations).",
            "SAS fields: signed permissions (r,w,d,l,a,c…), start/expiry, allowed IPs, protocol (HTTPS only), resource types (service/container/object), signature.",
            "Network: <b>Public access: Enabled from all networks / Enabled from selected VNets and IPs / Disabled</b>. Exceptions: trusted Azure services, resource instances.",
            "Data roles: Storage Blob Data Reader/Contributor/Owner, Storage Queue Data…, Storage File Data SMB…, Storage Table Data….",
            "Azure Files identity sources: on-prem <b>AD DS</b> (identities synced to Entra), <b>Entra Domain Services</b>, <b>Entra Kerberos</b> (hybrid identities; clients join or hybrid-join Entra, no line of sight to DCs needed)."
          ],
          "deep": "\n<h4>How a SAS works</h4>\n<p>A SAS is a URL query string. The <code>sig</code> is an HMAC of the other fields, computed with either the account key (service/account SAS) or a <b>user delegation key</b> obtained from Entra ID (user delegation SAS). Azure recomputes the signature on each request. Change any field and it fails. Azure doesn't store ad hoc SAS tokens, so it can't revoke one. It can only invalidate the key.</p>\n<pre>https://acct.blob.core.windows.net/reports/q3.pdf\n  ?sv=2022-11-02&sp=r&st=2026-10-01T08:00Z&se=2026-10-01T16:00Z\n  &spr=https&sip=203.0.113.10&sr=b&sig=...</pre>\n<p>This is a <b>read</b> (sp=r) SAS on a single <b>blob</b> (sr=b), HTTPS only, from one IP, valid for 8 hours.</p>\n<h4>Stored access policy</h4>\n<p>A stored access policy is defined on a container/share/queue/table, with an ID, start, expiry, and permissions. A service SAS references it with <code>si=policyname</code> and then inherits those values. Editing the policy changes every SAS that uses it. Deleting it revokes them all. Changes can take up to <b>30 seconds</b> to apply.</p>\n<h4>Service endpoint vs private endpoint</h4>\n<table class=\"mini\"><tr><th></th><th>Service endpoint</th><th>Private endpoint</th></tr>\n<tr><td>Destination IP</td><td>Public IP of service</td><td>Private IP in your subnet</td></tr>\n<tr><td>Configured on</td><td>Subnet + service firewall</td><td>A NIC resource in the subnet</td></tr>\n<tr><td>On-prem access</td><td>No</td><td>Yes (VPN/ER)</td></tr>\n<tr><td>Scope</td><td>All accounts of that service type (use service endpoint policies to narrow)</td><td>One specific resource and sub-resource</td></tr>\n<tr><td>DNS changes</td><td>None</td><td>privatelink zone required</td></tr>\n<tr><td>Cost</td><td>Free</td><td>Per hour + per GB</td></tr></table>\n<h4>Azure Files with AD DS: steps</h4>\n<ol><li>Sync identities with Entra Connect.</li>\n<li>Join the storage account to AD DS (the AzFilesHybrid module creates a computer/service account object).</li>\n<li>Assign share-level RBAC (or a default share-level permission for all authenticated users).</li>\n<li>Mount the share with a storage key once as a superuser, and set NTFS ACLs (icacls or Explorer).</li>\n<li>Users mount <code>\\\\acct.file.core.windows.net\\share</code> with their own identity.</li></ol>",
          "learn": [
            [
              "SAS overview",
              "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
            ],
            [
              "Stored access policy",
              "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy"
            ],
            [
              "Storage firewall",
              "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security"
            ],
            [
              "Files identity auth",
              "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-active-directory-overview"
            ]
          ]
        },
        {
          "id": "stg-accounts",
          "title": "Storage accounts: types, redundancy, replication, encryption, tools",
          "skills": [
            "Create and configure storage accounts",
            "Configure Azure Storage redundancy",
            "Configure object replication",
            "Configure storage account encryption",
            "Manage data by using Storage Explorer and AzCopy"
          ],
          "traps": [
            "<b>Archive tier</b> is only supported on <b>LRS, GRS, RA-GRS</b>. NOT on ZRS, GZRS, or RA-GZRS. 'Need archive + zone redundancy' has no solution in one account.",
            "<b>Premium</b> accounts support <b>LRS and ZRS only</b>, with no geo-redundancy. Premium file shares need the <b>FileStorage</b> account kind. Premium block blobs need <b>BlockBlobStorage</b>.",
            "<b>Read access to the secondary</b> requires <b>RA-GRS or RA-GZRS</b>. It uses the <code>-secondary</code> endpoint. Plain GRS secondary is readable only after a failover.",
            "Survive a <b>zone</b> failure → ZRS. Survive a <b>region</b> failure → GRS. Both, plus read in the secondary → RA-GZRS.",
            "<b>Object replication</b> needs <b>blob versioning on BOTH</b> source and destination, and <b>change feed on the source</b>. Block blobs only. Asynchronous. Destination blobs become read-only. Not the same thing as GRS.",
            "Object replication doesn't replicate blobs in the <b>archive</b> tier, snapshots, or append/page blobs. Cross-tenant replication is off by default (<code>AllowCrossTenantReplication</code>).",
            "<b>Customer-managed keys</b> in Key Vault need <b>soft delete + purge protection</b> on the vault, and the storage account needs a <b>managed identity</b> with key permissions (Key Vault Crypto Service Encryption User).",
            "<b>Infrastructure encryption</b> (double encryption) can only be enabled <b>when the account is created</b>.",
            "<b>AzCopy</b> is the CLI for bulk and server-to-server copies (<code>azcopy copy</code>, <code>azcopy sync</code>). Auth is Entra (<code>azcopy login</code>) or SAS. <b>Storage Explorer</b> is the GUI and uses AzCopy under the hood.",
            "After an unplanned customer-managed failover, the account becomes <b>LRS</b> in the new primary. You must re-enable geo-redundancy."
          ],
          "summary": [
            "Default kind: <b>Standard general-purpose v2</b> (blobs, files, queues, tables). Premium kinds: block blobs, file shares, page blobs.",
            "Names: 3–24 lowercase letters/numbers, globally unique (the DNS name <code>acct.blob.core.windows.net</code>).",
            "Redundancy: <b>LRS</b> (3 copies, 1 datacenter), <b>ZRS</b> (3 zones), <b>GRS</b> (LRS + async LRS in paired region), <b>GZRS</b> (ZRS + LRS in paired region), with RA- variants for read access.",
            "You can change redundancy after creation. LRS↔GRS/RA-GRS is a simple setting change; moving to ZRS/GZRS is a conversion (migration).",
            "Encryption at rest is <b>always on</b> (AES-256). Keys: Microsoft-managed (default) or customer-managed (Key Vault / Managed HSM). <b>Encryption scopes</b> allow different keys per container/blob.",
            "Secure transfer required (HTTPS), minimum TLS version (1.2), and allow blob anonymous access (off by default) are account-level settings.",
            "Bulk data movement: AzCopy, Storage Explorer, Azure Import/Export (disks), Data Box (TBs offline)."
          ],
          "deep": "\n<h4>Redundancy decision tree</h4>\n<table class=\"mini\"><tr><th>Option</th><th>Copies</th><th>Protects against</th><th>Read secondary</th><th>Archive?</th></tr>\n<tr><td>LRS</td><td>3 in 1 DC</td><td>Disk/rack failure</td><td>—</td><td>Yes</td></tr>\n<tr><td>ZRS</td><td>3 across 3 AZs</td><td>Datacenter/zone loss</td><td>—</td><td>No</td></tr>\n<tr><td>GRS</td><td>3 + 3 (paired region)</td><td>Region loss</td><td>After failover</td><td>Yes</td></tr>\n<tr><td>RA-GRS</td><td>3 + 3</td><td>Region loss</td><td>Always</td><td>Yes</td></tr>\n<tr><td>GZRS</td><td>3 zones + 3</td><td>Zone + region</td><td>After failover</td><td>No</td></tr>\n<tr><td>RA-GZRS</td><td>3 zones + 3</td><td>Zone + region</td><td>Always</td><td>No</td></tr></table>\n<p>Geo-replication is <b>asynchronous</b>. Check <b>Last Sync Time</b> to know how much data a failover could lose (RPO is typically under 15 minutes, with no SLA on RPO).</p>\n<h4>Object replication setup</h4>\n<ol><li>Enable versioning on source + destination accounts, and change feed on the source.</li>\n<li>Destination account → Object replication → create rules: source container → destination container. Optional prefix filter. Choose to copy only new blobs, or also existing blobs.</li>\n<li>Azure creates a policy ID on the destination and applies the same policy on the source.</li></ol>\n<p>Use cases: lower read latency in another region, feeding a data processing account, or keeping a copy in a different subscription.</p>\n<h4>Customer-managed keys flow</h4>\n<p>Storage account (managed identity) → Key Vault key (wrap/unwrap). Storage encrypts data with a data encryption key (DEK), and that DEK is wrapped by <b>your</b> key. If you disable or delete the key, the data becomes inaccessible. That's why the vault needs purge protection. Automatic key version rotation is supported if you don't pin a version.</p>\n<h4>AzCopy examples</h4>\n<pre>azcopy login\nazcopy copy \"C:\\data\\*\" \"https://acct.blob.core.windows.net/raw\" --recursive\nazcopy copy \"https://src.blob.core.windows.net/c?SAS\" \"https://dst.blob.core.windows.net/c?SAS\" --recursive\nazcopy sync \"C:\\site\" \"https://acct.blob.core.windows.net/$web\" --delete-destination=true</pre>",
          "learn": [
            [
              "Redundancy",
              "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
            ],
            [
              "Object replication",
              "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
            ],
            [
              "CMK",
              "https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview"
            ],
            [
              "AzCopy",
              "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10"
            ]
          ]
        },
        {
          "id": "stg-data",
          "title": "Blob & Files: containers, shares, tiers, lifecycle, soft delete, versioning",
          "skills": [
            "Create and configure a file share",
            "Create and configure a container",
            "Configure storage tiers",
            "Configure soft delete for blobs and containers",
            "Configure snapshots and soft delete for Azure Files",
            "Configure blob lifecycle management",
            "Configure blob versioning"
          ],
          "traps": [
            "Minimum retention: <b>Cool 30 days, Cold 90 days, Archive 180 days</b>. Moving or deleting earlier costs an early-deletion fee (prorated).",
            "<b>Archive is offline.</b> To read a blob you must <b>rehydrate</b> it to hot/cool/cold. Standard priority takes <b>up to 15 hours</b>, and high priority is faster. <b>Lifecycle management can NOT rehydrate.</b> Use Set Blob Tier or Copy Blob.",
            "The account default tier can be <b>Hot, Cool, or Cold</b>, never Archive. Archive is set per blob.",
            "<b>Blob soft delete</b> protects blobs (1–365 days). <b>Container soft delete</b> protects deleted containers. They're separate settings. Deleting a container with only blob soft delete on means the data is gone.",
            "<b>Versioning</b> automatically keeps previous versions on every overwrite. Soft delete keeps data after delete. Overwrite protection = versioning, and 'undelete' = soft delete. With versioning on, a deleted blob's previous version remains until it is deleted.",
            "<b>Point-in-time restore</b> for block blobs requires <b>versioning + change feed + blob soft delete</b>. The restore window must be shorter than the soft delete retention.",
            "Lifecycle rules run <b>about once a day</b>, and a new or changed policy can take <b>up to 24 hours</b> before it acts. Filters: blob type, prefix, <b>blob index tags</b>. Conditions: days since modification, creation, or <b>last access</b> (needs last access time tracking enabled).",
            "<b>Container public access level</b> (Private / Blob / Container) has no effect unless the account setting <b>'Allow Blob anonymous access'</b> is enabled. It's disabled by default on new accounts.",
            "Azure Files <b>share snapshots</b> are read-only and incremental, taken at share level, up to <b>200</b> per share. Restore a file via 'Previous versions' in Windows or from the portal. Deleting a share deletes its snapshots unless share soft delete is on.",
            "Azure Files <b>soft delete</b> is at <b>share</b> level (1–365 days), not per file. Individual deleted files are recovered from <b>snapshots</b> or Azure Backup, not from soft delete.",
            "SSD-backed classic NFS file shares use premium FileStorage. The provider and media model determine the available NFS options."
          ],
          "summary": [
            "Blob types: <b>Block</b> (files, media, up to ~190 TiB), <b>Append</b> (logs, append only), <b>Page</b> (random read/write, VHDs of unmanaged disks).",
            "Tiers: <b>Hot</b> (frequent), <b>Cool</b> (≥30 d), <b>Cold</b> (≥90 d), <b>Archive</b> (≥180 d, offline). Higher storage cost ↔ lower access cost as you go hotter.",
            "Lifecycle management policy (JSON rules) moves or deletes base blobs, snapshots, and versions by age.",
            "Data protection: blob soft delete, container soft delete, versioning, snapshots, point-in-time restore, immutability (WORM) policies, resource locks.",
            "Azure Files: SMB 3.x (Windows/Linux/macOS) and NFS 4.1 (Linux, SSD or eligible HDD deployments). Standard tiers: <b>Transaction optimized, Hot, Cool</b>. Premium: SSD, provisioned.",
            "Share settings: quota/provisioned size, tier, snapshots, soft delete, backup (Recovery Services vault)."
          ],
          "deep": "\n<h4>A lifecycle policy you should be able to read</h4>\n<pre>{ \"rules\": [ {\n  \"name\": \"age-logs\", \"enabled\": true, \"type\": \"Lifecycle\",\n  \"definition\": {\n    \"filters\": { \"blobTypes\": [\"blockBlob\"], \"prefixMatch\": [\"logs/\"] },\n    \"actions\": {\n      \"baseBlob\": {\n        \"tierToCool\":    { \"daysAfterModificationGreaterThan\": 30 },\n        \"tierToArchive\": { \"daysAfterModificationGreaterThan\": 90 },\n        \"delete\":        { \"daysAfterModificationGreaterThan\": 365 }\n      },\n      \"snapshot\": { \"delete\": { \"daysAfterCreationGreaterThan\": 90 } }\n    } } } ] }</pre>\n<p>Blobs under <code>logs/</code> go cool at 30 days, archive at 90, and are deleted at 365. Snapshots are deleted after 90 days. Note that <code>prefixMatch</code> begins with the <b>container name</b> (here, a container named \"logs\"). A frequent exam detail: <code>\"logs/\"</code> matches the container logs, while <code>\"container/logs/\"</code> matches a virtual folder.</p>\n<h4>Soft delete vs versioning vs snapshots</h4>\n<table class=\"mini\"><tr><th>Feature</th><th>Protects against</th><th>Granularity</th></tr>\n<tr><td>Blob soft delete</td><td>Delete (and overwrite: keeps soft-deleted snapshots)</td><td>Blob</td></tr>\n<tr><td>Container soft delete</td><td>Container deletion</td><td>Container</td></tr>\n<tr><td>Versioning</td><td>Overwrite/modify; delete keeps versions</td><td>Blob, automatic</td></tr>\n<tr><td>Snapshot</td><td>Point-in-time copy you take manually</td><td>Blob</td></tr>\n<tr><td>Share soft delete</td><td>Share deletion</td><td>File share</td></tr>\n<tr><td>Share snapshot</td><td>File changes/deletion</td><td>Share (restore per file)</td></tr>\n<tr><td>Immutability (WORM)</td><td>Any change or delete for a period (time-based, legal hold)</td><td>Container or version</td></tr></table>\n<h4>Rehydration options</h4>\n<ul><li><b>Set Blob Tier</b> (change the tier in place). The blob shows 'rehydrate pending'.</li>\n<li><b>Copy Blob</b> to a new blob in an online tier. The original stays in archive, which avoids early-deletion fees if you still need it archived.</li>\n<li>Priority: Standard (up to 15 h) or High (typically under 1 h for objects under 10 GB).</li></ul>",
          "learn": [
            [
              "Access tiers",
              "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
            ],
            [
              "Lifecycle management",
              "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
            ],
            [
              "Data protection overview",
              "https://learn.microsoft.com/en-us/azure/storage/blobs/data-protection-overview"
            ],
            [
              "Files snapshots",
              "https://learn.microsoft.com/en-us/azure/storage/files/storage-snapshots-files"
            ]
          ]
        }
      ]
    },
    {
      "id": "compute",
      "name": "Compute",
      "full": "Deploy and manage Azure compute resources",
      "weight": "20–25%",
      "w": 22.5,
      "topics": [
        {
          "id": "arm",
          "title": "ARM templates & Bicep",
          "skills": [
            "Interpret an ARM template or Bicep file",
            "Modify an existing ARM template",
            "Modify an existing Bicep file",
            "Deploy resources with ARM/Bicep",
            "Export a deployment as ARM / convert ARM to Bicep"
          ],
          "traps": [
            "<b>Incremental</b> (the default) leaves resources that aren't in the template alone. <b>Complete</b> <b>deletes</b> resources in the resource group that aren't in the template. Complete mode only exists at resource group scope. Microsoft recommends deployment stacks for new deployments that must delete resources. Review what-if before using complete mode in existing deployments.",
            "Convert ARM JSON to Bicep: <code>az bicep decompile --file main.json</code>. Bicep to JSON: <code>az bicep build --file main.bicep</code>. Decompile is best-effort and may need fixes.",
            "Export: from a <b>resource group</b> (current state, exports all resources) or from <b>Deployments history</b> (the exact template that was used). Exported templates hard-code values and may skip some resource types. Parameterize them before reuse.",
            "<code>what-if</code> (<code>az deployment group what-if</code> / <code>-WhatIf</code>) previews changes without deploying.",
            "Deployment commands by scope: <code>az deployment group create</code> (RG), <code>az deployment sub create</code> (subscription, for example to create RGs or policies), <code>az deployment mg create</code>, <code>az deployment tenant create</code>. PowerShell: <code>New-AzResourceGroupDeployment</code>, <code>New-AzSubscriptionDeployment</code>…",
            "Creating a <b>resource group</b> in a template requires a <b>subscription-scope</b> deployment (<code>targetScope = 'subscription'</code> in Bicep).",
            "<code>uniqueString(resourceGroup().id)</code> is deterministic (same input, same output), not random. It's used to make globally unique names such as storage accounts.",
            "Secrets: use <code>@secure()</code> params and a <b>Key Vault reference</b> in the parameter file. The vault must have <b>'Azure Resource Manager for template deployment'</b> (enabledForTemplateDeployment) turned on.",
            "In Bicep, referencing another resource's property (<code>vnet.id</code>) creates an <b>implicit dependency</b>. You rarely need <code>dependsOn</code>. In ARM JSON you usually need an explicit <code>dependsOn</code> with <code>resourceId()</code>."
          ],
          "summary": [
            "ARM JSON sections: <code>$schema, contentVersion, parameters, variables, functions, resources, outputs</code>. Only $schema, contentVersion, and resources are required.",
            "Bicep keywords: <code>param, var, resource, module, output, existing, targetScope</code>. Resource syntax: <code>resource sa 'Microsoft.Storage/storageAccounts@2023-05-01' = { … }</code>.",
            "Parameter files: <code>.parameters.json</code> or <code>.bicepparam</code>. Decorators: <code>@allowed, @minLength, @maxValue, @description, @secure</code>.",
            "Deploy from: portal (Custom deployment / 'Deploy a custom template'), CLI, PowerShell, Cloud Shell, DevOps pipelines, or template specs.",
            "Idempotent: deploying the same template twice gives the same result."
          ],
          "deep": "\n<h4>Read this Bicep</h4>\n<pre>param location string = resourceGroup().location\n@allowed(['Standard_LRS','Standard_GRS'])\nparam skuName string = 'Standard_LRS'\nvar saName = 'st${uniqueString(resourceGroup().id)}'\n\nresource sa 'Microsoft.Storage/storageAccounts@2023-05-01' = {\n  name: saName\n  location: location\n  sku: { name: skuName }\n  kind: 'StorageV2'\n  properties: { minimumTlsVersion: 'TLS1_2', allowBlobPublicAccess: false }\n}\noutput blobEndpoint string = sa.properties.primaryEndpoints.blob</pre>\n<p>What an exam asks: \"Which SKUs can the deployer choose?\" (LRS or GRS only). \"Where is it deployed?\" (the RG's location unless overridden). \"How do you add ZRS?\" (add <code>'Standard_ZRS'</code> to <code>@allowed</code>). \"What is returned?\" (the blob endpoint).</p>\n<h4>The same thing in ARM JSON</h4>\n<pre>\"parameters\": { \"skuName\": { \"type\": \"string\", \"defaultValue\": \"Standard_LRS\",\n   \"allowedValues\": [\"Standard_LRS\",\"Standard_GRS\"] } },\n\"variables\": { \"saName\": \"[concat('st', uniqueString(resourceGroup().id))]\" },\n\"resources\": [ { \"type\": \"Microsoft.Storage/storageAccounts\", \"apiVersion\": \"2023-05-01\",\n   \"name\": \"[variables('saName')]\", \"location\": \"[resourceGroup().location]\",\n   \"sku\": { \"name\": \"[parameters('skuName')]\" }, \"kind\": \"StorageV2\" } ]</pre>\n<p>In JSON every expression sits in <code>[ ]</code>. Functions you should recognize: <code>parameters(), variables(), resourceId(), reference(), concat(), resourceGroup(), subscription(), copyIndex()</code>. The <code>copy</code> element (JSON) or a <code>for</code> loop (Bicep) deploys multiple instances.</p>\n<h4>Modules and existing resources</h4>\n<p><code>module vnet './vnet.bicep' = { name: 'vnetDeploy', params: {…} }</code> calls another file. <code>resource kv 'Microsoft.KeyVault/vaults@…' existing = { name: 'kv1' }</code> references something already deployed without redeploying it.</p>",
          "learn": [
            [
              "ARM template structure",
              "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/syntax"
            ],
            [
              "Bicep file structure",
              "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/file"
            ],
            [
              "Deployment modes",
              "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-modes"
            ],
            [
              "Decompile",
              "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile"
            ]
          ]
        },
        {
          "id": "vm",
          "title": "Virtual machines: sizes, disks, availability, encryption, moves",
          "skills": [
            "Create a VM",
            "Configure encryption at host",
            "Move a VM to another RG, subscription, or region",
            "Manage VM sizes",
            "Manage VM disks",
            "Deploy VMs to availability zones and sets"
          ],
          "traps": [
            "<b>SLA</b>: two or more VMs across <b>availability zones 99.99%</b>. Two or more in an <b>availability set 99.95%</b>. A <b>single VM</b> with Premium SSD/Premium SSD v2/Ultra disks <b>99.9%</b>.",
            "An availability set has up to <b>3 fault domains</b> (rack: power/network) and <b>20 update domains</b> (planned maintenance reboots). A <b>VM can only be added to an availability set when created</b>. To move it into one, you recreate the VM from its disks.",
            "A VM can belong to an availability set or a zone. To move a supported regional VM into a zone, use a regional-to-zonal migration workflow.",
            "<b>Resize</b>: if the new size isn't available on the current hardware cluster, you must <b>deallocate</b> first. Every resize <b>restarts</b> the VM. VMs in an availability set may need all VMs deallocated to move to a size in another hardware family.",
            "<b>Temporary disk</b> (D: on Windows, /dev/sdb on Linux) is <b>lost</b> on deallocate, resize to another host, redeploy, or host failure. Never store data there (use it for page file only).",
            "You can <b>increase</b> a managed disk's size but never <b>shrink</b> it. Ultra Disk and Premium SSD v2 <b>can't be OS disks</b>.",
            "<b>Encryption at host</b>: register the <code>EncryptionAtHost</code> feature on the subscription, then enable it on the VM <b>while it's deallocated</b>. It encrypts the <b>temp disk and disk caches</b> end-to-end. It can't be combined with <b>Azure Disk Encryption</b> on the same VM (current or past).",
            "ADE = encryption <b>inside</b> the guest (BitLocker/DM-Crypt), and keys go in Key Vault. SSE = at the <b>storage</b> layer, always on (platform key, or CMK through a <b>Disk Encryption Set</b>). ADE is scheduled to retire on September 15, 2028. Plan new VM deployments around encryption at host where supported.",
            "<b>Moving a VM</b> to another RG or subscription: the VM and its dependent resources (disks, NIC, public IP, and for a subscription move, the VNet) must move together. The <b>region doesn't change</b>. To move to another <b>region</b>, use <b>Azure Resource Mover</b> or <b>Azure Site Recovery</b>.",
            "<b>Stopped</b> (from inside the OS) still bills compute. <b>Stopped (deallocated)</b> from the portal/CLI releases the host: no compute charge, but dynamic public IPs and the temp disk are lost."
          ],
          "summary": [
            "Size families: <b>B</b> burstable, <b>D</b> general purpose, <b>E</b> memory optimized, <b>F</b> compute optimized, <b>L</b> storage optimized, <b>M</b> large memory, <b>N</b> GPU. The <i>s</i> suffix means premium storage support.",
            "Disks: OS disk, data disks, temp disk. Managed disk types: <b>Ultra, Premium SSD v2, Premium SSD, Standard SSD, Standard HDD</b>.",
            "Host caching: None / ReadOnly / ReadWrite. ReadOnly suits read-heavy data disks, and None suits write-heavy log disks.",
            "Availability: availability sets (in-datacenter), availability zones (separate buildings), VM scale sets, proximity placement groups (lowest latency).",
            "Encryption layers: SSE (always), CMK with Disk Encryption Set, encryption at host, ADE, confidential disk encryption.",
            "Access: RDP/SSH through <b>Bastion</b> (no public IP), JIT access (Defender for Cloud), Entra login extension.",
            "Customization: Custom Script Extension, cloud-init (Linux), VM Applications, Run Command."
          ],
          "deep": "\n<h4>Managed disk types at a glance</h4>\n<table class=\"mini\"><tr><th>Type</th><th>Use</th><th>OS disk?</th><th>Notes</th></tr>\n<tr><td>Ultra</td><td>SAP HANA, top-tier DBs</td><td>No</td><td>IOPS/throughput adjustable live; zonal</td></tr>\n<tr><td>Premium SSD v2</td><td>Production DBs, sub-ms latency</td><td>No</td><td>Set IOPS/MBps independently of size</td></tr>\n<tr><td>Premium SSD</td><td>Production workloads</td><td>Yes</td><td>Performance tied to size tier (P10, P30…), bursting</td></tr>\n<tr><td>Standard SSD</td><td>Web servers, dev/test</td><td>Yes</td><td>Consistent low IOPS</td></tr>\n<tr><td>Standard HDD</td><td>Backup, non-critical</td><td>Yes</td><td>Cheapest, highest latency</td></tr></table>\n<h4>Changing disk type or size</h4>\n<p>Changing the performance tier (for example Standard SSD → Premium SSD) generally requires the VM to be <b>deallocated</b> (or the disk to be detached). Growing a data disk can often be done live (\"expand without downtime\"), after which you extend the partition in the OS. Also resize the OS partition after growing the OS disk.</p>\n<h4>Moving VMs: what goes where</h4>\n<ul><li><b>Another RG, same subscription</b>: Resource group → Move. Select the VM, disks, NIC, and public IP. Downtime: none (it's a metadata move), but the resource ID changes.</li>\n<li><b>Another subscription</b>: same tenant required. Resource providers must be registered in the target. Dependent resources move together. Marketplace-plan VMs have restrictions.</li>\n<li><b>Another region</b>: Azure Resource Mover (orchestrates prepare → initiate move → commit, using ASR under the hood for VMs), or ASR replicate + failover, or snapshot → copy → recreate.</li></ul>\n<h4>Encryption at host enablement (CLI)</h4>\n<pre>az feature register --namespace Microsoft.Compute --name EncryptionAtHost\naz vm deallocate -g rg -n vm1\naz vm update -g rg -n vm1 --set securityProfile.encryptionAtHost=true\naz vm start -g rg -n vm1</pre>",
          "learn": [
            [
              "Availability options",
              "https://learn.microsoft.com/en-us/azure/virtual-machines/availability"
            ],
            [
              "Disk types",
              "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types"
            ],
            [
              "Encryption at host",
              "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-enable-host-based-encryption-portal"
            ],
            [
              "Resource Mover",
              "https://learn.microsoft.com/en-us/azure/resource-mover/overview"
            ]
          ]
        },
        {
          "id": "vmss",
          "title": "Virtual Machine Scale Sets",
          "skills": [
            "Deploy and configure Azure Virtual Machine Scale Sets"
          ],
          "traps": [
            "<b>Flexible</b> orchestration is the default and recommended mode. It can mix VM sizes and spot/regular VMs, and VMs are full VM resources. <b>Uniform</b> uses identical instances from one model and is managed as a unit.",
            "Autoscale rules: always create a <b>scale-out AND a scale-in</b> rule, otherwise it only grows. The default <b>cooldown is 5 minutes</b>. Min/max/default instance counts bound everything.",
            "Autoscale is evaluated per rule. <b>Scale out if ANY</b> scale-out rule matches, but <b>scale in only if ALL</b> scale-in rules match.",
            "<b>Scale-in policy</b>: Default (balance across zones/fault domains, then delete the highest instance ID), <b>NewestVM</b>, or <b>OldestVM</b>. <b>Instance protection</b> stops specific instances from being removed on scale-in (or from scale-set actions).",
            "Rolling mode upgrades batches and evaluates their health between batches. Automatic mode provides no ordering guarantee and can take all instances down together. Manual mode requires an explicit instance upgrade.",
            "Scale sets with zones: choose zones at creation. For availability, spread across zones and use a <b>Standard</b> load balancer (Basic LB is retired)."
          ],
          "summary": [
            "A VMSS manages a group of load-balanced VMs from one config. It's free, and you pay for the VMs.",
            "Scaling: manual, <b>metric-based autoscale</b> (CPU, memory via guest metrics, queue length, custom), <b>schedule-based</b>, and <b>predictive</b> autoscale (CPU-based forecasting).",
            "Integrates with Azure Load Balancer / Application Gateway backend pools.",
            "Spot VMs in scale sets: eviction policy Deallocate or Delete, with a max price."
          ],
          "deep": "\n<h4>Autoscale profile anatomy</h4>\n<ul><li><b>Profile</b>: default / recurring / fixed date. Each has min, max, and default instance counts.</li>\n<li><b>Rule</b>: metric (for example Percentage CPU), time aggregation (Average), time window (for example 10 min), operator and threshold (&gt; 70), action (increase count by 1 or %), cooldown.</li>\n<li><b>Flapping protection</b>: before scaling in, autoscale predicts whether the result would immediately trigger a scale-out. If it would, it skips the scale-in.</li></ul>\n<p>Autoscale settings are an Azure Monitor feature (<code>Microsoft.Insights/autoscalesettings</code>). The same engine scales App Service plans (Standard+).</p>",
          "learn": [
            [
              "VMSS orchestration modes",
              "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-orchestration-modes"
            ],
            [
              "Autoscale best practices",
              "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-best-practices"
            ],
            [
              "Scale-in policy",
              "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-scale-in-policy"
            ]
          ]
        },
        {
          "id": "containers",
          "title": "Containers: ACR, ACI, Container Apps",
          "skills": [
            "Create and manage an Azure Container Registry",
            "Provision a container with ACI",
            "Provision a container with Container Apps",
            "Manage sizing and scaling for ACI and Container Apps"
          ],
          "traps": [
            "<b>ACR SKUs</b>: Basic, Standard, <b>Premium</b>. Only Premium has <b>geo-replication</b>, <b>private endpoints</b>, and the most storage/throughput. Pick Premium whenever the question mentions multiple regions or a private link.",
            "For managed identity image pulls, use AcrPull in registry RBAC mode or Container Registry Repository Reader in repository ABAC mode.",
            "Build in the cloud without Docker locally: <code>az acr build --registry myacr --image app:v1 .</code> (ACR Tasks).",
            "<b>ACI has no autoscale.</b> CPU/memory is set per container at creation. To change the size you <b>recreate</b> the container group. For scale to zero or scale on HTTP/queue, pick <b>Container Apps</b>.",
            "ACI <b>restart policy</b>: <b>Always</b> (default), <b>OnFailure</b>, <b>Never</b>. For run-once batch jobs use OnFailure or Never.",
            "ACI multi-container groups are <b>Linux only</b>. Containers in a group share IP/ports, lifecycle, and volumes (a sidecar pattern). Persistent storage = <b>Azure Files</b> volume mount.",
            "Container Apps default scaling: <b>min 0, max 10</b> replicas, with an HTTP rule of 10 concurrent requests. Set <b>minReplicas ≥ 1</b> to avoid cold starts. Scale rules use <b>KEDA</b> (HTTP, TCP, Azure Queue, Service Bus, CPU/memory, etc.).",
            "Changing scale rules or the container image creates a <b>new revision</b>. Use <b>multiple revision mode</b> to split traffic between revisions (blue/green, canary).",
            "Container Apps live in a <b>Container Apps environment</b> (shared VNet boundary + Log Analytics). Apps in the same environment can talk to each other by name."
          ],
          "summary": [
            "<b>ACR</b>: private Docker/OCI registry. Repositories, tags, tasks (build/patch), geo-replication (Premium), webhooks, content trust.",
            "<b>ACI</b>: fastest way to run a container. No orchestration. Per-second billing. Public IP + DNS label or VNet deployment. Good for batch jobs, simple APIs, and CI agents.",
            "<b>Container Apps</b>: serverless containers on Kubernetes under the hood. Ingress (external/internal), revisions, autoscaling incl. scale to zero, Dapr, jobs.",
            "<b>AKS</b>: full Kubernetes control. Not in AZ-104's container objectives, but it appears as a wrong or 'too much' option."
          ],
          "deep": "\n<h4>Choosing a container host</h4>\n<table class=\"mini\"><tr><th>Need</th><th>Pick</th></tr>\n<tr><td>Run one container quickly, a batch task, no scaling</td><td>ACI</td></tr>\n<tr><td>HTTP microservices with autoscale and scale to zero</td><td>Container Apps</td></tr>\n<tr><td>Event-driven workers scaling on queue length</td><td>Container Apps (KEDA rule)</td></tr>\n<tr><td>Full Kubernetes API, custom operators</td><td>AKS</td></tr>\n<tr><td>Web app from a container with slots and custom domains</td><td>App Service (Web App for Containers)</td></tr></table>\n<h4>ACI deployment (CLI)</h4>\n<pre>az container create -g rg -n web1 --image myacr.azurecr.io/web:v1 \\\n  --cpu 1 --memory 1.5 --ports 80 --dns-name-label web1-demo \\\n  --restart-policy OnFailure --assign-identity --acr-identity [system]</pre>\n<h4>Container Apps scaling math</h4>\n<p>With an HTTP rule of 10 concurrent requests and 55 concurrent requests arriving, desired replicas = ceil(55/10) = <b>6</b>, capped by maxReplicas. After 300 s with no traffic, it scales to minReplicas (0 by default).</p>",
          "learn": [
            [
              "ACR SKUs",
              "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus"
            ],
            [
              "ACI overview",
              "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-overview"
            ],
            [
              "Container Apps scaling",
              "https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
            ]
          ]
        },
        {
          "id": "appservice",
          "title": "App Service: plans, scaling, TLS, domains, backup, networking, slots",
          "skills": [
            "Provision an App Service plan",
            "Configure scaling",
            "Create an App Service",
            "Configure certificates and TLS",
            "Map a custom DNS name",
            "Configure backup",
            "Configure networking",
            "Configure deployment slots"
          ],
          "traps": [
            "<b>Deployment slots</b>: Standard <b>5</b>, Premium <b>20</b>, Isolated <b>20</b>. Free, Shared, and Basic have <b>none</b>. 'Need staging slots at the lowest cost' → <b>Standard (S1)</b>.",
            "<b>Autoscale</b> needs <b>Standard or higher</b>. Basic scales out manually to at most 3 instances. Free/Shared can't scale out.",
            "<b>Custom domains</b>: not on Free. <b>TLS bindings</b> for custom domains need <b>Basic+</b>. The free <b>App Service managed certificate</b> needs Basic+, <b>doesn't support wildcards</b>, and isn't exportable.",
            "Use CNAME for a subdomain and A for the apex. Publish the verification ID in TXT asuid.www for www, or asuid for the apex. The TXT record also helps prevent subdomain takeover.",
            "Automatic App Service backups cover app files and configuration. Custom backups target your storage account and can be downloaded. For a new backup configuration, use the database service’s own backup and restore capabilities for linked databases.",
            "<b>Swap does NOT move</b>: custom domains, TLS certs/bindings, scale settings, IP restrictions, Always On, managed identities, VNet integration, publishing endpoints. <b>Swap DOES move</b>: app settings and connection strings, unless marked <b>'Deployment slot setting'</b> (sticky).",
            "<b>VNet integration</b> = <b>outbound</b> from the app into a VNet. It needs an empty subnet delegated to <code>Microsoft.Web/serverFarms</code>. <b>Private endpoint</b> = <b>inbound</b> private IP for the app. <b>Access restrictions</b> = inbound allow/deny rules by IP, service tag, or VNet subnet.",
            "<b>Scale up</b> = bigger tier/size (more CPU/RAM/features). <b>Scale out</b> = more instances. All apps in a plan share and scale with the plan's instances.",
            "<b>Auto swap</b> is not supported on Linux or Web App for Containers. <b>Swap with preview</b> (multi-phase) lets you validate before completing."
          ],
          "summary": [
            "An App Service plan = the compute (region, OS, tier, instance count). Web apps run in a plan, and several apps can share one plan.",
            "Tiers: <b>Free F1, Shared D1</b> (shared compute) → <b>Basic B1–B3</b> → <b>Standard S1–S3</b> → <b>Premium v3/v4</b> → <b>Isolated v2</b> (App Service Environment, single-tenant, in your VNet).",
            "Scale out limits: Basic 3, Standard 10, Premium 20–30, Isolated 100 instances.",
            "Always On (Basic+) keeps the app loaded. Health check pings a path and removes unhealthy instances.",
            "Deployment: ZIP deploy, GitHub Actions, Azure DevOps, container image, deployment center. Slots for staging + swap."
          ],
          "deep": "\n<h4>Tier feature ladder</h4>\n<table class=\"mini\"><tr><th>Feature</th><th>F/D</th><th>Basic</th><th>Standard</th><th>Premium</th><th>Isolated</th></tr>\n<tr><td>Custom domain</td><td>D1 only</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>\n<tr><td>TLS binding (SNI)</td><td>—</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>\n<tr><td>Max instances</td><td>shared</td><td>3</td><td>10</td><td>20–30</td><td>100</td></tr>\n<tr><td>Autoscale</td><td>—</td><td>—</td><td>✓</td><td>✓</td><td>✓</td></tr>\n<tr><td>Slots</td><td>—</td><td>—</td><td>5</td><td>20</td><td>20</td></tr>\n<tr><td>Backups</td><td>—</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr>\n<tr><td>VNet integration</td><td>—</td><td>✓</td><td>✓</td><td>✓</td><td>native</td></tr>\n<tr><td>Always On</td><td>—</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr></table>\n<h4>How a swap works</h4>\n<ol><li>The target slot's (production) settings are applied to the source (staging) instances, which restart.</li>\n<li>App Service warms up the source slot (hits the root or <code>applicationInitialization</code> paths).</li>\n<li>It swaps the routing rules. Production now points at the warmed instances: zero downtime.</li>\n<li>The old production code is now in staging. Swap again to roll back.</li></ol>\n<p>Use <b>Traffic % routing</b> on a slot (for example 10% to staging) for testing in production. Users are pinned with the <code>x-ms-routing-name</code> cookie.</p>\n<h4>Networking summary</h4>\n<table class=\"mini\"><tr><th>Need</th><th>Feature</th></tr>\n<tr><td>App must call a VM/DB in a VNet</td><td>VNet integration (outbound)</td></tr>\n<tr><td>Only reachable privately from a VNet/on-prem</td><td>Private endpoint (inbound) + disable public access</td></tr>\n<tr><td>Allow only a partner's IP / Front Door</td><td>Access restrictions (IP or service tag AzureFrontDoor.Backend)</td></tr>\n<tr><td>Reach an on-prem TCP endpoint without VPN</td><td>Hybrid Connections</td></tr></table>",
          "learn": [
            [
              "Plans overview",
              "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
            ],
            [
              "Slots",
              "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
            ],
            [
              "Custom domain",
              "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain"
            ],
            [
              "Backup",
              "https://learn.microsoft.com/en-us/azure/app-service/manage-backup"
            ],
            [
              "Networking",
              "https://learn.microsoft.com/en-us/azure/app-service/networking-features"
            ]
          ]
        }
      ]
    },
    {
      "id": "network",
      "name": "Networking",
      "full": "Implement and manage virtual networking",
      "weight": "15–20%",
      "w": 17.5,
      "topics": [
        {
          "id": "vnet",
          "title": "VNets, subnets, peering, public IPs, UDRs & troubleshooting",
          "skills": [
            "Create and configure VNets and subnets",
            "Create and configure VNet peering",
            "Configure public IP addresses",
            "Configure user-defined routes",
            "Troubleshoot network connectivity"
          ],
          "traps": [
            "Azure reserves <b>5 IPs per subnet</b>: network address, .1 (gateway), .2 and .3 (DNS), and broadcast. A /29 has 8 addresses, so 3 are usable. A /24 has 251 usable. Count this precisely.",
            "<b>Peering is NOT transitive.</b> Spoke A ↔ Hub ↔ Spoke B does not let A reach B. Fix: peer A↔B directly, or route through an NVA/Azure Firewall in the hub with UDRs (and 'Allow forwarded traffic'), or use Virtual WAN / AVNM.",
            "Peered VNets <b>can't have overlapping address spaces</b>. After you add an address range to a peered VNet, you must <b>sync</b> the peering.",
            "Gateway transit: hub peering = <b>'Allow gateway transit'</b>, spoke peering = <b>'Use remote gateways'</b>. The spoke must NOT have its own gateway.",
            "<b>Basic public IP SKU was retired on 30 Sept 2025.</b> Standard public IPs are <b>static</b> only, zone-redundant by default, and <b>secure by default</b> (inbound blocked unless an NSG allows it).",
            "UDR route selection: <b>longest prefix match</b> first. If prefixes are equal: <b>UDR > BGP > system route</b>.",
            "Forcing traffic through an NVA: route table with <code>0.0.0.0/0 → Virtual appliance → NVA private IP</code>, associated to the <b>workload subnet</b>. Also enable <b>IP forwarding</b> on the NVA's NIC (and in its OS).",
            "Next hop <b>'None'</b> drops traffic (a black hole). A route table must be in the <b>same region and subscription</b> as the VNet. One route table per subnet, but one table can serve many subnets.",
            "Check the subnet’s <code>defaultOutboundAccess</code> setting. A private subnet needs an explicit outbound path, such as NAT Gateway. The portal and newer API versions default to private subnets on new VNets.",
            "Troubleshooting tool mapping: <b>IP flow verify</b> = 'is this 5-tuple allowed/denied by an NSG, and which rule?' <b>Next hop</b> = 'where does the packet go (which route)?' <b>Connection troubleshoot</b> = end-to-end test VM → VM/FQDN/IP:port. <b>Effective routes / Effective security rules</b> = on the NIC."
          ],
          "summary": [
            "A VNet is regional and has one or more address spaces (RFC 1918 recommended). Subnets carve it up. Resources in a VNet communicate by default.",
            "Special subnets: <b>GatewaySubnet</b>, <b>AzureBastionSubnet</b> (/26+), <b>AzureFirewallSubnet</b> (/26), and delegated subnets (App Service, ACI…).",
            "Peering: regional or <b>global</b> (cross-region). Low-latency Microsoft backbone. Created on both sides. Options: allow VNet access, allow forwarded traffic, gateway transit, use remote gateways.",
            "Public IP: Standard SKU, static, IPv4/IPv6, zonal/zone-redundant, tier Regional/Global. <b>Public IP prefix</b> = a contiguous block.",
            "System routes exist by default (VNet local, Internet, peering). UDRs in a <b>route table</b> override them. Next hop types: <b>Virtual appliance, Virtual network gateway, Virtual network, Internet, None</b>.",
            "Network Watcher (enabled per region automatically): IP flow verify, NSG diagnostics, next hop, effective security rules, connection troubleshoot, packet capture, VNet flow logs, topology."
          ],
          "deep": "\n<h4>Subnet math quick reference</h4>\n<table class=\"mini\"><tr><th>Prefix</th><th>Total</th><th>Usable in Azure</th></tr>\n<tr><td>/29</td><td>8</td><td>3</td></tr><tr><td>/28</td><td>16</td><td>11</td></tr>\n<tr><td>/27</td><td>32</td><td>27</td></tr><tr><td>/26</td><td>64</td><td>59</td></tr>\n<tr><td>/25</td><td>128</td><td>123</td></tr><tr><td>/24</td><td>256</td><td>251</td></tr></table>\n<h4>Hub-spoke transitivity pattern</h4>\n<ol><li>Hub VNet contains Azure Firewall or an NVA (private IP 10.0.1.4).</li>\n<li>Peer each spoke with the hub, and enable <b>Allow forwarded traffic</b> on the peerings.</li>\n<li>On Spoke A's subnet route table: <code>10.2.0.0/16 (Spoke B) → Virtual appliance 10.0.1.4</code>. Mirror it on Spoke B.</li>\n<li>The firewall allows and forwards. Now A ↔ B works via the hub.</li></ol>\n<h4>Diagnosing \"VM1 can't reach VM2 on 443\"</h4>\n<ol><li><b>IP flow verify</b> from VM1 (outbound, TCP, dest IP:443). If denied, it names the NSG rule.</li>\n<li>If allowed, run <b>Next hop</b>. It shows whether a UDR sends it to an NVA or to 'None'.</li>\n<li><b>Connection troubleshoot</b> tests the full path, including the guest firewall and whether the port is listening.</li>\n<li>Check the destination NIC's <b>effective security rules</b> (inbound on VM2).</li></ol>\n<h4>Default outbound access change</h4>\n<p>Older subnets let VMs reach the internet through an implicit, Microsoft-owned IP. New VNets created with the API version released after 31 March 2026 default to <code>defaultOutboundAccess = false</code> on subnets. Existing VNets are unchanged. Exam logic: if a VM \"can't download updates\", check for a NAT gateway or other explicit outbound path.</p>",
          "learn": [
            [
              "VNet peering",
              "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
            ],
            [
              "UDR / routing",
              "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
            ],
            [
              "Public IPs",
              "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-addresses"
            ],
            [
              "Default outbound access",
              "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access"
            ],
            [
              "Network Watcher",
              "https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-overview"
            ]
          ]
        },
        {
          "id": "nsg",
          "title": "NSGs, ASGs, Bastion, service & private endpoints",
          "skills": [
            "Create and configure NSGs and ASGs",
            "Evaluate effective security rules",
            "Implement Azure Bastion",
            "Configure service endpoints for PaaS",
            "Configure private endpoints for PaaS"
          ],
          "traps": [
            "NSG rule priority <b>100–4096</b>, <b>lower number wins</b>, and processing stops at the first match. Default rules (65000+) can't be deleted, only overridden by lower-numbered rules.",
            "When an NSG is on <b>both subnet and NIC</b>: <b>inbound</b> = subnet NSG first, then NIC NSG. <b>Outbound</b> = NIC first, then subnet. Traffic must be allowed by <b>both</b>.",
            "NSGs are <b>stateful</b>: allow inbound 443, and the reply is automatically allowed out.",
            "Default inbound: <b>AllowVNetInBound</b> (65000), <b>AllowAzureLoadBalancerInBound</b> (65001), <b>DenyAllInBound</b> (65500). Default outbound: <b>AllowVnetOutBound</b>, <b>AllowInternetOutBound</b>, <b>DenyAllOutBound</b>. So by default, internet → VM inbound is denied and VM → internet is allowed.",
            "An NSG and the resource it's associated with must be in the <b>same region</b>. ASG: every NIC in an ASG must be in the <b>same VNet</b>. A rule referencing ASGs needs source and destination ASGs in the same VNet.",
            "<b>Bastion</b>: subnet named exactly <b>AzureBastionSubnet</b>, <b>/26 or larger</b>. The VMs need no public IP. Reaching VMs in <b>peered</b> VNets needs <b>Basic+</b> (not Developer).",
            "Bastion features by SKU: <b>native client (az network bastion ssh/rdp), shareable link, IP-based connect, custom port, host scaling = Standard+</b>. <b>Session recording and private-only deployment = Premium</b>.",
            "Service endpoint: enable on the <b>subnet</b> (for example Microsoft.Storage), then add a VNet rule in the <b>PaaS firewall</b>. The source IP seen by the service becomes the VM's <b>private</b> IP. It doesn't work from on-prem.",
            "Private endpoint needs DNS: the <code>privatelink.*</code> private DNS zone, linked to every VNet that resolves it. On-prem clients need conditional forwarding (for example through Azure DNS Private Resolver)."
          ],
          "summary": [
            "NSG rule fields: priority, name, source/destination (IP, CIDR, <b>service tag</b>, <b>ASG</b>), port ranges, protocol (TCP/UDP/ICMP/Any), action.",
            "Service tags: <b>Internet, VirtualNetwork, AzureLoadBalancer, Storage[.Region], Sql, AzureCloud, AppService…</b>. Microsoft maintains the IP ranges.",
            "ASGs let you write rules like 'WebServers → DbServers : 1433' without IP addresses.",
            "<b>Azure Bastion</b>: managed RDP/SSH over TLS 443 from the portal. SKUs: Developer (free, shared), Basic, Standard, Premium.",
            "<b>Service endpoint</b>: optimized route + identity of the subnet for PaaS firewalls. Free. <b>Service endpoint policies</b> restrict to specific storage accounts.",
            "<b>Private endpoint</b>: a NIC with a private IP mapped to one PaaS resource. Works across peering and from on-prem. Disable public network access on the resource for full isolation."
          ],
          "deep": "\n<h4>Worked NSG evaluation</h4>\n<p>Subnet NSG: 100 Allow TCP 3389 from 203.0.113.0/24; 200 Deny any from Internet. NIC NSG: 150 Deny TCP 3389 from any.</p>\n<p>RDP from 203.0.113.5 → subnet NSG rule 100 <b>allows</b> → NIC NSG rule 150 <b>denies</b> → <b>blocked</b>. Use <b>Effective security rules</b> on the NIC, or IP flow verify, to confirm.</p>\n<h4>Bastion deployment checklist</h4>\n<ol><li>Add <code>AzureBastionSubnet</code> /26 in the VNet (the hub, for peered spokes).</li>\n<li>Create a Standard static public IP (not needed for Developer or Premium private-only).</li>\n<li>Create the Bastion host and choose the SKU. Upgrading the SKU later is possible, downgrading is not.</li>\n<li>If the subnet has an NSG, it needs specific rules: inbound 443 from Internet and GatewayManager, and outbound 3389/22 to VirtualNetwork.</li></ol>\n<h4>Private endpoint DNS flow</h4>\n<p><code>mystg.blob.core.windows.net</code> → CNAME <code>mystg.privatelink.blob.core.windows.net</code> → (private zone) A 10.1.2.5. Without the private zone linked, the CNAME resolves via public DNS to the public IP, and a firewall set to 'Disabled' public access rejects it. That's the classic 'private endpoint created but connection fails' question.</p>",
          "learn": [
            [
              "NSG overview",
              "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
            ],
            [
              "NSG processing",
              "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works"
            ],
            [
              "Bastion SKUs",
              "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison"
            ],
            [
              "Private endpoint DNS",
              "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns"
            ]
          ]
        },
        {
          "id": "dnslb",
          "title": "Azure DNS & load balancing",
          "skills": [
            "Configure Azure DNS",
            "Configure an internal or public load balancer",
            "Troubleshoot load balancing"
          ],
          "traps": [
            "Hosting a domain in Azure DNS does nothing until you <b>delegate</b>: update the <b>NS records at the registrar</b> (or parent zone) to the 4 Azure name servers shown on the zone.",
            "A <b>CNAME can't exist at the zone apex</b> (contoso.com). Use an <b>alias record</b> (A/AAAA alias to a public IP, Traffic Manager, or Front Door) to point the apex at an Azure resource. Alias records also follow the resource's IP changes.",
            "Private DNS <b>auto-registration</b>: a VNet can have only <b>one</b> registration-enabled private zone link. A zone supports up to 100 registration links and 1,000 links in total. Auto-registration only covers VM records in that VNet.",
            "Azure-provided DNS lives at <b>168.63.129.16</b>. If you set <b>custom DNS servers</b> on a VNet, the VMs pick them up after a DHCP renew or restart.",
            "<b>Basic Load Balancer was retired on 30 Sept 2025.</b> Use <b>Standard</b>. Standard LB is <b>closed by default</b>, so the backend needs an <b>NSG allowing</b> the traffic. Standard LB needs <b>Standard</b> public IPs.",
            "Health probe traffic comes from <b>168.63.129.16</b> (service tag <b>AzureLoadBalancer</b>). If a custom NSG rule or the guest firewall blocks it, every backend shows unhealthy and traffic stops.",
            "Session persistence: <b>None</b> (5-tuple hash, default), <b>Client IP</b> (2-tuple), <b>Client IP and protocol</b> (3-tuple). 'Same user must reach the same VM' = Client IP.",
            "<b>HA ports</b> (all ports, all protocols) only exist on an <b>internal Standard</b> LB. It's the NVA high-availability answer.",
            "LB vs App Gateway: need <b>URL path routing, TLS termination, WAF, cookie affinity, host headers</b> → <b>Application Gateway</b> (L7). Need <b>any TCP/UDP port, ultra-low latency</b> → <b>Load Balancer</b> (L4).",
            "Inbound NAT rule = map frontend port (for example 50001) → a specific VM:3389. Outbound rule = SNAT for backend VMs to reach the internet."
          ],
          "summary": [
            "Azure DNS <b>public zones</b>: host records (A, AAAA, CNAME, MX, TXT, SRV, CAA, NS, PTR, SOA). Records are grouped into record sets with a TTL.",
            "Azure DNS <b>private zones</b>: name resolution inside VNets via <b>virtual network links</b>, with optional auto-registration of VMs.",
            "Load Balancer: <b>public</b> (internet-facing frontend) or <b>internal</b> (private frontend IP in a subnet).",
            "LB parts: <b>frontend IP → rule (port/protocol) → backend pool</b>, a <b>health probe</b> (TCP/HTTP/HTTPS), inbound NAT rules, outbound rules.",
            "Other load balancers: <b>Application Gateway</b> (regional L7 + WAF), <b>Front Door</b> (global L7 + CDN + WAF), <b>Traffic Manager</b> (global DNS-based).",
            "Troubleshooting metrics: <b>Health probe status</b> and <b>Data path availability</b> (Standard LB), in Azure Monitor / LB Insights."
          ],
          "deep": "\n<h4>Delegation walk-through</h4>\n<ol><li>Create DNS zone <code>contoso.com</code> in Azure. Note the NS records (ns1-0x.azure-dns.com …).</li>\n<li>At the registrar, replace the NS records with the Azure ones.</li>\n<li>Verify with <code>nslookup -type=SOA contoso.com</code>.</li>\n<li>For a <b>child zone</b> (for example <code>eu.contoso.com</code> as its own zone), add an NS record set named <code>eu</code> in the parent zone that points to the child zone's name servers.</li></ol>\n<h4>Choose the right balancer</h4>\n<table class=\"mini\"><tr><th></th><th>Load Balancer</th><th>Application Gateway</th><th>Front Door</th><th>Traffic Manager</th></tr>\n<tr><td>Layer</td><td>4 (TCP/UDP)</td><td>7 (HTTP/S)</td><td>7 (HTTP/S)</td><td>DNS</td></tr>\n<tr><td>Scope</td><td>Regional (plus cross-region tier)</td><td>Regional</td><td>Global</td><td>Global</td></tr>\n<tr><td>WAF</td><td>No</td><td>Yes (WAF_v2)</td><td>Yes</td><td>No</td></tr>\n<tr><td>Path routing / TLS offload</td><td>No</td><td>Yes</td><td>Yes</td><td>No</td></tr>\n<tr><td>Typical use</td><td>VM tiers, NVAs, non-HTTP</td><td>Web apps in one region</td><td>Global web apps, CDN</td><td>Any protocol failover across regions</td></tr></table>\n<h4>\"Backend unhealthy\": checklist</h4>\n<ol><li>Is the app listening on the probe port/path? (An HTTP probe needs a 200 response.)</li>\n<li>NSG on the subnet/NIC: allow the app port and don't block the AzureLoadBalancer tag.</li>\n<li>Guest OS firewall.</li>\n<li>Is the VM in the backend pool and running? Are the SKUs consistent (Standard IPs)?</li>\n<li>Outbound: Standard LB backends have no internet unless there's an outbound rule, NAT GW, or public IP.</li></ol>",
          "learn": [
            [
              "Azure DNS delegation",
              "https://learn.microsoft.com/en-us/azure/dns/dns-delegate-domain-azure-dns"
            ],
            [
              "Alias records",
              "https://learn.microsoft.com/en-us/azure/dns/dns-alias"
            ],
            [
              "Private DNS auto-registration",
              "https://learn.microsoft.com/en-us/azure/dns/private-dns-autoregistration"
            ],
            [
              "Load Balancer components",
              "https://learn.microsoft.com/en-us/azure/load-balancer/components"
            ],
            [
              "LB troubleshooting",
              "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-troubleshoot"
            ]
          ]
        }
      ]
    },
    {
      "id": "monitor",
      "name": "Monitor & backup",
      "full": "Monitor and maintain Azure resources",
      "weight": "10–15%",
      "w": 12.5,
      "topics": [
        {
          "id": "monitor",
          "title": "Azure Monitor: metrics, logs, KQL, alerts, Insights, Network Watcher",
          "skills": [
            "Interpret metrics",
            "Configure log settings",
            "Query and analyze logs",
            "Set up alert rules, action groups, and alert processing rules",
            "Configure and interpret Insights for VMs, storage, networks",
            "Use Network Watcher and Connection monitor"
          ],
          "traps": [
            "<b>Resource logs are NOT collected by default.</b> You need a <b>diagnostic setting</b> per resource that sends them to a Log Analytics workspace, a storage account, Event Hubs, or a partner solution. Platform metrics are automatic.",
            "<b>Activity log</b> = subscription-level control-plane events (who deleted the VM?), kept <b>90 days</b>. To keep them longer or query them with KQL, add a diagnostic setting to Log Analytics (the <code>AzureActivity</code> table).",
            "<b>Guest OS</b> data (memory %, disk free, event logs, syslog) needs the <b>Azure Monitor Agent</b> + a <b>data collection rule (DCR)</b>. The legacy Log Analytics agent (MMA/OMS) is retired.",
            "Who fixes it? <b>Action group</b> = WHAT happens when an alert fires (email/SMS/push/voice + runbook, Function, Logic App, webhook, ITSM, Event Hub). <b>Alert processing rule</b> = suppress or add action groups at scale (for example 'no notifications during Saturday maintenance').",
            "Alert types: <b>metric</b> (near real-time, numeric), <b>log search</b> (KQL query on a schedule), <b>activity log</b> (an operation happened, service health, resource health). 'Alert when someone deletes a VM' = <b>activity log alert</b>.",
            "Platform metrics are kept <b>93 days</b>. Metrics explorer can chart at most 30 days in one view.",
            "VM insights performance monitoring uses Azure Monitor Agent. The legacy Map and Dependency Agent are deprecated and scheduled for retirement in June 2028.",
            "<b>Connection monitor</b> = continuous monitoring over time (latency, packet loss, reachability) between endpoints, including on-prem. <b>Connection troubleshoot</b> = a one-off check. Pick by the words 'continuously' or 'over time'.",
            "NSG flow logs: creating new ones is blocked, and they retire 30 Sept 2027. Use <b>VNet flow logs</b> (with Traffic Analytics) instead."
          ],
          "summary": [
            "Two data stores: <b>Metrics</b> (time-series numbers, fast, 93 days) and <b>Logs</b> (Log Analytics workspace, KQL, configurable retention).",
            "Sources: platform metrics, activity log, resource logs (diagnostic settings), guest OS (AMA + DCR), application (App Insights), Entra ID logs.",
            "Workspace design: usually one central workspace. Access through workspace or resource-context RBAC. Retention per table.",
            "Alerts → action groups → notifications/actions. Alert processing rules modify behavior at scale. States: New, Acknowledged, Closed.",
            "<b>Insights</b>: VM insights (performance + map), Storage insights (capacity, transactions, availability), Network insights (topology, health, connectivity).",
            "<b>Network Watcher</b>: IP flow verify, NSG diagnostics, next hop, effective security rules, VPN troubleshoot, packet capture, connection troubleshoot, <b>Connection monitor</b>, flow logs, traffic analytics."
          ],
          "deep": "\n<h4>KQL you should be able to read</h4>\n<pre>// Average CPU per VM in 5-minute buckets, last 24 h\nPerf\n| where TimeGenerated > ago(24h)\n| where ObjectName == \"Processor\" and CounterName == \"% Processor Time\"\n| summarize AvgCPU = avg(CounterValue) by Computer, bin(TimeGenerated, 5m)\n| render timechart\n\n// VMs that stopped sending heartbeats in the last 15 minutes\nHeartbeat\n| summarize LastSeen = max(TimeGenerated) by Computer\n| where LastSeen < ago(15m)\n\n// Who deleted resources in the last week\nAzureActivity\n| where OperationNameValue endswith \"DELETE\" and ActivityStatusValue == \"Success\"\n| project TimeGenerated, Caller, ResourceGroup, _ResourceId</pre>\n<p>Operators to recognize: <code>where, project, extend, summarize … by, bin(), count(), avg(), top, sort by / order by, join, render, ago()</code>. Common tables: <b>Heartbeat, Perf, Event</b> (Windows), <b>Syslog</b> (Linux), <b>AzureActivity, AzureDiagnostics, InsightsMetrics, AzureMetrics</b>.</p>\n<h4>Building an alert</h4>\n<ol><li><b>Scope</b>: resource(s), RG, or subscription.</li>\n<li><b>Condition</b>: signal (metric/log/activity), logic (threshold static or <b>dynamic</b>), aggregation, and frequency.</li>\n<li><b>Actions</b>: one or more action groups.</li>\n<li><b>Details</b>: severity 0 (critical) – 4 (verbose), name, auto-resolve.</li></ol>\n<h4>Diagnostic settings limits</h4>\n<p>Up to <b>5 diagnostic settings per resource</b>, each sending to at most one of each destination type. Entra ID sign-in/audit logs use Entra's own diagnostic settings.</p>",
          "learn": [
            [
              "Azure Monitor overview",
              "https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview"
            ],
            [
              "Diagnostic settings",
              "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
            ],
            [
              "Alert processing rules",
              "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
            ],
            [
              "Connection monitor",
              "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview"
            ],
            [
              "KQL tutorial",
              "https://learn.microsoft.com/en-us/kusto/query/tutorials/learn-common-operators"
            ]
          ]
        },
        {
          "id": "backup",
          "title": "Azure Backup & Site Recovery",
          "skills": [
            "Create a Recovery Services vault",
            "Create an Azure Backup vault",
            "Create and configure a backup policy",
            "Perform backup and restore",
            "Configure Site Recovery",
            "Perform a failover with Site Recovery",
            "Configure and interpret backup reports and alerts"
          ],
          "traps": [
            "<b>Recovery Services vault</b>: Azure VMs, SQL/SAP HANA in VMs, <b>Azure Files</b>, MARS agent (on-prem files), MABS/DPM, and <b>Site Recovery</b>. <b>Backup vault</b>: Azure <b>Disks</b>, <b>Blobs</b>, Azure Database for PostgreSQL, AKS, Data Lake Storage.",
            "For VM backup, the vault must be in the <b>same region</b> as the VM (the subscription can differ). For ASR, the vault goes in the <b>target (DR) region</b>, not the source.",
            "Vault <b>storage redundancy</b> (GRS default, LRS, ZRS) can only be changed <b>before</b> any item is protected.",
            "<b>Cross Region Restore</b> requires the vault to be <b>GRS</b> and CRR enabled. Then you can restore in the paired region.",
            "VM restore options: <b>Create new VM</b>, <b>Restore disks</b> (then build a VM, for example with a template), <b>Replace existing</b> (swap disks on the existing VM), <b>Cross region</b>. <b>File recovery</b> = download a script that mounts the recovery point as drives. Nothing needs restoring.",
            "Backup <b>soft delete</b>: deleted backup data is kept <b>14 days</b> at no cost (extendable). A vault can't be deleted while it has protected or soft-deleted items.",
            "An Enhanced VM backup policy supports snapshots as often as every four hours and protects Premium SSD v2 and Ultra disks. Standard policy supports daily backups, including Trusted Launch through supported CLI, PowerShell and REST clients.",
            "ASR order: <b>enable replication → test failover</b> (into an isolated VNet, no impact on production) <b>→ failover → commit → re-protect → fail back</b>. Clean up a test failover when done.",
            "Backup <b>reports</b> need the vault's <b>diagnostic settings → Log Analytics workspace</b>. Built-in <b>Azure Monitor alerts</b> for backup job failures are on by default. Route them through action groups/alert processing rules."
          ],
          "summary": [
            "<b>Backup</b> = restore data after deletion, corruption, or ransomware (RPO hours/day). <b>Site Recovery</b> = keep a workload running in another region (RPO seconds–minutes, RTO minutes).",
            "Backup policy: schedule (daily/weekly or hourly enhanced), retention (daily, weekly, monthly, yearly), instant restore snapshot retention.",
            "Protecting a VM installs the backup extension. The first backup is full, then incremental. Consistency: application-consistent (VSS/pre-post scripts), file-system consistent, crash consistent.",
            "Azure Files backup uses share snapshots (plus a vaulted option). Blob backup: <b>operational</b> (in-account, using soft delete/versioning) or vaulted.",
            "Security: soft delete, <b>immutable vaults</b>, <b>multi-user authorization</b> (Resource Guard), private endpoints.",
            "Central management: <b>Business continuity center</b> / Backup center — jobs, policies, reports, alerts across vaults."
          ],
          "deep": "\n<h4>ASR for Azure VMs: setup</h4>\n<ol><li>Create a <b>Recovery Services vault</b> in the <b>target region</b> to avoid a third-region dependency during failover. A supported third region can also host the vault.</li>\n<li>VM → Disaster recovery (or vault → Enable replication): choose the target region, RG, VNet (network mapping), availability zone/set, and replication policy.</li>\n<li>ASR installs the Mobility service extension and creates a <b>cache storage account in the source region</b>.</li>\n<li><b>Replication policy</b>: recovery point retention (for example 24 h), app-consistent snapshot frequency (for example 4 h).</li>\n<li><b>Recovery plan</b>: groups VMs, sets boot order, adds scripts/runbooks and manual actions.</li>\n<li><b>Test failover</b> to an isolated VNet → validate → <b>cleanup test failover</b>.</li>\n<li>In a real DR event: <b>Failover</b> (choose latest / latest processed / app-consistent point) → <b>Commit</b> → <b>Re-protect</b> (replicate back) → <b>Failback</b>.</li></ol>\n<h4>Choosing a restore option</h4>\n<table class=\"mini\"><tr><th>Scenario</th><th>Option</th></tr>\n<tr><td>User deleted a few files on the VM</td><td>File recovery (mount recovery point)</td></tr>\n<tr><td>VM corrupted, keep same VM config/IP</td><td>Replace existing</td></tr>\n<tr><td>Need a copy next to the original for comparison</td><td>Create new VM (different name) / Restore disks</td></tr>\n<tr><td>Need to customize the VM (size, network) during restore</td><td>Restore disks + template</td></tr>\n<tr><td>Primary region down, vault is GRS</td><td>Cross Region Restore</td></tr></table>\n<h4>Backup of on-prem machines</h4>\n<p><b>MARS agent</b> (files, folders, system state straight to the vault), <b>MABS / DPM</b> (apps like SQL, Exchange, Hyper-V VMs to local disk, then the vault).</p>",
          "learn": [
            [
              "Vaults overview",
              "https://learn.microsoft.com/en-us/azure/backup/backup-azure-recovery-services-vault-overview"
            ],
            [
              "Backup vault",
              "https://learn.microsoft.com/en-us/azure/backup/backup-vault-overview"
            ],
            [
              "VM restore options",
              "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
            ],
            [
              "ASR Azure-to-Azure",
              "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-enable-replication"
            ],
            [
              "Backup reports",
              "https://learn.microsoft.com/en-us/azure/backup/configure-reports"
            ]
          ]
        }
      ]
    }
  ],
  "tables": [
    {
      "id": "t-regions",
      "d": "network",
      "title": "Region rules: same region or any region?",
      "cols": [
        "Bucket",
        "Rule",
        "Members"
      ],
      "rows": [
        [
          "1 · PIPES (plumbing)",
          "Same region as the VNet/VM it plugs into",
          "Subnet, NIC, public IP, NSG, route table, NAT gateway, load balancer (backend in its VNet), App Gateway (in its subnet), Bastion (in its VNet), managed disk, availability set/zone, ACI in a VNet"
        ],
        [
          "1b · Pipes with a far end",
          "The plug is local, the far end can be anywhere",
          "Private endpoint (in the VNet's region → target PaaS anywhere). Peering (global OK). Bastion → globally peered VMs. App Gateway → backend IP/FQDN anywhere"
        ],
        [
          "2 · PAPERS (control plane)",
          "No region / global",
          "Entra ID, RBAC, Azure Policy, management groups, subscriptions, tags, locks, Azure DNS public and private zones, Traffic Manager, Front Door, action groups, budgets, Advisor"
        ],
        [
          "2b · Resource group",
          "Location = metadata only",
          "An RG in West Europe can hold resources in any region"
        ],
        [
          "3 · LOGS FLY",
          "Workspace in any region",
          "Log Analytics workspace (VMs/resources anywhere). The DCR is created with the workspace"
        ],
        [
          "3b · LOGS TO STORAGE STAY",
          "Same region as the source resource",
          "Diagnostic settings → storage account or Event Hub. NSG/VNet flow logs → storage in the same region"
        ],
        [
          "4 · BACKUP STAYS",
          "Same region as the protected resource",
          "Recovery Services vault for VM backup. Vault for Azure Files backup (same region as the storage account). Key Vault for ADE. Disk encryption set"
        ],
        [
          "4b · DR LEAVES",
          "Target region preferred",
          "The target region avoids a third-region dependency for Site Recovery. Cache storage stays in the source region. Cross Region Restore uses a GRS vault and the paired region."
        ],
        [
          "5 · Same-region specials",
          "Must match",
          "App Service plan ↔ app. Regional VNet integration ↔ VNet. Azure SQL service endpoint ↔ VNet (other services: any region)"
        ],
        [
          "6 · Copy tools",
          "Any region",
          "Object replication, AzCopy, geo-replication (GRS/ACR Premium), Azure Resource Mover"
        ]
      ],
      "note": "Ask: does it carry traffic or attach to the VM/VNet (pipe → same region)? Is it identity/governance/DNS (paper → no region)? Is it receiving a copy (logs fly; storage, backup and keys stay; DR leaves)?"
    },
    {
      "id": "t-redundancy",
      "d": "storage",
      "title": "Storage redundancy",
      "cols": [
        "Option",
        "Copies / where",
        "Survives",
        "Read secondary",
        "Archive tier",
        "Premium?"
      ],
      "rows": [
        [
          "LRS",
          "3 in one datacenter",
          "Disk, rack failure",
          "—",
          "Yes",
          "Yes"
        ],
        [
          "ZRS",
          "3 across 3 zones",
          "Zone/datacenter outage",
          "—",
          "No",
          "Yes"
        ],
        [
          "GRS",
          "LRS + LRS in paired region",
          "Region outage",
          "Only after failover",
          "Yes",
          "No"
        ],
        [
          "RA-GRS",
          "As GRS",
          "Region outage",
          "Always (-secondary)",
          "Yes",
          "No"
        ],
        [
          "GZRS",
          "ZRS + LRS in paired region",
          "Zone + region",
          "Only after failover",
          "No",
          "No"
        ],
        [
          "RA-GZRS",
          "As GZRS",
          "Zone + region",
          "Always",
          "No",
          "No"
        ]
      ],
      "note": "Highest durability and availability with read access: RA-GZRS. Cheapest: LRS. Archive and zone redundancy can't be combined in one account."
    },
    {
      "id": "t-tiers",
      "d": "storage",
      "title": "Blob access tiers",
      "cols": [
        "Tier",
        "Online?",
        "Min retention",
        "Storage cost",
        "Access cost",
        "Use"
      ],
      "rows": [
        [
          "Hot",
          "Yes",
          "—",
          "Highest",
          "Lowest",
          "Active data"
        ],
        [
          "Cool",
          "Yes",
          "30 days",
          "Lower",
          "Higher",
          "Short-term backup, older data"
        ],
        [
          "Cold",
          "Yes",
          "90 days",
          "Lower still",
          "Higher still",
          "Rarely read, still needs instant access"
        ],
        [
          "Archive",
          "No (rehydrate up to 15 h)",
          "180 days",
          "Lowest",
          "Highest + rehydration",
          "Compliance, long-term retention"
        ]
      ],
      "note": "Account default tier: Hot, Cool, or Cold only. Lifecycle management can cool/archive/delete, but can't rehydrate from archive."
    },
    {
      "id": "t-sas",
      "d": "storage",
      "title": "SAS types",
      "cols": [
        "Type",
        "Signed with",
        "Services",
        "Stored access policy",
        "Revoke by"
      ],
      "rows": [
        [
          "User delegation",
          "Entra user delegation key",
          "Blob, Data Lake, Files, Queues, Tables (service-version dependent)",
          "No",
          "Revoke user delegation keys, or remove the RBAC role; expires ≤ 7 days"
        ],
        [
          "Service",
          "Account key",
          "One service (blob, file, queue, table)",
          "Yes",
          "Delete/change policy, or rotate key"
        ],
        [
          "Account",
          "Account key",
          "One or more services + service-level ops",
          "No",
          "Rotate key"
        ]
      ],
      "note": "Most secure: user delegation SAS. Revocable without rotating keys: service SAS + stored access policy (max 5 per container/share/queue/table)."
    },
    {
      "id": "t-stgkind",
      "d": "storage",
      "title": "Storage account kinds",
      "cols": [
        "Kind",
        "Performance",
        "Services",
        "Redundancy"
      ],
      "rows": [
        [
          "General-purpose v2 (StorageV2)",
          "Standard (HDD)",
          "Blob, Files, Queue, Table, Data Lake",
          "All six options"
        ],
        [
          "BlockBlobStorage",
          "Premium (SSD)",
          "Block and append blobs",
          "LRS, ZRS"
        ],
        [
          "FileStorage",
          "Premium (SSD)",
          "Azure Files (SMB + NFS)",
          "LRS, ZRS"
        ],
        [
          "Premium page blobs (StorageV2 premium)",
          "Premium",
          "Page blobs only",
          "LRS"
        ]
      ],
      "note": "NFS file shares need FileStorage. Low-latency block blob workloads need BlockBlobStorage."
    },
    {
      "id": "t-endpoints",
      "d": "network",
      "title": "Service endpoint vs private endpoint",
      "cols": [
        "",
        "Service endpoint",
        "Private endpoint"
      ],
      "rows": [
        [
          "Traffic goes to",
          "Service's public IP via backbone",
          "Private IP in your VNet"
        ],
        [
          "Configured on",
          "Subnet + PaaS firewall rule",
          "Private endpoint NIC + private DNS zone"
        ],
        [
          "From on-prem (VPN/ER)",
          "No",
          "Yes"
        ],
        [
          "From peered VNet",
          "No (per subnet)",
          "Yes"
        ],
        [
          "Granularity",
          "Whole service type (narrow with policies)",
          "One resource + sub-resource"
        ],
        [
          "DNS change needed",
          "No",
          "Yes (privatelink zone)"
        ],
        [
          "Cost",
          "Free",
          "Hourly + data"
        ]
      ],
      "note": "If the question mentions on-premises access or data exfiltration protection, pick private endpoint."
    },
    {
      "id": "t-appservice",
      "d": "compute",
      "title": "App Service plan tiers",
      "cols": [
        "Tier",
        "Instances",
        "Custom domain",
        "TLS binding",
        "Autoscale",
        "Slots",
        "Backup",
        "VNet integration"
      ],
      "rows": [
        [
          "Free F1",
          "Shared",
          "No",
          "No",
          "No",
          "0",
          "No",
          "No"
        ],
        [
          "Shared D1",
          "Shared",
          "Yes",
          "No",
          "No",
          "0",
          "No",
          "No"
        ],
        [
          "Basic B1–B3",
          "Up to 3",
          "Yes",
          "Yes",
          "No (manual)",
          "0",
          "Yes",
          "Yes"
        ],
        [
          "Standard S1–S3",
          "Up to 10",
          "Yes",
          "Yes",
          "Yes",
          "5",
          "Yes",
          "Yes"
        ],
        [
          "Premium v3/v4",
          "Up to 20–30",
          "Yes",
          "Yes",
          "Yes",
          "20",
          "Yes",
          "Yes"
        ],
        [
          "Isolated v2 (ASE)",
          "Up to 100",
          "Yes",
          "Yes",
          "Yes",
          "20",
          "Yes",
          "Native in VNet"
        ]
      ],
      "note": "Cheapest tier with slots or autoscale: Standard. Cheapest with a custom TLS binding or backups: Basic."
    },
    {
      "id": "t-disks",
      "d": "compute",
      "title": "Managed disk types",
      "cols": [
        "Type",
        "Max IOPS (class)",
        "OS disk",
        "Change perf live",
        "Use"
      ],
      "rows": [
        [
          "Ultra Disk",
          "Highest (up to 400k)",
          "No",
          "Yes (IOPS/MBps)",
          "SAP HANA, tier-1 DB"
        ],
        [
          "Premium SSD v2",
          "Very high (up to 80k)",
          "No",
          "Yes (IOPS/MBps)",
          "Production DB, sub-ms latency"
        ],
        [
          "Premium SSD",
          "High (by size P1–P80)",
          "Yes",
          "Tier change (usually deallocate)",
          "Production VMs"
        ],
        [
          "Standard SSD",
          "Medium",
          "Yes",
          "—",
          "Web, dev/test"
        ],
        [
          "Standard HDD",
          "Low",
          "Yes",
          "—",
          "Backup, archive, infrequent"
        ]
      ],
      "note": "A single-VM 99.9% SLA needs Premium SSD, Premium SSD v2, or Ultra on all disks."
    },
    {
      "id": "t-availability",
      "d": "compute",
      "title": "VM availability options",
      "cols": [
        "Option",
        "Protects against",
        "SLA (2+ VMs)",
        "Notes"
      ],
      "rows": [
        [
          "Single VM (Premium/Ultra disks)",
          "—",
          "99.9% (single VM)",
          "No redundancy"
        ],
        [
          "Availability set",
          "Rack, power, network (FD), maintenance (UD)",
          "99.95%",
          "Up to 3 FDs, 20 UDs; only at VM creation"
        ],
        [
          "Availability zones",
          "Datacenter/zone outage",
          "99.99%",
          "Pick zone 1/2/3; zone-redundant LB/IP"
        ],
        [
          "VM Scale Set (Flexible)",
          "Zone/FD spread + autoscale",
          "Per zone/FD config",
          "Recommended for scale-out"
        ],
        [
          "Site Recovery",
          "Region outage",
          "n/a (DR)",
          "Replicates to another region"
        ]
      ],
      "note": "An availability set and zones can't be combined on one VM. A proximity placement group reduces latency, not risk."
    },
    {
      "id": "t-containers",
      "d": "compute",
      "title": "Container hosting options",
      "cols": [
        "Service",
        "Autoscale",
        "Scale to zero",
        "Orchestration",
        "Pick when"
      ],
      "rows": [
        [
          "ACI",
          "No",
          "n/a (per-second billing)",
          "None (container groups)",
          "Simple single task, batch, burst"
        ],
        [
          "Container Apps",
          "Yes (KEDA: HTTP, TCP, queue…)",
          "Yes (default min 0)",
          "Managed (revisions, ingress, Dapr)",
          "Microservices, APIs, event workers"
        ],
        [
          "App Service (containers)",
          "Yes (Standard+)",
          "No",
          "Web platform",
          "Web apps needing slots, custom domains"
        ],
        [
          "AKS",
          "Yes (cluster/pod)",
          "Node pools can go to 0",
          "Full Kubernetes",
          "You need the Kubernetes API"
        ]
      ],
      "note": "AZ-104 tests ACR + ACI + Container Apps. AKS usually appears as the 'too complex' option."
    },
    {
      "id": "t-acr",
      "d": "compute",
      "title": "Container Registry SKUs",
      "cols": [
        "Feature",
        "Basic",
        "Standard",
        "Premium"
      ],
      "rows": [
        [
          "Included storage",
          "10 GiB",
          "100 GiB",
          "500 GiB"
        ],
        [
          "Webhooks",
          "2",
          "10",
          "500"
        ],
        [
          "Geo-replication",
          "—",
          "—",
          "Yes"
        ],
        [
          "Private endpoints",
          "—",
          "—",
          "Yes"
        ],
        [
          "Customer-managed keys",
          "—",
          "—",
          "Yes"
        ],
        [
          "Change SKU later",
          "Yes, no downtime",
          "Yes",
          "Remove geo-replicas before downgrade"
        ]
      ],
      "note": ""
    },
    {
      "id": "t-bastion",
      "d": "network",
      "title": "Azure Bastion SKUs",
      "cols": [
        "Feature",
        "Developer",
        "Basic",
        "Standard",
        "Premium"
      ],
      "rows": [
        [
          "Dedicated host",
          "No (shared)",
          "Yes",
          "Yes",
          "Yes"
        ],
        [
          "Peered VNets",
          "No",
          "Yes",
          "Yes",
          "Yes"
        ],
        [
          "Native client (CLI)",
          "No",
          "No",
          "Yes",
          "Yes"
        ],
        [
          "Shareable link",
          "No",
          "No",
          "Yes",
          "Yes"
        ],
        [
          "IP-based connection / custom port",
          "No",
          "No",
          "Yes",
          "Yes"
        ],
        [
          "Host scaling (2–50)",
          "No",
          "No",
          "Yes",
          "Yes"
        ],
        [
          "Session recording",
          "No",
          "No",
          "No",
          "Yes"
        ],
        [
          "Private-only (no public IP)",
          "No",
          "No",
          "No",
          "Yes"
        ]
      ],
      "note": "Subnet: AzureBastionSubnet, /26 or larger. You can upgrade the SKU, but not downgrade."
    },
    {
      "id": "t-lb",
      "d": "network",
      "title": "Load balancing services",
      "cols": [
        "",
        "Load Balancer",
        "Application Gateway",
        "Front Door",
        "Traffic Manager"
      ],
      "rows": [
        [
          "OSI layer",
          "4",
          "7",
          "7",
          "DNS"
        ],
        [
          "Scope",
          "Regional",
          "Regional",
          "Global",
          "Global"
        ],
        [
          "Protocols",
          "Any TCP/UDP",
          "HTTP/S, WebSocket",
          "HTTP/S",
          "Any (DNS)"
        ],
        [
          "WAF",
          "No",
          "Yes",
          "Yes",
          "No"
        ],
        [
          "URL path / host routing",
          "No",
          "Yes",
          "Yes",
          "No"
        ],
        [
          "TLS offload",
          "No",
          "Yes",
          "Yes",
          "No"
        ],
        [
          "Session affinity",
          "Client IP (2/3-tuple)",
          "Cookie",
          "Cookie",
          "n/a"
        ]
      ],
      "note": "Health probe source for LB and App Gateway v1: 168.63.129.16 (AzureLoadBalancer tag)."
    },
    {
      "id": "t-nsgdefault",
      "d": "network",
      "title": "NSG default rules",
      "cols": [
        "Direction",
        "Priority",
        "Name",
        "Source → Dest",
        "Action"
      ],
      "rows": [
        [
          "Inbound",
          "65000",
          "AllowVNetInBound",
          "VirtualNetwork → VirtualNetwork",
          "Allow"
        ],
        [
          "Inbound",
          "65001",
          "AllowAzureLoadBalancerInBound",
          "AzureLoadBalancer → Any",
          "Allow"
        ],
        [
          "Inbound",
          "65500",
          "DenyAllInBound",
          "Any → Any",
          "Deny"
        ],
        [
          "Outbound",
          "65000",
          "AllowVnetOutBound",
          "VirtualNetwork → VirtualNetwork",
          "Allow"
        ],
        [
          "Outbound",
          "65001",
          "AllowInternetOutBound",
          "Any → Internet",
          "Allow"
        ],
        [
          "Outbound",
          "65500",
          "DenyAllOutBound",
          "Any → Any",
          "Deny"
        ]
      ],
      "note": "Custom rules use 100–4096. Lower number = processed first. Default rules can't be deleted."
    },
    {
      "id": "t-routes",
      "d": "network",
      "title": "UDR next hop types",
      "cols": [
        "Next hop",
        "Meaning",
        "Typical use"
      ],
      "rows": [
        [
          "Virtual appliance",
          "Send to a private IP (NVA/Azure Firewall)",
          "Force tunnel / inspect traffic"
        ],
        [
          "Virtual network gateway",
          "Send to VPN/ER gateway",
          "On-prem via VPN, forced tunneling"
        ],
        [
          "Virtual network",
          "Route within the VNet address space",
          "Override a more specific route"
        ],
        [
          "Internet",
          "Send to internet (Azure edge)",
          "Exceptions from a 0.0.0.0/0 NVA route"
        ],
        [
          "None",
          "Drop the traffic",
          "Block a range"
        ]
      ],
      "note": "Selection: longest prefix match, then UDR > BGP > system."
    },
    {
      "id": "t-policy",
      "d": "identity",
      "title": "Azure Policy effects",
      "cols": [
        "Effect",
        "When",
        "Changes resources?",
        "Needs managed identity"
      ],
      "rows": [
        [
          "Deny",
          "Create/update",
          "Blocks request",
          "No"
        ],
        [
          "DenyAction",
          "Specific action (for example DELETE)",
          "Blocks action",
          "No"
        ],
        [
          "Audit",
          "Create/update/evaluation",
          "No, only flags",
          "No"
        ],
        [
          "Append",
          "Create/update",
          "Adds fields",
          "No"
        ],
        [
          "Modify",
          "Create/update + remediation",
          "Adds/changes tags/properties",
          "Yes"
        ],
        [
          "AuditIfNotExists",
          "After create/update",
          "No, flags missing related resource",
          "No"
        ],
        [
          "DeployIfNotExists",
          "After create/update + remediation",
          "Deploys related resource",
          "Yes"
        ],
        [
          "Disabled",
          "—",
          "Off",
          "No"
        ]
      ],
      "note": "Existing resources are only fixed by a remediation task (Modify / DeployIfNotExists)."
    },
    {
      "id": "t-roles",
      "d": "identity",
      "title": "Key Azure RBAC roles",
      "cols": [
        "Role",
        "Manage resources",
        "Assign access",
        "Notes"
      ],
      "rows": [
        [
          "Owner",
          "Yes",
          "Yes",
          "Full control"
        ],
        [
          "Contributor",
          "Yes",
          "No",
          "Can't grant access"
        ],
        [
          "Reader",
          "View only",
          "No",
          ""
        ],
        [
          "User Access Administrator",
          "No",
          "Yes",
          "Access only"
        ],
        [
          "Role Based Access Control Administrator",
          "No",
          "Yes (can be constrained with conditions)",
          "Least-privilege delegation"
        ],
        [
          "Virtual Machine Contributor",
          "VMs only",
          "No",
          "Not the VNet/storage, no OS login"
        ],
        [
          "Storage Blob Data Contributor",
          "Blob data (read/write/delete)",
          "No",
          "Data plane"
        ],
        [
          "Network Contributor",
          "Networking",
          "No",
          ""
        ]
      ],
      "note": "Management plane roles don't give data access (except via keys). Data plane needs '… Data …' roles."
    },
    {
      "id": "t-locks",
      "d": "identity",
      "title": "Resource locks",
      "cols": [
        "Lock",
        "Read",
        "Modify",
        "Delete",
        "Gotchas"
      ],
      "rows": [
        [
          "CanNotDelete (Delete)",
          "Yes",
          "Yes",
          "No",
          "Applies to Owners too"
        ],
        [
          "ReadOnly",
          "Yes",
          "No",
          "No",
          "Blocks storage listKeys, VM start/stop, adding resources to RG, App Service plan scaling"
        ]
      ],
      "note": "Inherited by child resources. Remove with Microsoft.Authorization/locks/* (Owner, User Access Administrator)."
    },
    {
      "id": "t-entra",
      "d": "identity",
      "title": "Entra ID license features (AZ-104 relevant)",
      "cols": [
        "Feature",
        "Free",
        "P1",
        "P2"
      ],
      "rows": [
        [
          "Users, groups, B2B guests",
          "Yes",
          "Yes",
          "Yes"
        ],
        [
          "Dynamic groups",
          "—",
          "Yes",
          "Yes"
        ],
        [
          "Group-based licensing",
          "—",
          "Yes",
          "Yes"
        ],
        [
          "SSPR for cloud users",
          "— (M365 Business Std+ includes it)",
          "Yes",
          "Yes"
        ],
        [
          "SSPR with on-prem writeback",
          "—",
          "Yes",
          "Yes"
        ],
        [
          "Conditional Access",
          "—",
          "Yes",
          "Yes"
        ],
        [
          "Administrative units (restricted admin)",
          "—",
          "Yes",
          "Yes"
        ],
        [
          "Privileged Identity Management, Identity Protection, access reviews",
          "—",
          "—",
          "Yes"
        ]
      ],
      "note": ""
    },
    {
      "id": "t-alerts",
      "d": "monitor",
      "title": "Alert types",
      "cols": [
        "Type",
        "Signal",
        "Latency",
        "Example"
      ],
      "rows": [
        [
          "Metric",
          "Platform/custom metric",
          "~1 min",
          "CPU > 80% for 10 min"
        ],
        [
          "Log search",
          "KQL on Log Analytics",
          "Scheduled (≥1 min)",
          "No Heartbeat for 15 min"
        ],
        [
          "Activity log",
          "Control-plane operation",
          "Minutes",
          "Someone deleted a VM / NSG changed"
        ],
        [
          "Service health",
          "Azure incident/maintenance",
          "Minutes",
          "Region outage affecting your services"
        ],
        [
          "Resource health",
          "Resource availability",
          "Minutes",
          "VM became unavailable"
        ]
      ],
      "note": "Action group = who/what gets notified. Alert processing rule = suppress/route at scale."
    },
    {
      "id": "t-vaults",
      "d": "monitor",
      "title": "Recovery Services vault vs Backup vault",
      "cols": [
        "Workload",
        "Recovery Services vault",
        "Backup vault"
      ],
      "rows": [
        [
          "Azure VMs",
          "Yes",
          "—"
        ],
        [
          "SQL / SAP HANA in VM",
          "Yes",
          "—"
        ],
        [
          "Azure Files",
          "Yes",
          "—"
        ],
        [
          "On-prem (MARS, MABS, DPM)",
          "Yes",
          "—"
        ],
        [
          "Site Recovery (DR)",
          "Yes",
          "—"
        ],
        [
          "Azure managed disks",
          "—",
          "Yes"
        ],
        [
          "Azure Blobs",
          "—",
          "Yes"
        ],
        [
          "Azure Database for PostgreSQL / AKS",
          "—",
          "Yes"
        ]
      ],
      "note": "VM backup requires a same-region vault. A target-region Site Recovery vault avoids a third-region dependency."
    },
    {
      "id": "t-restore",
      "d": "monitor",
      "title": "VM restore options",
      "cols": [
        "Option",
        "Result",
        "Use when"
      ],
      "rows": [
        [
          "Create new VM",
          "New VM from recovery point",
          "Quick side-by-side copy"
        ],
        [
          "Restore disks",
          "Managed disks + template",
          "Customize the VM before creating"
        ],
        [
          "Replace existing",
          "Existing VM's disks replaced",
          "Keep the VM identity/IP"
        ],
        [
          "Cross Region Restore",
          "Restore in paired region",
          "Primary region unavailable (vault GRS + CRR)"
        ],
        [
          "File recovery",
          "Mount recovery point via script",
          "A few files/folders needed"
        ]
      ],
      "note": ""
    },
    {
      "id": "t-deploymodes",
      "d": "compute",
      "title": "ARM/Bicep deployment modes and scopes",
      "cols": [
        "Item",
        "Behavior"
      ],
      "rows": [
        [
          "Incremental (default)",
          "Adds/updates resources in the template. Leaves others untouched"
        ],
        [
          "Complete",
          "Deletes RG resources not in the template (RG scope only)"
        ],
        [
          "what-if",
          "Preview changes, nothing deployed"
        ],
        [
          "az deployment group create",
          "Deploy to a resource group"
        ],
        [
          "az deployment sub create",
          "Subscription scope (create RGs, policy, RBAC)"
        ],
        [
          "az deployment mg create / tenant create",
          "Management group / tenant scope"
        ]
      ],
      "note": ""
    },
    {
      "id": "t-fixed",
      "d": "compute",
      "title": "Can't change in place (recreate or copy instead)",
      "cols": [
        "What",
        "Changeable after creation?",
        "What to do instead"
      ],
      "rows": [
        [
          "Storage account region",
          "No",
          "New account + AzCopy"
        ],
        [
          "Storage account type (Standard ↔ Premium, kind)",
          "No (GPv1→GPv2 only, one-way)",
          "New account + copy"
        ],
        [
          "Storage account / web app / ACR name",
          "No",
          "Recreate"
        ],
        [
          "Resource group name",
          "No",
          "New RG + move resources"
        ],
        [
          "Resource location (any move)",
          "No (moves keep region)",
          "Resource Mover / ASR / redeploy"
        ],
        [
          "VM availability set",
          "No (creation only)",
          "Recreate from disks"
        ],
        [
          "VM availability zone",
          "No",
          "Regional-to-zonal move / recreate"
        ],
        [
          "VM's VNet",
          "No",
          "Recreate VM with NIC in new VNet"
        ],
        [
          "Subnet range with resources",
          "No",
          "Empty the subnet or add a new one"
        ],
        [
          "Managed disk size",
          "Grow only",
          "New smaller disk + copy"
        ],
        [
          "App Service plan region / OS",
          "No",
          "New plan, redeploy apps"
        ],
        [
          "Recovery Services vault redundancy",
          "Only before first protected item",
          "New vault"
        ],
        [
          "Infrastructure encryption on storage",
          "Creation only",
          "New account"
        ],
        [
          "Bastion SKU",
          "Upgrade only",
          "—"
        ],
        [
          "Public IP Basic → Standard",
          "After disassociating",
          "—"
        ]
      ],
      "note": "If a question asks you to 'change' one of these, the answer is usually 'create new + migrate'."
    },
    {
      "id": "t-numbers",
      "d": "identity",
      "title": "Numbers and limits worth memorizing",
      "cols": [
        "Item",
        "Value"
      ],
      "rows": [
        [
          "Management group depth",
          "6 levels below root"
        ],
        [
          "Tags per resource",
          "50"
        ],
        [
          "Custom roles per tenant",
          "5,000"
        ],
        [
          "Role assignment propagation",
          "Up to 10 minutes"
        ],
        [
          "Deleted user / M365 group restore",
          "30 days"
        ],
        [
          "Stored access policies",
          "5 per container/share/queue/table"
        ],
        [
          "User delegation SAS max",
          "7 days"
        ],
        [
          "Blob soft delete / container soft delete / share soft delete",
          "1–365 days (share default 7, on by default)"
        ],
        [
          "Cool / Cold / Archive minimum",
          "30 / 90 / 180 days"
        ],
        [
          "Archive standard rehydration",
          "Up to 15 hours"
        ],
        [
          "Share snapshots",
          "200 per share"
        ],
        [
          "Storage accounts per region per subscription",
          "250 default (500 with increase)"
        ],
        [
          "Reserved IPs per subnet",
          "5 (/29 smallest)"
        ],
        [
          "NSG priority range",
          "100–4096"
        ],
        [
          "Bastion subnet",
          "/26 or larger"
        ],
        [
          "Container Apps subnet",
          "/27 (workload profiles), /23 (consumption-only)"
        ],
        [
          "Availability set",
          "3 FD, 20 UD"
        ],
        [
          "App Service slots",
          "Standard 5, Premium 20"
        ],
        [
          "App Service max instances",
          "Basic 3, Standard 10, Premium 20–30, Isolated 100"
        ],
        [
          "Container Apps defaults",
          "min 0, max 10, 10 concurrent requests"
        ],
        [
          "Platform metrics retention",
          "93 days"
        ],
        [
          "Activity log retention",
          "90 days"
        ],
        [
          "Log Analytics retention",
          "30 days default, 2 years analytics, 12 years total"
        ],
        [
          "Diagnostic settings per resource",
          "5"
        ],
        [
          "Action groups per alert rule",
          "5"
        ],
        [
          "Backup soft delete",
          "14 days"
        ],
        [
          "Enhanced backup policy",
          "Every 4 hours minimum"
        ]
      ],
      "note": ""
    },
    {
      "id": "t-groups",
      "d": "identity",
      "title": "Security group vs Microsoft 365 group",
      "cols": [
        "Capability",
        "Security group",
        "Microsoft 365 group"
      ],
      "rows": [
        [
          "Purpose",
          "Access: Azure RBAC, apps, licenses, policies",
          "Collaboration: mailbox, SharePoint, Teams, Planner"
        ],
        [
          "Members",
          "Users, devices, service principals, groups",
          "Users only (incl. guests)"
        ],
        [
          "Nested groups",
          "Yes",
          "No"
        ],
        [
          "Dynamic user membership",
          "Yes (P1)",
          "Yes (P1)"
        ],
        [
          "Dynamic device membership",
          "Yes (no license)",
          "No"
        ],
        [
          "Group-based licensing",
          "Yes (direct members only)",
          "Yes"
        ],
        [
          "Role-assignable (Entra roles)",
          "At creation, assigned only",
          "At creation, assigned only"
        ],
        [
          "Restore after delete",
          "30 days for eligible cloud security groups",
          "30 days"
        ],
        [
          "Expiration policy",
          "No",
          "Yes (P1)"
        ],
        [
          "Owners",
          "Users, service principals",
          "Users, service principals"
        ]
      ],
      "note": "Need devices, nesting, or Azure access → security group. Need a team workspace → Microsoft 365 group."
    },
    {
      "id": "t-entra-lic",
      "d": "identity",
      "title": "Which feature needs which license",
      "cols": [
        "Feature",
        "Requirement"
      ],
      "rows": [
        [
          "Create users, assigned groups, B2B guests",
          "Free"
        ],
        [
          "Dynamic user groups",
          "Entra ID P1 for each unique user member (own enough)"
        ],
        [
          "Dynamic device groups",
          "No license"
        ],
        [
          "Group-based licensing",
          "P1 (or M365/O365 plan that includes it)"
        ],
        [
          "Role-assignable groups",
          "P1"
        ],
        [
          "Self-service join/approve (My Groups)",
          "P1"
        ],
        [
          "M365 group expiration policy",
          "P1 for members of governed groups"
        ],
        [
          "Administrative units",
          "P1"
        ],
        [
          "SSPR for cloud users",
          "M365 Business Standard+, or P1/P2"
        ],
        [
          "SSPR with on-prem writeback",
          "P1/P2 or M365 Business Premium"
        ],
        [
          "Conditional Access",
          "P1"
        ],
        [
          "PIM, Identity Protection, access reviews",
          "P2"
        ]
      ],
      "note": ""
    }
  ],
  "cram": [
    {
      "h": "Region rules: Pipes · Papers · Logs fly · Backup stays · DR leaves",
      "items": [
        "PIPES are local: subnet, NIC, public IP, NSG, route table, NAT gateway, LB, App Gateway, Bastion, disks = same region as the VNet/VM.",
        "A pipe can have a far end: private endpoint sits in the VNet's region, its target can be anywhere. Global peering is allowed.",
        "PAPERS are global: Entra, RBAC, Policy, MGs, tags, locks, DNS zones (public and private), Traffic Manager, Front Door. Action groups can be global or regional.",
        "A resource group's location is just metadata. It can hold resources from any region.",
        "LOGS FLY: Log Analytics workspace can be in any region. LOGS TO STORAGE STAY: diagnostic settings to a storage account or Event Hub = same region.",
        "BACKUP STAYS: VM backup vault = VM's region. Files backup vault = storage account's region. ADE Key Vault = VM's region.",
        "DR LEAVES: target region preferred for the Site Recovery vault, cache storage = source region.",
        "Specials: App Service plan, regional VNet integration, and the Azure SQL service endpoint must match the region."
      ]
    },
    {
      "h": "Numbers to know",
      "items": [
        "Subnet reserves 5 IPs. /29 is the smallest subnet (3 usable).",
        "NSG custom priority 100–4096. Default rules 65000 / 65001 / 65500.",
        "Availability set: 3 FD, 20 UD, 99.95%. Zones: 99.99%. Single VM on Premium SSD: 99.9%.",
        "Blob tiers: Cool 30 d, Cold 90 d, Archive 180 d. Rehydrate standard up to 15 h.",
        "Stored access policies: 5 per container/share/queue/table. User delegation SAS: max 7 days.",
        "App Service slots: Standard 5, Premium 20. Autoscale from Standard. Basic max 3 instances.",
        "Management groups: 6 levels below root. Tags: 50 per resource.",
        "Activity log retention: 90 days. Platform metrics: 93 days. Backup soft delete: 14 days.",
        "Entra deleted users / M365 groups: 30 days to restore.",
        "Bastion subnet: /26 minimum, named AzureBastionSubnet.",
        "Container Apps defaults: min 0, max 10 replicas, 10 concurrent HTTP requests.",
        "Private DNS zone: 1 registration link per VNet; 100 registration links, 1,000 total links per zone."
      ]
    },
    {
      "h": "If you see X, think Y",
      "items": [
        "'Least privilege to assign roles' → Role Based Access Control Administrator (with conditions) or User Access Administrator.",
        "'Tags on RG should apply to resources' → Policy 'Inherit a tag from the resource group' (Modify) + remediation task.",
        "'Existing resources non-compliant must be fixed' → Remediation task (Modify / DeployIfNotExists + managed identity).",
        "'Revoke SAS without affecting other apps' → Stored access policy.",
        "'Access from on-prem to PaaS privately' → Private endpoint (+ DNS).",
        "'Replicate blobs to another account/region selectively' → Object replication (versioning both + change feed source).",
        "'Deploy RGs with a template' → Subscription-scope deployment.",
        "'Remove resources not in template' → Complete mode.",
        "'Scale containers to zero on queue length' → Container Apps with a KEDA queue rule.",
        "'Spoke-to-spoke traffic' → NVA/Firewall in hub + UDRs + allow forwarded traffic (peering isn't transitive).",
        "'Which NSG rule blocks this?' → Network Watcher IP flow verify.",
        "'Monitor latency/packet loss continuously' → Connection monitor.",
        "'Alert when a resource is deleted' → Activity log alert.",
        "'Suppress alerts during maintenance' → Alert processing rule.",
        "'Restore a few files from VM backup' → File recovery.",
        "'DR to another region for VMs' → Site Recovery, vault in target region, test failover first.",
        "'Move VM to another region' → Azure Resource Mover (or ASR).",
        "'Temp disk and cache encryption' → Encryption at host (deallocate, feature registered).",
        "'Same user always hits same backend (L4)' → LB session persistence: Client IP."
      ]
    },
    {
      "h": "Groups & licensing in 60 seconds",
      "items": [
        "Security group = access (Azure RBAC, apps, licenses). Members: users, devices, service principals, groups.",
        "Microsoft 365 group = collaboration (mailbox, SharePoint, Teams). Users only, no nesting, 30-day restore, expiration policy (P1).",
        "Dynamic device rules = security groups only. A rule is either user or device, never both.",
        "Dynamic user groups: P1 per unique member user. Dynamic device groups: no license.",
        "Assigned → Dynamic: non-matching members are removed. No manual members in dynamic groups.",
        "user.objectId -ne null includes guests. Add userType -eq \"Member\". Values are case-insensitive.",
        "Group-based licensing: P1, direct members only (no nesting). Missing usage location → tenant location.",
        "Azure RBAC on groups IS transitive (nested members get the role).",
        "Role-assignable group: set at creation, assigned only, no nesting, P1, Privileged Role Administrator.",
        "Mail-enabled security groups and distribution lists → Exchange/M365 admin center. Synced groups → on-prem."
      ]
    },
    {
      "h": "Exam technique",
      "items": [
        "100 minutes of exam time for about 40–60 questions (roughly 2 minutes each). Case studies come as a separate section, and once you leave a section you can't return.",
        "Yes/No 'Does this solution meet the goal?' series: you can't go back to earlier questions in the series. Judge each on its own. Several solutions in a set can be correct.",
        "Microsoft Learn (learn.microsoft.com only) is available during the exam, but the timer keeps running. Use it for one or two lookups (a limit, a CLI flag), not to learn a concept. Know where things are documented before exam day.",
        "There's no penalty for wrong answers. Never leave anything blank. Flag and move on after 2–3 minutes.",
        "Read the LAST sentence first (what they actually ask), then the requirements. Words like 'minimize cost', 'least administrative effort', and 'least privilege' decide between two technically valid answers.",
        "Passing score: 700 on a 1–1000 scale. It's scaled, not a raw percentage. Aim for 80%+ in practice to have margin.",
        "Watch retirements: Basic LB and Basic public IP (Sept 2025), NSG flow logs (use VNet flow logs), Log Analytics agent (use AMA). Answers built on retired features are usually wrong."
      ]
    },
    {
      "h": "Code tells (CLI, PowerShell, Bicep)",
      "items": [
        "az vm stop = still billed. az vm deallocate / Stop-AzVM (default) = not billed. -StayProvisioned = billed.",
        "PowerShell *-Config / Add-AzVM* cmdlets change local objects. Look for the Set-/Update- line that commits them.",
        "Resize in PS: $vm.HardwareProfile.VmSize = '…' then Update-AzVM. There's no Set-AzVMSize.",
        "New-AzRoleAssignment: -SignInName for users, -ObjectId for groups/SPs. Bicep role assignment name = guid(...).",
        "Bicep locks, role assignments, and diagnostic settings use scope:. Child resources use parent:.",
        "targetScope = 'subscription' → az deployment sub create --location. --mode Complete deletes extras (RG scope only).",
        "Update-AzTag -Operation Merge keeps tags, Replace wipes them. Policy identity needs --location + role, then remediation.",
        "User delegation SAS: --auth-mode login --as-user. Stored policy: --policy-name. Keys: --key key1|key2|primary|secondary.",
        "Peering CLI = one direction per command. Hub --allow-gateway-transit, spoke --use-remote-gateways.",
        "Route: 0.0.0.0/0 --next-hop-type VirtualAppliance --next-hop-ip-address. Plus NIC --ip-forwarding true.",
        "App Service: plan update --sku = up, --number-of-workers = out. --slot-settings = sticky. traffic-routing --distribution staging=20.",
        "Linux plan in Bicep: kind 'linux' + reserved: true. App → serverFarmId.",
        "Backup: az backup (Recovery Services vault) vs az dataprotection (Backup vault). Redundancy before the first protected item."
      ]
    }
  ],
  "cases": [
    {
      "id": "case1",
      "title": "Fabrikam Logistics",
      "tabs": [
        [
          "Overview",
          "Fabrikam Logistics is a freight company with its head office in Antwerp and a warehouse in Liège. Fabrikam has one Azure subscription named <b>Sub-Prod</b>, linked to the Entra ID tenant fabrikam.com, and plans to move more workloads to Azure over the next year."
        ],
        [
          "Existing environment",
          "<ul><li>Entra ID tenant with <b>Entra ID P1</b> licenses for all users. Users are synchronized from on-premises AD DS by Entra Connect.</li><li>Resource groups: <b>RG-Network</b> (VNet-Hub 10.0.0.0/16 in West Europe with a VPN gateway to Antwerp), <b>RG-Apps</b> (VNet-Apps 10.1.0.0/16, peered with VNet-Hub), and <b>RG-Data</b>.</li><li>A storage account <b>fabdata01</b> (StorageV2, LRS) in RG-Data holds shipping documents in a container named <b>docs</b>.</li><li>The web tier runs on 2 VMs (WEB1, WEB2) in VNet-Apps, each with a public IP and no load balancer.</li></ul>"
        ],
        [
          "Requirements",
          "<b>Security</b><ul><li>The web VMs must not have public IP addresses. Admins must RDP to them from the portal.</li><li>fabdata01 must be reachable from the Antwerp office over the VPN using a private IP only.</li><li>The operations team must be able to restart VMs in RG-Apps but not delete them or change their configuration.</li></ul><b>Availability</b><ul><li>The web tier must survive the loss of a single datacenter in West Europe and distribute HTTP traffic across both VMs.</li><li>Shipping documents must survive a regional outage. Documents older than 180 days are rarely read but must be kept 10 years at the lowest cost.</li></ul><b>Governance</b><ul><li>All resources must be tagged with <b>CostCenter</b>. The tag should be inherited from the resource group.</li><li>Minimize administrative effort.</li></ul>"
        ]
      ],
      "qs": [
        {
          "id": "k1_1",
          "t": "nsg",
          "type": "s",
          "q": "How should admins connect to WEB1 and WEB2 after the public IPs are removed?",
          "o": [
            "Deploy Basic Bastion in the peered hub",
            "Deploy Azure Bastion Developer SKU in VNet-Apps",
            "Add an inbound NAT rule on a public load balancer",
            "Deploy Developer Bastion in the hub and enable gateway transit"
          ],
          "a": 0,
          "x": "Bastion in the hub reaches VMs in peered VNets, which needs Basic or higher. Developer doesn't support peered VNets.",
          "learn": "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison"
        },
        {
          "id": "k1_2",
          "t": "stg-access",
          "type": "s",
          "q": "What should you implement for fabdata01 to meet the security requirement?",
          "o": [
            "A service endpoint on the GatewaySubnet",
            "Create a blob private endpoint, link the private DNS zone, forward queries for blob.core.windows.net to an Azure DNS Private Resolver inbound endpoint, and disable public network access",
            "An IP firewall rule for the Antwerp public IP",
            "A user delegation SAS"
          ],
          "a": 1,
          "x": "The VPN carries traffic to the endpoint's private IP. Forward the service's public DNS zone to an Azure resolver with visibility into the linked private zone, then disable the public endpoint.",
          "learn": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns-integration"
        },
        {
          "id": "k1_3",
          "t": "stg-accounts",
          "type": "s",
          "q": "Which redundancy and data management configuration meets the document requirements at the lowest cost?",
          "o": [
            "ZRS + lifecycle rule to Cool",
            "GRS + lifecycle rule to Archive after 180 days",
            "GZRS + lifecycle rule to Archive after 180 days",
            "LRS + object replication"
          ],
          "a": 1,
          "x": "A regional outage needs geo-redundancy. Archive isn't supported on GZRS. GRS + Archive is the cheapest valid option.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
        },
        {
          "id": "k1_4",
          "t": "rbac",
          "type": "s",
          "q": "What should you assign to the operations team for the VM requirement?",
          "o": [
            "Virtual Machine Contributor on RG-Apps",
            "Assign an RG-scoped VM read/restart custom role",
            "Contributor on RG-Apps with a CanNotDelete lock",
            "Assign Virtual Machine Contributor on the group with a CanNotDelete lock"
          ],
          "a": 1,
          "x": "VM Contributor can change configuration. A custom role with only read and restart is least privilege.",
          "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles"
        },
        {
          "id": "k1_5",
          "t": "governance",
          "type": "s",
          "q": "How should you meet the tagging requirement?",
          "o": [
            "Tag each resource manually",
            "Assign tag inheritance and remediate existing resources",
            "Apply a ReadOnly lock to each RG",
            "Assign a required-tag deny policy and trigger a subscription compliance scan"
          ],
          "a": 1,
          "x": "The Modify policy plus remediation automates inheritance with minimal effort.",
          "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/tutorials/govern-tags"
        },
        {
          "id": "k1_6",
          "t": "dnslb",
          "type": "s",
          "q": "Which solution meets the web tier availability requirement?",
          "o": [
            "Put WEB1 and WEB2 in an availability set behind a Basic Load Balancer",
            "Redeploy WEB1 in zone 1 and WEB2 in zone 2 behind a zone-redundant Standard Load Balancer (or Application Gateway)",
            "Put both VMs in zone 1",
            "Use Traffic Manager across two regions"
          ],
          "a": 1,
          "x": "Surviving a datacenter loss = availability zones. Basic LB is retired. The zone must be chosen at creation, so the VMs are redeployed.",
          "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-standard-availability-zones"
        }
      ]
    },
    {
      "id": "case2",
      "title": "Litware Health",
      "tabs": [
        [
          "Overview",
          "Litware Health runs patient-portal applications. It is expanding into North Europe and is standardizing on containers and PaaS services."
        ],
        [
          "Existing environment",
          "<ul><li>Subscription <b>Sub-Litware</b> with management group <b>MG-Litware</b>.</li><li>A web app <b>portal-web</b> runs in an App Service plan <b>Basic B2</b> (Windows) in West Europe.</li><li>Container images are pushed to a <b>Standard</b> Azure Container Registry <b>litwareacr</b>.</li><li>A nightly report generator runs as a container on a VM that is always on.</li><li>An on-premises SQL Server replica is accessed by portal-web through a VPN.</li></ul>"
        ],
        [
          "Requirements",
          "<ul><li>New releases of portal-web must be validated in a staging environment and go live with zero downtime. After each completed swap, the staging slot must retain its staging database connection string.</li><li>portal-web must scale automatically between 2 and 6 instances based on CPU.</li><li>The container registry must serve images from West Europe and North Europe, and be reachable only through private endpoints.</li><li>The nightly report job must run on demand, bill only while it runs, and never restart after it succeeds.</li><li>A new order-processing service must scale out based on the number of messages in an Azure Storage queue and scale down to zero running replicas when the queue is empty.</li></ul>"
        ]
      ],
      "qs": [
        {
          "id": "k2_1",
          "t": "appservice",
          "type": "s",
          "q": "What is the minimum App Service plan tier for portal-web?",
          "o": [
            "Basic B3",
            "Standard S1",
            "Premium P1v3",
            "Isolated I1v2"
          ],
          "a": 1,
          "x": "Slots and autoscale both start at Standard.",
          "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
        },
        {
          "id": "k2_2",
          "t": "appservice",
          "type": "s",
          "q": "After a completed slot swap, how do you ensure the staging slot retains its staging database connection string?",
          "o": [
            "Use swap with preview",
            "Make the connection string slot-specific in both slots",
            "Store the connection string in the staging slot only",
            "Clone the staging configuration into production before each swap"
          ],
          "a": 1,
          "x": "Mark the connection string as a deployment slot setting on both slots. During swap warm-up, App Service applies target-slot settings to source instances. Design separate database access controls if staging must never access production.",
          "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
        },
        {
          "id": "k2_3",
          "t": "containers",
          "type": "s",
          "q": "What must you do with litwareacr?",
          "o": [
            "Keep Standard and add a private endpoint",
            "Use Premium with geo-replication and Private Link",
            "Create a second Standard registry in North Europe",
            "Use two Basic registries with a private DNS zone and replication rules"
          ],
          "a": 1,
          "x": "Geo-replication and private endpoints require Premium.",
          "learn": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus"
        },
        {
          "id": "k2_4",
          "t": "containers",
          "type": "s",
          "q": "Which service should run the nightly report generator?",
          "o": [
            "ACI with OnFailure",
            "ACI with restart policy Always",
            "Container Apps with a continuously running minimum replica",
            "App Service WebJob in Free tier"
          ],
          "a": 0,
          "x": "ACI bills per second while running. OnFailure doesn't restart after a successful exit.",
          "learn": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-restart-policy"
        },
        {
          "id": "k2_5",
          "t": "containers",
          "type": "s",
          "q": "Which service should host the order-processing service?",
          "o": [
            "ACI with a queue listener and OnFailure to provision extra replicas",
            "Container Apps with queue scaling from zero",
            "App Service Standard with autoscale",
            "AKS with a fixed node count"
          ],
          "a": 1,
          "x": "Container Apps scales to zero and on queue length.",
          "learn": "https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
        }
      ]
    },
    {
      "id": "case3",
      "title": "Tailspin Engineering",
      "tabs": [
        [
          "Overview",
          "Tailspin Engineering designs aircraft components. It runs engineering workloads on Azure VMs and keeps project files in Azure Files."
        ],
        [
          "Existing environment",
          "<ul><li>Azure VMs in West Europe: <b>ENG-APP1</b> (Windows, Premium SSD), <b>ENG-DB1</b> (Windows, SQL Server).</li><li>A Recovery Services vault <b>RSV-WE</b> (GRS) in West Europe protects ENG-APP1 with the default policy.</li><li>Azure file share <b>projects</b> in storage account <b>tsfiles</b>, accessed by engineers from Entra-joined laptops with hybrid identities.</li><li>Log Analytics workspace <b>LAW-Ops</b>.</li></ul>"
        ],
        [
          "Requirements",
          "<ul><li>If West Europe is unavailable, ENG-APP1 must run in North Europe within 2 hours with at most 15 minutes of data loss. DR must be tested quarterly without affecting production.</li><li>Engineers must access <b>projects</b> with their own identities. Only the Engineering group can modify files.</li><li>The Ops team must be alerted if ENG-DB1 stops sending heartbeats for 10 minutes, and when any VM in the subscription is deleted.</li><li>Backup job failures must be visible in weekly reports across all vaults.</li></ul>"
        ]
      ],
      "qs": [
        {
          "id": "k3_1",
          "t": "backup",
          "type": "s",
          "q": "What should you implement for the ENG-APP1 DR requirement?",
          "o": [
            "Cross Region Restore from RSV-WE",
            "Azure Site Recovery replication to North Europe with a vault in North Europe; quarterly test failovers",
            "Daily backup with an Enhanced policy",
            "Object replication"
          ],
          "a": 1,
          "x": "Use Site Recovery for replication and test failover to an isolated network. A vault in the target region avoids a dependency on a third region during failover. Validate the recovery objectives with a drill.",
          "learn": "https://learn.microsoft.com/en-us/azure/reliability/reliability-site-recovery"
        },
        {
          "id": "k3_2",
          "t": "stg-access",
          "type": "s",
          "q": "Which identity source should you enable for tsfiles?",
          "o": [
            "Storage account key shared with engineers",
            "Microsoft Entra Kerberos for hybrid identities",
            "Entra Domain Services",
            "Microsoft Entra Domain Services authentication using a newly managed domain"
          ],
          "a": 1,
          "x": "Entra-joined clients with hybrid identities → Entra Kerberos. No DC line of sight needed.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-auth-hybrid-identities-enable"
        },
        {
          "id": "k3_3",
          "t": "stg-access",
          "type": "s",
          "q": "Which role should the Engineering group get at share level?",
          "o": [
            "Storage File Data SMB Share Reader",
            "Storage File Data SMB Share Contributor",
            "Storage File Data SMB Share Elevated Contributor",
            "Storage Blob Data Contributor"
          ],
          "a": 1,
          "x": "SMB Share Contributor allows read/write/delete. NTFS ACLs then refine access.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-ad-ds-assign-permissions"
        },
        {
          "id": "k3_4",
          "t": "monitor",
          "type": "s",
          "q": "How do you meet the heartbeat requirement for ENG-DB1?",
          "o": [
            "Metric alert on Percentage CPU",
            "A scheduled log alert on workspace heartbeat data",
            "A VM availability metric alert scoped to the database resource group",
            "Service health alert"
          ],
          "a": 1,
          "x": "Heartbeats are in Log Analytics when AMA sends data. Use a log search alert.",
          "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/reference/queries/heartbeat"
        },
        {
          "id": "k3_5",
          "t": "monitor",
          "type": "s",
          "q": "How do you meet the VM deletion alert requirement?",
          "o": [
            "A subscription Activity log alert on VM deletion",
            "Log search alert on Perf",
            "Metric alert on VM availability",
            "A resource health alert on each VM for user-initiated unavailability"
          ],
          "a": 0,
          "x": "Activity log alerts cover control-plane delete operations.",
          "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-types"
        },
        {
          "id": "k3_6",
          "t": "backup",
          "type": "s",
          "q": "What is needed for the backup reporting requirement?",
          "o": [
            "Export subscription activity events to LAW-Ops for the Backup reports workbook",
            "Send vault diagnostics to LAW-Ops for Backup reports",
            "A Backup vault",
            "Connection monitor"
          ],
          "a": 1,
          "x": "Backup reports need vault diagnostic data in Log Analytics.",
          "learn": "https://learn.microsoft.com/en-us/azure/backup/configure-reports"
        }
      ]
    },
    {
      "id": "case4",
      "title": "Wingtip Toys",
      "tabs": [
        [
          "Overview",
          "Wingtip Toys is an online retailer with offices in Brussels and Amsterdam. It is migrating its order platform to Azure and wants to reduce administrative effort."
        ],
        [
          "Existing environment",
          "<p><b>Identity.</b> Entra ID tenant wingtiptoys.com, synchronized from AD DS. Licenses: Entra ID P1.</p><div class=\"exhibit\"><table><thead><tr><th>User</th><th>Department</th><th>Office</th><th>Group</th></tr></thead><tbody><tr><td>Ana</td><td>Finance</td><td>Brussels</td><td>FinanceAdmins</td></tr><tr><td>Bram</td><td>IT</td><td>Amsterdam</td><td>ITOps</td></tr><tr><td>Chloé</td><td>IT</td><td>Brussels</td><td>ITOps</td></tr></tbody></table></div><p><b>Azure.</b></p><div class=\"exhibit\"><table><thead><tr><th>Resource</th><th>Type</th><th>Region</th><th>Resource group</th></tr></thead><tbody><tr><td>VNet-Hub</td><td>Virtual network 10.0.0.0/16</td><td>West Europe</td><td>RG-Net</td></tr><tr><td>VNet-Orders</td><td>Virtual network 10.10.0.0/16</td><td>West Europe</td><td>RG-Orders</td></tr><tr><td>stwingtip</td><td>StorageV2, LRS</td><td>West Europe</td><td>RG-Orders</td></tr><tr><td>ASP-Orders</td><td>App Service plan B2 (Linux)</td><td>West Europe</td><td>RG-Orders</td></tr></tbody></table></div><p>VNet-Hub has a VPN gateway to both offices. VNet-Orders isn't peered yet.</p>"
        ],
        [
          "Requirements",
          "<b>Planned changes</b><ul><li>Peer VNet-Orders with VNet-Hub so that Orders VMs reach both offices through the hub gateway.</li><li>Deploy web app <b>orders-web</b> in ASP-Orders with a staging slot and autoscaling (2–8 instances).</li></ul><b>Security and governance</b><ul><li>ITOps must manage all resources in RG-Orders but must not be able to grant access.</li><li>Only Finance must be able to read billing data for the subscription.</li><li>stwingtip must only be reachable from VNet-Orders and the offices, privately.</li><li>All resources must have a <b>CostCenter</b> tag. Untagged deployments must be blocked.</li></ul><b>Data</b><ul><li>Order exports in stwingtip must survive a zone outage and be kept 7 years at minimum cost after 90 days.</li></ul>"
        ]
      ],
      "qs": [
        {
          "id": "k4_1",
          "t": "vnet",
          "type": "h",
          "q": "You need to configure the peering to meet the planned changes. What should you configure?",
          "parts": [
            {
              "l": "On VNet-Hub → VNet-Orders",
              "o": [
                "Allow gateway transit",
                "Use remote gateways",
                "Nothing extra"
              ],
              "a": 0
            },
            {
              "l": "On VNet-Orders → VNet-Hub",
              "o": [
                "Allow gateway transit",
                "Use remote gateways",
                "Nothing extra"
              ],
              "a": 1
            }
          ],
          "x": "Hub offers, spoke uses. The spoke must not have its own gateway.",
          "learn": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-peering-gateway-transit"
        },
        {
          "id": "k4_2",
          "t": "appservice",
          "type": "s",
          "q": "What should you do with ASP-Orders?",
          "o": [
            "Use Basic with manual scale-out to eight instances and a second web app",
            "Use Standard, configure autoscale and add staging",
            "Scale out to 8 instances manually",
            "Create a new Windows plan"
          ],
          "a": 1,
          "x": "Basic has no slots or autoscale. Standard is the minimum.",
          "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
        },
        {
          "id": "k4_3",
          "t": "rbac",
          "type": "h",
          "q": "Which role assignments meet the security requirements with least privilege?",
          "parts": [
            {
              "l": "ITOps on RG-Orders",
              "o": [
                "Contributor",
                "Owner",
                "User Access Administrator"
              ],
              "a": 0
            },
            {
              "l": "FinanceAdmins on the subscription",
              "o": [
                "Billing Reader",
                "Reader",
                "Cost Management Contributor"
              ],
              "a": 0
            }
          ],
          "x": "Contributor manages without granting access. Billing Reader reads billing data only.",
          "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles"
        },
        {
          "id": "k4_4",
          "t": "stg-access",
          "type": "s",
          "q": "How should you secure stwingtip?",
          "o": [
            "Service endpoint on VNet-Orders subnets and an IP rule for the office ranges",
            "Private endpoint in VNet-Orders (or the hub), private DNS forwarding for the offices, and public network access Disabled",
            "SAS tokens for the offices",
            "Firewall rule with the offices' 10.x ranges"
          ],
          "a": 1,
          "x": "Offices arrive over VPN with private IPs. Only a private endpoint serves them privately.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints"
        },
        {
          "id": "k4_5",
          "t": "stg-accounts",
          "type": "s",
          "q": "What must you change for the order exports requirement?",
          "o": [
            "Convert stwingtip to ZRS and use lifecycle to Archive after 90 days",
            "Convert to ZRS and use lifecycle to Cold after 90 days and delete after 7 years",
            "Keep LRS and archive after 90 days",
            "Convert to GZRS and archive after 90 days"
          ],
          "a": 1,
          "x": "Zone outage requires ZRS/GZRS. Archive isn't supported on zone-redundant accounts, so the cheapest supported online tier is Cold. Delete after 7 years (≈2555 days).",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
        },
        {
          "id": "k4_6",
          "t": "governance",
          "type": "s",
          "q": "How should you meet the tagging requirement?",
          "o": [
            "Assign a subscription deny policy requiring CostCenter",
            "Tag the resource groups only",
            "Assign a subscription audit policy and remediate resources missing CostCenter",
            "Policy 'Inherit a tag from the resource group' only"
          ],
          "a": 0,
          "x": "'Blocked' = Deny. Inheritance alone wouldn't block untagged deployments when the RG has no tag.",
          "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/tutorials/govern-tags"
        }
      ]
    },
    {
      "id": "case5",
      "title": "Northwind Health",
      "tabs": [
        [
          "Overview",
          "Northwind Health runs clinical scheduling applications in Azure and must meet strict audit and recovery requirements."
        ],
        [
          "Existing environment",
          "<div class=\"exhibit\"><table><thead><tr><th>VM</th><th>OS</th><th>Region</th><th>Disks</th><th>Backup</th></tr></thead><tbody><tr><td>NW-APP1</td><td>Windows Server 2022 (Trusted Launch)</td><td>West Europe</td><td>Premium SSD</td><td>None</td></tr><tr><td>NW-DB1</td><td>Windows Server 2022 + SQL Server</td><td>West Europe</td><td>Premium SSD v2 (data)</td><td>None</td></tr><tr><td>NW-WEB1</td><td>Ubuntu 22.04</td><td>North Europe</td><td>Standard SSD</td><td>None</td></tr></tbody></table></div><p>Log Analytics workspace LAW-Audit in West Europe. Recovery Services vault RSV-WE in West Europe (GRS, no items protected).</p>"
        ],
        [
          "Requirements",
          "<ul><li>NW-APP1 must be backed up every 4 hours and restorable in North Europe if West Europe is unavailable.</li><li>NW-WEB1 must be backed up daily.</li><li>Ops must receive an SMS if any backup job fails, but not during the Sunday 02:00–04:00 maintenance window.</li><li>All administrative deletions of resources must be retained for 2 years and queryable with KQL.</li><li>Auditors need weekly backup reports across vaults.</li></ul>"
        ]
      ],
      "qs": [
        {
          "id": "k5_1",
          "t": "backup",
          "type": "h",
          "q": "How should you configure backup for NW-APP1?",
          "parts": [
            {
              "l": "Policy type",
              "o": [
                "Enhanced",
                "Standard"
              ],
              "a": 0
            },
            {
              "l": "Vault setting",
              "o": [
                "Enable Cross Region Restore on RSV-WE",
                "Change RSV-WE to LRS",
                "Create a vault in North Europe"
              ],
              "a": 0
            }
          ],
          "x": "A four-hour backup interval needs Enhanced policy. A geo-redundant vault with Cross Region Restore enabled supports recovery in the paired region.",
          "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-enhanced-policy"
        },
        {
          "id": "k5_2",
          "t": "backup",
          "type": "s",
          "q": "Where can you back up NW-WEB1?",
          "o": [
            "The existing Recovery Services vault with cross-region restore enabled",
            "A Recovery Services vault in North Europe",
            "A Backup vault in West Europe",
            "LAW-Audit"
          ],
          "a": 1,
          "x": "VM backup needs a vault in the same region as the VM.",
          "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
        },
        {
          "id": "k5_3",
          "t": "monitor",
          "type": "h",
          "q": "Which components meet the SMS requirement?",
          "parts": [
            {
              "l": "Notification",
              "o": [
                "Action group with SMS",
                "Diagnostic setting",
                "Budget"
              ],
              "a": 0
            },
            {
              "l": "Maintenance window",
              "o": [
                "Alert processing rule (RemoveAllActionGroups, Sunday 02:00–04:00)",
                "Disable the alert rule manually",
                "Resource lock"
              ],
              "a": 0
            }
          ],
          "x": "Built-in Backup alerts → action group, suppressed on a schedule by an alert processing rule.",
          "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
        },
        {
          "id": "k5_4",
          "t": "monitor",
          "type": "s",
          "q": "How do you meet the deletion audit requirement?",
          "o": [
            "Export Activity log to LAW-Audit with two-year retention",
            "Resource locks",
            "Azure Policy Audit effect",
            "Set a two-year retention period on the subscription’s native Activity log"
          ],
          "a": 0,
          "x": "The Activity log keeps 90 days. Route it to Log Analytics (the AzureActivity table) with longer retention.",
          "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/platform/activity-log"
        },
        {
          "id": "k5_5",
          "t": "backup",
          "type": "s",
          "q": "What is required for the auditors' reports?",
          "o": [
            "Route vault diagnostics to the workspace used by Backup reports",
            "Export the vault to CSV",
            "Enable subscription Activity log export and grant readers access to the backup vault",
            "Connection monitor"
          ],
          "a": 0,
          "x": "Backup reports use vault diagnostics data in Log Analytics.",
          "learn": "https://learn.microsoft.com/en-us/azure/backup/configure-reports"
        },
        {
          "id": "k5_6",
          "t": "backup",
          "type": "s",
          "q": "NW-DB1 uses a Premium SSD v2 data disk. Which backup policy type can protect the VM?",
          "o": [
            "Enhanced policy",
            "Standard policy",
            "MARS agent policy",
            "Any policy"
          ],
          "a": 0,
          "x": "VMs with Premium SSD v2 or Ultra disks require the Enhanced policy.",
          "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-enhanced-policy"
        }
      ]
    },
    {
      "id": "case6",
      "title": "Harbor Metering",
      "tabs": [
        [
          "Operations",
          "An analyst must download one month of private meter exports over a VPN. The client already resolves the normal blob hostname to the private endpoint and can connect to TCP 443."
        ],
        [
          "Evidence",
          "The account has public network access disabled. Yesterday the analyst could read the export. Today the same URL returns AuthenticationFailed. Its SAS expires at 08:00 UTC. The request occurred at 08:20 UTC. The analyst has no Azure data role."
        ],
        [
          "Retention",
          "A Hot block blob under readings/final/ was last modified 32 days ago. A second block blob under readings/draft/ was last modified 50 days ago. Both are in container meter. An enabled rule moves base block blobs with prefix meter/readings/final/ to Cool after more than 30 days since modification."
        ]
      ],
      "qs": [
        {
          "id": "k6_1",
          "type": "s",
          "sk": "S2",
          "t": "stg-access",
          "q": "What is the smallest change that restores the analyst’s read while retaining private access?",
          "o": [
            "Enable the storage public endpoint for the VPN gateway.",
            "Issue a fresh read SAS for the export.",
            "Add the analyst to the private DNS zone’s Reader role.",
            "Recreate the endpoint connection and keep the original URL."
          ],
          "a": 1,
          "x": "The network path already works and Azure returned an authentication error. The signature’s expiry preceded the request. A new scoped grant addresses that failure.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
        },
        {
          "id": "k6_2",
          "type": "s",
          "sk": "S16",
          "t": "stg-data",
          "q": "An operator overwrites the final blob immediately before the lifecycle evaluation. Which of the two blobs meets the transition conditions at that evaluation?",
          "o": [
            "The final blob, because its original creation date is retained",
            "Both blobs, because both were created more than 30 days ago",
            "The draft blob, because it has the older modification date",
            "Neither blob"
          ],
          "a": 3,
          "x": "The overwrite resets the final blob’s modification time. The draft blob clears the age threshold but misses the prefix. The rule requires both conditions.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-structure"
        }
      ]
    },
    {
      "id": "saltquay",
      "title": "Saltquay Marine Surveys",
      "tabs": [
        [
          "Environment",
          "Surveyors upload soundings to <b>raw</b> and publish processed charts to <b>charts</b> in one StorageV2 account. A contractor already has network access and signs in with Microsoft Entra ID. The account uses a flat namespace. Yesterday a chart was overwritten with an empty file."
        ],
        [
          "Requirements",
          "Contractors may download published charts only. Editors must recover earlier chart revisions. Raw block blobs can move to a cheaper online tier 45 days after their last modification. A zone outage must leave the account writable without a regional failover."
        ]
      ],
      "qs": [
        {
          "id": "saltquay_1",
          "t": "rbac",
          "type": "s",
          "q": "Which assignment gives the contractor exactly the required data access?",
          "o": [
            "Storage Blob Data Reader on charts",
            "Storage Blob Data Reader on the account",
            "Storage Blob Data Contributor on charts",
            "Reader on the storage account"
          ],
          "a": 0,
          "x": "Container scope isolates the published charts. The data reader role grants blob reads. The management-plane Reader role alone cannot download the data.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access"
        },
        {
          "id": "saltquay_2",
          "t": "stg-data",
          "type": "s",
          "q": "Which feature should editors enable before the next overwrite so they can retrieve the previous chart?",
          "o": [
            "Container soft delete",
            "Blob change feed",
            "Blob versioning",
            "Point-in-time metrics"
          ],
          "a": 2,
          "x": "Versioning retains the prior blob contents on an overwrite. Container soft delete addresses a different event, and the change feed records changes rather than storing a downloadable prior chart.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview"
        },
        {
          "id": "saltquay_3",
          "t": "stg-data",
          "type": "s",
          "q": "Which lifecycle rule meets the raw-data requirement without affecting published charts?",
          "o": [
            "Prefix charts/ · last modification · cool",
            "Prefix raw/ · last modification · cool",
            "Prefix raw/ · last modification · archive",
            "Prefix raw/ · creation time · cool"
          ],
          "a": 1,
          "x": "The prefix selects the raw container. Modification time restarts the clock when a sounding is updated. Cool remains online, while archive requires rehydration.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
        },
        {
          "id": "saltquay_4",
          "t": "stg-accounts",
          "type": "s",
          "q": "Which is the least redundant option listed that meets the zone-outage requirement?",
          "o": [
            "LRS",
            "GRS",
            "RA-GRS",
            "ZRS"
          ],
          "a": 3,
          "x": "ZRS writes synchronously across zones in one region. GRS and RA-GRS use local redundancy in the primary region and require failover to write in the secondary.",
          "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
        }
      ]
    },
    {
      "id": "orchidrail",
      "title": "Orchid Rail Ticketing",
      "tabs": [
        [
          "Environment",
          "Tickets runs on a Standard App Service plan. A staging slot already exists. Both slots use the app setting <b>TicketDb</b>. Production uses a live database, and staging uses a disposable copy. An internal fare API exposes only a private address reachable from subnet <b>Integration</b>."
        ],
        [
          "Requirements",
          "Warm up releases before routing all customers to the new build. Keep each slot bound to its own database. Reach the fare API from Tickets. Add worker instances when the plan's average CPU stays high."
        ]
      ],
      "qs": [
        {
          "id": "orchidrail_1",
          "t": "appservice",
          "type": "s",
          "q": "Staging passed its smoke tests. Which operation promotes its warmed-up build under the production hostname?",
          "o": [
            "Exchange the two slots’ hostnames in DNS",
            "Swap staging with production",
            "Clone production into the staging slot",
            "Set the staging traffic percentage to 10"
          ],
          "a": 1,
          "x": "A slot swap promotes the staged application to production after warm-up. A 10 percent traffic allocation leaves most customers on the old build.",
          "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
        },
        {
          "id": "orchidrail_2",
          "t": "appservice",
          "type": "s",
          "q": "What should the release engineer do with TicketDb before promoting the build?",
          "o": [
            "Make both values reference the live database",
            "Copy the staging value into production",
            "Store TicketDb as an ordinary setting in both slots",
            "Mark TicketDb as a deployment slot setting"
          ],
          "a": 3,
          "x": "A slot-specific setting stays with its slot during swaps. Production and staging can therefore keep different values under the same setting name.",
          "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
        },
        {
          "id": "orchidrail_3",
          "t": "appservice",
          "type": "s",
          "q": "Which change gives Tickets an outbound path to the fare API?",
          "o": [
            "Integrate Tickets with the Integration subnet",
            "Create a private endpoint for inbound Tickets traffic",
            "Add the API subnet to Tickets access restrictions",
            "Bind the API hostname to the production slot"
          ],
          "a": 0,
          "x": "App Service virtual network integration provides outbound connectivity into the VNet. A private endpoint on Tickets addresses inbound access to the app.",
          "learn": "https://learn.microsoft.com/en-us/azure/app-service/overview-vnet-integration"
        },
        {
          "id": "orchidrail_4",
          "t": "appservice",
          "type": "s",
          "q": "Which configuration meets the sustained-load requirement?",
          "o": [
            "Raise the plan SKU on a weekly schedule",
            "Add a CPU metric alert that emails support",
            "Configure plan autoscale with a CPU scale-out rule",
            "Set a fixed worker count on the staging slot"
          ],
          "a": 2,
          "x": "Metric-based autoscale on the plan can add workers after average CPU exceeds a threshold for a specified interval. An alert alone sends a notification.",
          "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-get-started"
        }
      ]
    },
    {
      "id": "embermill",
      "title": "Embermill Packaging",
      "tabs": [
        [
          "Environment",
          "A scanner VM at <b>10.8.1.4</b> sends TCP 443 to a label server at <b>10.8.2.7</b>. Its outbound rules permit the connection. The server subnet NSG allows this flow at priority 200. The server NIC NSG denies it at 180 and allows it at 300. The application listens on 443."
        ],
        [
          "Requirements",
          "Allow just the scanner’s connection without removing the existing denies. Inspect both incoming rule sets together. Monitor reachability from the scanner over time. Later, expose two label servers behind one private front-end IP."
        ]
      ],
      "qs": [
        {
          "id": "embermill_1",
          "t": "nsg",
          "type": "s",
          "q": "Which additional inbound allow rule fixes the current failure with the narrowest scope?",
          "o": [
            "Subnet NSG · priority 150 · scanner /32 to TCP 443",
            "NIC NSG · priority 250 · scanner /32 to TCP 443",
            "NIC NSG · priority 150 · scanner /32 to TCP 443",
            "NIC NSG · priority 150 · scanner subnet to TCP 443"
          ],
          "a": 2,
          "x": "Both NSGs must allow the packet. The NIC deny wins over its priority-300 allow. Priority 150 takes precedence, and a /32 selects one source host.",
          "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works"
        },
        {
          "id": "embermill_2",
          "t": "nsg",
          "type": "s",
          "q": "Which view shows the rules applied by both NSGs to the label server?",
          "o": [
            "NIC effective security rules",
            "Subnet effective routes",
            "VM connection troubleshoot results",
            "NIC effective routes"
          ],
          "a": 0,
          "x": "The NIC’s effective security rules combine rules from its NIC and subnet NSGs. Routes describe forwarding decisions.",
          "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/diagnose-network-traffic-filter-problem"
        },
        {
          "id": "embermill_3",
          "t": "monitor",
          "type": "s",
          "q": "Which Network Watcher configuration records recurring tests of the actual scanner-to-server connection?",
          "o": [
            "An IP flow verify check on TCP 443",
            "A next hop check for 10.8.2.7",
            "A connection troubleshoot run to port 443",
            "A Connection Monitor TCP test to port 443"
          ],
          "a": 3,
          "x": "Connection Monitor repeatedly tests the specified endpoints and protocol. Connection troubleshoot is an on-demand diagnostic.",
          "learn": "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview"
        },
        {
          "id": "embermill_4",
          "t": "dnslb",
          "type": "s",
          "q": "Which frontend and backend pairing satisfies the two-server requirement?",
          "o": [
            "Public Standard Load Balancer · both server NICs",
            "Internal Standard Load Balancer · both server NICs",
            "Internal Standard Load Balancer · scanner NIC",
            "Public Standard Load Balancer · scanner NIC"
          ],
          "a": 1,
          "x": "An internal frontend supplies the private service address. The two label servers are the destinations and belong in the backend pool.",
          "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview"
        }
      ]
    },
    {
      "id": "birchkiln",
      "title": "Birchkiln Materials",
      "tabs": [
        [
          "Environment",
          "The PlantOps group has Contributor on <b>RG-Kiln</b>. KilnVM and an unrelated conveyor VM share the group. KilnVM has a <b>CanNotDelete</b> lock. A change manager with Owner access maintains governance. A finance team tracks actual spend."
        ],
        [
          "Requirements",
          "PlantOps must resize KilnVM but deletion must stay blocked. One auditor needs read access only to KilnVM. Notify finance at 80 percent of the group's monthly cost target. Future storage account deployments outside approved regions must fail."
        ]
      ],
      "qs": [
        {
          "id": "birchkiln_1",
          "t": "governance",
          "type": "s",
          "q": "What must the change manager do to the lock before PlantOps resizes KilnVM to a supported size?",
          "o": [
            "Replace it with a ReadOnly lock",
            "Remove it from the VM temporarily",
            "Move it to the OS disk temporarily",
            "Leave the CanNotDelete lock in place"
          ],
          "a": 3,
          "x": "CanNotDelete permits updates, including a supported VM resize. ReadOnly would prevent the update.",
          "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
        },
        {
          "id": "birchkiln_2",
          "t": "rbac",
          "type": "s",
          "q": "Which assignment gives the auditor the required visibility with the narrowest scope?",
          "o": [
            "Reader at RG-Kiln",
            "Reader at KilnVM",
            "Contributor at KilnVM",
            "Monitoring Contributor at RG-Kiln"
          ],
          "a": 1,
          "x": "Reader at VM scope grants management-plane read access to that VM. A resource-group assignment extends to the unrelated conveyor VM.",
          "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview"
        },
        {
          "id": "birchkiln_3",
          "t": "governance",
          "type": "s",
          "q": "Which configuration matches finance’s trigger?",
          "o": [
            "Subscription budget · forecasted cost · 80%",
            "RG-Kiln budget · forecasted cost · 80%",
            "RG-Kiln budget · actual cost · 80%",
            "Subscription budget · actual cost · 100%"
          ],
          "a": 2,
          "x": "The requirement specifies actual spend and a resource-group target. A monthly budget at that scope can notify finance at the selected threshold.",
          "learn": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
        },
        {
          "id": "birchkiln_4",
          "t": "governance",
          "type": "s",
          "q": "A policy already matches storage accounts outside the approved regions. Which effect meets the deployment requirement?",
          "o": [
            "Deny",
            "Audit",
            "Append",
            "AuditIfNotExists"
          ],
          "a": 0,
          "x": "Deny rejects a matching create request. Audit records noncompliance while permitting deployment.",
          "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny"
        }
      ]
    },
    {
      "id": "alderfilm",
      "title": "Alderfilm Restoration",
      "tabs": [
        [
          "Environment",
          "Render workers are disposable Azure VMs in a scale set. Overnight jobs must keep running if one availability zone fails. Two standalone catalog VMs hold persistent data. A Recovery Services vault already protects them. One catalog VM lost a single manifest file; the rest of the VM is healthy."
        ],
        [
          "Requirements",
          "Spread render workers across failure locations within one region. Increase worker count when queue demand rises, without changing individual VM sizes. Recover the manifest with minimal disruption. Rehearse regional recovery of the replicated catalog VMs while production stays online."
        ]
      ],
      "qs": [
        {
          "id": "alderfilm_1",
          "t": "vmss",
          "type": "s",
          "q": "Which scale-set placement meets the render availability requirement?",
          "o": [
            "One availability set across update domains",
            "Several workers pinned to one availability zone",
            "A scale set spanning multiple availability zones",
            "A proximity placement group for all workers"
          ],
          "a": 2,
          "x": "Spreading workers across zones limits the effect of losing one zone, assuming enough surviving capacity. Update domains govern planned updates.",
          "learn": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-use-availability-zones"
        },
        {
          "id": "alderfilm_2",
          "t": "vmss",
          "type": "s",
          "q": "The queue metric has crossed the high-water mark. Which scale action should the rule take?",
          "o": [
            "Increase the instance count",
            "Increase the worker VM size",
            "Increase the data disk tier",
            "Increase the minimum CPU threshold"
          ],
          "a": 0,
          "x": "Scaling out adds workers to process more jobs concurrently. Changing the VM size scales vertically and does not satisfy the stated constraint.",
          "learn": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview"
        },
        {
          "id": "alderfilm_3",
          "t": "backup",
          "type": "s",
          "q": "The affected VM supports Azure Backup file recovery. How should the operator recover the manifest?",
          "o": [
            "Replace the catalog VM’s OS disk from backup",
            "Fail over both catalog VMs to the paired region",
            "Restore the full VM over the existing catalog VM",
            "Mount the recovery point and copy the file"
          ],
          "a": 3,
          "x": "File recovery exposes files from a VM recovery point so the operator can copy the manifest without rolling back the rest of the VM.",
          "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm"
        },
        {
          "id": "alderfilm_4",
          "t": "backup",
          "type": "s",
          "q": "Which Site Recovery operation satisfies the rehearsal requirement?",
          "o": [
            "Planned failover into the production network",
            "Test failover into an isolated virtual network",
            "Unplanned failover into the production network",
            "Reprotect the VMs in the recovery region"
          ],
          "a": 1,
          "x": "Test failover starts recovery copies without interrupting replication or production. An isolated VNet prevents the test copies from interfering with live systems.",
          "learn": "https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-test-failover-to-azure"
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "i01",
      "t": "entra",
      "type": "s",
      "q": "You need all users whose <b>department</b> attribute is 'Finance' to automatically get access to a finance app. Users change departments often. Your tenant has Entra ID Free. What must you do first?",
      "o": [
        "Create a Microsoft 365 group with assigned membership",
        "License dynamic membership and use a department rule",
        "Create an administrative unit for Finance",
        "Use an assigned security group and set department on the group"
      ],
      "a": 1,
      "x": "Automatic membership based on attributes = dynamic group, which requires Entra ID P1 (or P2). Assigned groups are manual. Administrative units scope administration, not membership.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "i02",
      "t": "entra",
      "type": "s",
      "q": "You try to assign a Microsoft 365 license to User1 and the assignment fails. Other users were licensed successfully. What is the most likely cause?",
      "o": [
        "User1 isn't a member of any group",
        "User1's Usage location isn't set",
        "User1 is a guest user",
        "The license must be assigned through PowerShell"
      ],
      "a": 1,
      "x": "A license can't be assigned until the user has a Usage location, because service availability varies by country.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users"
    },
    {
      "id": "i03",
      "t": "entra",
      "type": "m",
      "q": "You create a <b>dynamic device</b> group rule. Which statements are true? <i>Select two.</i>",
      "o": [
        "The group type must be Security",
        "The group can be a Microsoft 365 group",
        "Membership changes are made by updating the rule or device attributes",
        "A device rule can also include user objects"
      ],
      "a": [
        0,
        2
      ],
      "x": "Device membership rules apply to security groups. A rule evaluates device attributes automatically. Dynamic device members do not each need a P1 license.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "i04",
      "t": "entra",
      "type": "s",
      "q": "Your company wants to pilot SSPR with the members of group <b>SSPR-Pilot</b> only. What should you set in Password reset → Properties?",
      "o": [
        "Self service password reset enabled: All",
        "Self service password reset enabled: Selected, and select SSPR-Pilot",
        "Self service password reset enabled: None, and assign the Password Administrator role to SSPR-Pilot",
        "Create a Conditional Access policy for SSPR-Pilot"
      ],
      "a": 1,
      "x": "Selected scopes SSPR to one group (nested members are included). None disables it for users. The admin role is unrelated.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr"
    },
    {
      "id": "i05",
      "t": "entra",
      "type": "s",
      "q": "Cloud-only users need SSPR. Your organization has only Entra ID Free and no Microsoft 365 business licenses. What is the minimum you must acquire?",
      "o": [
        "Nothing, SSPR is included in Free",
        "Entra ID P1 (or M365 Business Standard/Premium)",
        "Entra ID P2",
        "Microsoft Intune"
      ],
      "a": 1,
      "x": "SSPR (reset) for cloud-only users needs M365 Business Standard or higher, or Entra ID P1/P2. P2 works but isn't the minimum.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-licensing"
    },
    {
      "id": "i06",
      "t": "entra",
      "type": "s",
      "q": "Users synchronized from on-prem AD via Entra Connect must reset their password through SSPR and have it written back to AD. Which license satisfies this?",
      "o": [
        "Entra ID Free",
        "Microsoft 365 Business Standard",
        "Entra ID P1",
        "Microsoft 365 Basic"
      ],
      "a": 2,
      "x": "Password writeback requires Entra ID P1/P2 or Microsoft 365 Business Premium. Business Standard only covers cloud-only reset.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-licensing"
    },
    {
      "id": "i07",
      "t": "entra",
      "type": "s",
      "q": "A cloud security group in a public-cloud Entra tenant with security-group soft delete available was deleted yesterday. How can its owner recover it?",
      "o": [
        "Restore it from Deleted groups within 30 days",
        "Restore it from the Recycle Bin in the Azure portal",
        "Recreate it; deleted security groups aren't recoverable",
        "Run Restore-AzADGroup"
      ],
      "a": 0,
      "x": "Find the group under Deleted groups and restore it during the 30-day retention window. Microsoft documents public-cloud security-group restoration alongside Microsoft 365 group restoration.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-restore-deleted"
    },
    {
      "id": "i08",
      "t": "entra",
      "type": "s",
      "q": "A partner's employee needs to access an Azure resource in your subscription using their own corporate account. What should you do?",
      "o": [
        "Create a new member user in your tenant and share the password",
        "Invite the user as a guest (B2B) and assign an Azure RBAC role",
        "Create a service principal for the user",
        "Add the partner's tenant as a management group"
      ],
      "a": 1,
      "x": "B2B guest invitation lets external users sign in with their own identity. Guests can receive Azure RBAC role assignments like any principal.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/external-id/add-users-administrator"
    },
    {
      "id": "i09",
      "t": "entra",
      "type": "s",
      "q": "You need to change the display name of User5, who is synchronized from on-premises Active Directory. What should you do?",
      "o": [
        "Edit the user in the Entra admin center",
        "Edit the display name in on-premises AD",
        "Use Set-MgUser in Microsoft Graph PowerShell",
        "Change the Entra display name and trigger a delta synchronization"
      ],
      "a": 1,
      "x": "For synced users, on-premises AD is the source of authority. Attribute changes must be made there.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-whatis"
    },
    {
      "id": "i10",
      "t": "entra",
      "type": "s",
      "q": "You need to add 500 external users as guests using a CSV file with the least effort. What should you use?",
      "o": [
        "Bulk create in Users",
        "Bulk invite in Users",
        "Entra Connect",
        "Azure AD B2C"
      ],
      "a": 1,
      "x": "Users → Bulk operations → Bulk invite takes a CSV of email addresses and redirect URL for B2B guests. Bulk create creates member users.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/external-id/tutorial-bulk-invite"
    },
    {
      "id": "i11",
      "t": "entra",
      "type": "s",
      "q": "The helpdesk team must reset passwords only for users in the Brussels office, not for the whole tenant. What should you configure?",
      "o": [
        "A dynamic group and the Helpdesk Administrator role at tenant scope",
        "Scope Helpdesk Administrator to a Brussels administrative unit",
        "A management group for Brussels",
        "Assign Password Administrator tenant-wide to a group owned by the Brussels helpdesk"
      ],
      "a": 1,
      "x": "Administrative units restrict the scope of Entra directory roles to a subset of users/groups/devices. Management groups and RBAC are for Azure resources.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/administrative-units"
    },
    {
      "id": "i12",
      "t": "entra",
      "type": "s",
      "q": "Who can invite guests if External collaboration settings are left at default?",
      "o": [
        "Only member users and guests explicitly granted Guest Inviter",
        "All users, including guests",
        "Only users with the Guest Inviter role",
        "Nobody until B2B is enabled"
      ],
      "a": 1,
      "x": "By default, anyone in the organization can invite guests, including guests and non-admins. You can restrict it to admins and users in the Guest Inviter role, members only, or nobody.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure"
    },
    {
      "id": "i13",
      "t": "rbac",
      "type": "s",
      "q": "User1 has <b>Contributor</b> on resource group RG1. User1 needs to grant a colleague Reader access on RG1. What happens?",
      "o": [
        "It succeeds, because Contributor includes access management",
        "Denied: Contributor lacks role assignment write access",
        "Allowed: Reader grants fewer privileges than Contributor already holds",
        "It fails, because only Global Administrators can assign roles"
      ],
      "a": 1,
      "x": "Contributor has NotActions for Microsoft.Authorization write/delete, so it can't create role assignments. You need Owner, User Access Administrator, or Role Based Access Control Administrator.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/privileged"
    },
    {
      "id": "i14",
      "t": "rbac",
      "type": "s",
      "q": "You want a team lead to assign the <b>Virtual Machine Contributor</b> role to others in RG-App, and nothing else. They must not manage resources. What is the least-privilege solution?",
      "o": [
        "User Access Administrator on RG-App with a policy limiting allowed resource types",
        "User Access Administrator on RG-App",
        "Conditional RBAC Administrator on RG-App",
        "Contributor on RG-App"
      ],
      "a": 2,
      "x": "RBAC Administrator can only manage role assignments, and a condition can restrict which roles and principal types can be assigned. User Access Administrator could assign any role, including Owner.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/delegate-role-assignments-overview"
    },
    {
      "id": "i15",
      "t": "rbac",
      "type": "s",
      "q": "User2 has Reader at the subscription level and Contributor on RG2. What access does User2 have on a VM in RG2?",
      "o": [
        "Reader: the most restrictive role wins",
        "Contributor: permissions are additive",
        "No access: the assignments conflict",
        "Owner: the combined roles escalate"
      ],
      "a": 1,
      "x": "Azure RBAC is additive. The effective permissions are the union of all assignments that apply at that scope, including inherited ones. Only deny assignments subtract.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview"
    },
    {
      "id": "i16",
      "t": "rbac",
      "type": "s",
      "q": "A user is <b>Owner</b> of a storage account. In the portal, they switch the authentication method to 'Microsoft Entra user account' to browse blobs and get an authorization error. Why?",
      "o": [
        "Owner grants management access only",
        "The storage account firewall blocks them",
        "Owners can only use key authentication",
        "The account requires a user delegation SAS for every Entra-authenticated request"
      ],
      "a": 0,
      "x": "Owner/Contributor are control plane roles. Blob data access with Entra auth needs a DataActions role such as Storage Blob Data Reader/Contributor/Owner.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access"
    },
    {
      "id": "i17",
      "t": "rbac",
      "type": "s",
      "q": "A custom role has <code>Actions: [\"Microsoft.Compute/virtualMachines/*\"]</code> and <code>NotActions: [\"Microsoft.Compute/virtualMachines/delete\"]</code>. Another role assigned to the same user grants <code>Microsoft.Compute/virtualMachines/delete</code>. Can the user delete a VM?",
      "o": [
        "No, the exclusion propagates to all assignments at that resource",
        "Yes, the second role grants delete",
        "No: custom roles take precedence over built-in roles",
        "Only if both roles are at the same scope"
      ],
      "a": 1,
      "x": "NotActions removes permissions from that role definition only. If another role grants the action, the user has it. Only deny assignments block.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions"
    },
    {
      "id": "i18",
      "t": "rbac",
      "type": "s",
      "q": "A web app must read secrets from Key Vault without storing credentials. The identity should be deleted automatically when the app is deleted. What should you use?",
      "o": [
        "A user-assigned managed identity",
        "A system-assigned managed identity",
        "A service principal with a client secret",
        "The app's publishing profile"
      ],
      "a": 1,
      "x": "A system-assigned managed identity is tied to the resource's lifecycle and is deleted with it. User-assigned identities are standalone and can be shared.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview"
    },
    {
      "id": "i19",
      "t": "rbac",
      "type": "s",
      "q": "Five VMs in different resource groups must use the same identity to access a storage account. You want to manage one identity and one role assignment. What should you use?",
      "o": [
        "System-assigned managed identity on each VM",
        "Share one user-assigned identity",
        "Grant each system-assigned identity the same role on the account",
        "The storage account key in each VM"
      ],
      "a": 1,
      "x": "A user-assigned identity can be attached to multiple resources, so one role assignment covers all of them.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview"
    },
    {
      "id": "i20",
      "t": "rbac",
      "type": "s",
      "q": "Users must sign in to a Linux VM with their Entra ID credentials and have <b>sudo</b> rights. Which role should you assign?",
      "o": [
        "Virtual Machine Contributor",
        "Virtual Machine Administrator Login",
        "Virtual Machine User Login",
        "Virtual Machine Contributor scoped to the individual Linux VM"
      ],
      "a": 1,
      "x": "Virtual Machine Administrator Login gives admin/sudo sign-in rights when the Entra login extension is used. User Login gives a standard user. VM Contributor has no OS login rights at all.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/devices/howto-vm-sign-in-azure-ad-linux"
    },
    {
      "id": "i21",
      "t": "rbac",
      "type": "s",
      "q": "You need to see every role assignment that affects User3 on RG5, including inherited assignments. What is the fastest way?",
      "o": [
        "Activity log of RG5",
        "RG5 → IAM → Check access for User3",
        "Entra ID → User3 → Assigned roles",
        "Subscription → IAM → list direct assignments for User3"
      ],
      "a": 1,
      "x": "Check access on the IAM blade shows the effective role assignments (direct, group, and inherited) for a principal at that scope. Entra 'Assigned roles' shows directory roles.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/check-access"
    },
    {
      "id": "i22",
      "t": "rbac",
      "type": "s",
      "q": "A Global Administrator can't see any subscriptions in the Azure portal. What is the quickest way for them to regain access to all subscriptions?",
      "o": [
        "Assign themselves Owner in each subscription",
        "Elevate access at the tenant root",
        "Activate Global Administrator again at each subscription scope",
        "Add themselves to the Global Reader role"
      ],
      "a": 1,
      "x": "Elevating access gives the Global Admin User Access Administrator at the root scope (/). From there they can assign themselves roles. Remove the elevation afterwards.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/elevate-access-global-admin"
    },
    {
      "id": "i23",
      "t": "rbac",
      "type": "s",
      "q": "You create a custom role and want it usable in two subscriptions. Where do you set this?",
      "o": [
        "Actions",
        "AssignableScopes",
        "DataActions",
        "Description"
      ],
      "a": 1,
      "x": "AssignableScopes lists the scopes (management group, subscriptions, RGs) where the role can be assigned.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles"
    },
    {
      "id": "i24",
      "t": "governance",
      "type": "s",
      "q": "The resource group RG-Web has the tag <b>CostCenter=4711</b>. New resources in RG-Web don't have the tag. What should you do so resources get the RG's tag automatically?",
      "o": [
        "Enable tag inheritance on the resource group",
        "Assign a Modify policy to inherit the tag",
        "Set a default tag value on the subscription and wait for inheritance",
        "Create an Azure budget with a tag filter"
      ],
      "a": 1,
      "x": "Tags aren't inherited. A Modify policy adds the tag on create/update, and a remediation task fixes existing resources. Cost Management has a separate billing-only tag inheritance setting, but that doesn't tag the resources themselves.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/tutorials/govern-tags"
    },
    {
      "id": "i25",
      "t": "governance",
      "type": "s",
      "q": "You assign a <b>Deny</b> policy 'Allowed locations: West Europe' to a subscription that already has 10 VMs in North Europe. What happens to those VMs?",
      "o": [
        "Running and compliant until the next configuration change",
        "They are moved to West Europe",
        "Running and noncompliant",
        "They are stopped"
      ],
      "a": 2,
      "x": "Deny only affects create/update requests. Existing resources are evaluated and reported as non-compliant, but not changed.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny"
    },
    {
      "id": "i26",
      "t": "governance",
      "type": "s",
      "q": "You assign a policy with the <b>DeployIfNotExists</b> effect that deploys diagnostic settings. Existing resources are still missing the settings. What must you do?",
      "o": [
        "Reassign the policy with the Deny effect",
        "Start a remediation task",
        "Wait 24 hours; it deploys automatically",
        "Trigger a compliance scan and wait for existing settings to deploy"
      ],
      "a": 1,
      "x": "DINE and Modify act automatically only on new or updated resources. Existing resources need a remediation task, which uses the assignment's managed identity.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/how-to/remediate-resources"
    },
    {
      "id": "i27",
      "t": "governance",
      "type": "s",
      "q": "Only the resource group object must be located in West Europe. Which built-in policy enforces that rule independently of where its child resources run?",
      "o": [
        "Allowed locations",
        "Allowed locations for resource groups",
        "Allowed resource types",
        "Not allowed resource types"
      ],
      "a": 1,
      "x": "'Allowed locations for resource groups' targets the RG object only. 'Allowed locations' targets resources (and excludes RGs).",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/samples/built-in-policies"
    },
    {
      "id": "i28",
      "t": "governance",
      "type": "s",
      "q": "A storage account has a <b>ReadOnly</b> lock. A developer who is Contributor tries to open a container in the portal using access keys and gets an error. Why?",
      "o": [
        "ReadOnly locks block all data plane reads",
        "The lock blocks the List Keys operation",
        "Portal blob browsing requires write access to the container metadata",
        "The lock encrypted the account"
      ],
      "a": 1,
      "x": "ReadOnly blocks management write operations, and listKeys is a POST. With key auth, the portal can't retrieve keys. Entra auth with a data role would still work.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
    },
    {
      "id": "i29",
      "t": "governance",
      "type": "s",
      "q": "An Owner of RG1 tries to delete a VM in RG1 and fails. RG1 has a <b>CanNotDelete</b> lock. What should the Owner do?",
      "o": [
        "Nothing; Owners can't delete locked resources, ever",
        "Remove the RG lock, delete the VM, restore the lock",
        "Remove the inherited lock on the VM alone and leave its parent lock in place",
        "Move the VM to another RG and delete it there"
      ],
      "a": 1,
      "x": "Locks apply to all users, including Owners. Owner can remove the lock (Microsoft.Authorization/locks/delete), delete the VM, then reapply the lock.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
    },
    {
      "id": "i30",
      "t": "governance",
      "type": "m",
      "q": "Which operations are blocked by a <b>ReadOnly</b> lock on a resource group? <i>Select three.</i>",
      "o": [
        "Starting a VM in the RG",
        "Viewing the VM's properties",
        "Adding a new resource to the RG",
        "Scaling an App Service plan in the RG",
        "Reading blob data with a SAS token"
      ],
      "a": [
        0,
        2,
        3
      ],
      "x": "ReadOnly blocks management write/action operations: VM start/stop, creating resources, and scaling. Reads and data plane access with an existing SAS aren't blocked.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
    },
    {
      "id": "i31",
      "t": "governance",
      "type": "s",
      "q": "You need to apply the same policies and RBAC to 12 subscriptions and any subscription added in the future for the EU business unit. What should you use?",
      "o": [
        "A subscription-level initiative copied to each current EU subscription",
        "An EU management group",
        "Tags on each subscription",
        "An Azure Blueprint per subscription"
      ],
      "a": 1,
      "x": "Assign policy and RBAC at the management group, and all child subscriptions (current and future) inherit them.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"
    },
    {
      "id": "i32",
      "t": "governance",
      "type": "s",
      "q": "How many levels of management groups can you create below the root management group?",
      "o": [
        "3",
        "6",
        "10",
        "Unlimited"
      ],
      "a": 1,
      "x": "The hierarchy supports six levels of depth, not counting the root level or the subscription level.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"
    },
    {
      "id": "i33",
      "t": "governance",
      "type": "s",
      "q": "You move a VM from RG-A to RG-B in the same subscription. Which statement is true?",
      "o": [
        "The VM moves to RG-B's region",
        "Same region, new resource ID",
        "Same region and resource ID, new resource group property",
        "The VM must be deallocated first"
      ],
      "a": 1,
      "x": "Moving a resource between RGs doesn't change its region. The resource ID contains the RG name, so it changes. Scripts and references must be updated.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription"
    },
    {
      "id": "i34",
      "t": "governance",
      "type": "s",
      "q": "You need an email when forecasted spend in subscription Sub1 will exceed €5,000 this month, and you want VMs shut down automatically when actual spend reaches 100%. What should you configure?",
      "o": [
        "An Azure Advisor alert",
        "A forecast email and an actual-cost budget action group",
        "A forecast-triggered shutdown action group and an actual-cost email at the same threshold",
        "A Deny policy on VM SKUs"
      ],
      "a": 1,
      "x": "Budgets can alert on actual or forecasted cost. They never stop resources themselves, but an action group can call a runbook or Logic App that does.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
    },
    {
      "id": "i35",
      "t": "governance",
      "type": "s",
      "q": "Where do you find recommendations to right-size or shut down underutilized VMs?",
      "o": [
        "Azure Advisor – Cost",
        "Azure Policy compliance",
        "Service Health",
        "Network Watcher"
      ],
      "a": 0,
      "x": "Advisor's Cost category flags low-utilization VMs, reservation opportunities, and idle resources.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/advisor/advisor-cost-recommendations"
    },
    {
      "id": "i36",
      "t": "governance",
      "type": "s",
      "q": "You transfer subscription Sub2 to a different Entra ID tenant. What happens to existing Azure RBAC role assignments?",
      "o": [
        "They are kept and mapped to the new tenant",
        "Recreate the role assignments",
        "Reassign only the roles that reference tenant-local custom definitions",
        "They are paused until the transfer completes"
      ],
      "a": 1,
      "x": "Azure RBAC role assignments from the original directory are permanently deleted during the transfer. Capture the assignments beforehand and recreate the required grants with identities in the destination directory.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/transfer-subscription"
    },
    {
      "id": "i37",
      "t": "governance",
      "type": "s",
      "q": "Some resources must be temporarily excluded from a policy because of an approved business waiver that expires in 60 days. What should you use?",
      "o": [
        "A time-limited Waiver exemption",
        "An assignment exclusion with a scheduled expiry in the policy definition",
        "Change the effect to Disabled",
        "Move the resources to another subscription"
      ],
      "a": 0,
      "x": "Exemptions (Waiver or Mitigated) exclude specific resources or scopes, can expire, and are reported separately in compliance.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/exemption-structure"
    },
    {
      "id": "i38",
      "t": "governance",
      "type": "s",
      "q": "You group 15 policy definitions for ISO compliance and want to assign them as one unit. What do you create?",
      "o": [
        "A management group",
        "A policy initiative",
        "A blueprint artifact",
        "A management group containing the policy assignments"
      ],
      "a": 1,
      "x": "An initiative groups policy definitions so you can assign, parameterize, and track compliance as one unit.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/initiative-definition-structure"
    },
    {
      "id": "i39",
      "t": "governance",
      "type": "s",
      "q": "You want to request a compliance evaluation for RG9 before the next scheduled policy scan. Which command starts it?",
      "o": [
        "az policy state trigger-scan --resource-group RG9",
        "az policy assignment update",
        "Restart the resources",
        "Nothing; you must wait for the 7-day cycle"
      ],
      "a": 0,
      "x": "The command requests an on-demand evaluation. Compliance results appear after evaluation finishes.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/how-to/get-compliance-data"
    },
    {
      "id": "i40",
      "t": "governance",
      "type": "h",
      "q": "Match each requirement to the policy effect you would use.",
      "parts": [
        {
          "l": "Block creation of public IP addresses",
          "o": [
            "Deny",
            "Audit",
            "Modify",
            "DeployIfNotExists"
          ],
          "a": 0
        },
        {
          "l": "Add a missing 'Env' tag to existing resources",
          "o": [
            "Deny",
            "Audit",
            "Modify",
            "AuditIfNotExists"
          ],
          "a": 2
        },
        {
          "l": "Deploy the Azure Monitor Agent to VMs that lack it",
          "o": [
            "Append",
            "Audit",
            "Modify",
            "DeployIfNotExists"
          ],
          "a": 3
        },
        {
          "l": "Report storage accounts without HTTPS-only, without blocking",
          "o": [
            "Deny",
            "Audit",
            "Modify",
            "Disabled"
          ],
          "a": 1
        }
      ],
      "x": "Deny blocks. Modify changes tags/properties (plus remediation for existing resources). DeployIfNotExists deploys related resources. Audit only reports.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-basics"
    },
    {
      "id": "i41",
      "t": "rbac",
      "type": "h",
      "q": "User1 is assigned roles as shown: <b>Reader</b> on management group MG1; <b>Contributor</b> on subscription Sub1 (child of MG1); <b>Owner</b> on resource group RG1 in Sub1. Select User1's effective role at each scope.",
      "parts": [
        {
          "l": "Sub1",
          "o": [
            "Reader",
            "Contributor",
            "Owner"
          ],
          "a": 1
        },
        {
          "l": "RG1",
          "o": [
            "Reader",
            "Contributor",
            "Owner"
          ],
          "a": 2
        },
        {
          "l": "RG2 (in Sub1)",
          "o": [
            "Reader",
            "Contributor",
            "Owner"
          ],
          "a": 1
        }
      ],
      "x": "Permissions are inherited downward and are additive. Sub1 = Reader + Contributor = Contributor. RG1 adds Owner. RG2 inherits Contributor from Sub1.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/overview"
    },
    {
      "id": "i42",
      "t": "entra",
      "type": "o",
      "q": "You must allow a synced (hybrid) user to reset their password in the cloud and write it back to AD DS. Put the required actions in order.",
      "items": [
        "Acquire Entra ID P1 (or M365 Business Premium) licenses and assign them",
        "Enable password writeback in Entra Connect / Cloud Sync",
        "Enable SSPR for the users' group in Entra ID",
        "Users register authentication methods"
      ],
      "pool": [
        "Create an administrative unit",
        "Enable Security defaults"
      ],
      "x": "Licensing first, then writeback in the sync tool, then enable SSPR (with writeback on-premises integration), then registration.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr-writeback"
    },
    {
      "id": "i43",
      "t": "governance",
      "type": "s",
      "q": "A resource must never be deleted, but must remain modifiable by administrators. What lock should you apply?",
      "o": [
        "ReadOnly",
        "CanNotDelete",
        "A Deny policy",
        "DenyAction policy for delete on all resources"
      ],
      "a": 1,
      "x": "CanNotDelete allows read and modify, and blocks delete.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
    },
    {
      "id": "i44",
      "t": "governance",
      "type": "s",
      "q": "You move a subscription from management group MG-A to MG-B. Which permission do you need?",
      "o": [
        "Owner on the subscription only",
        "Management group contributor (write) on MG-A and MG-B, plus Owner/RBAC write on the subscription",
        "Global Administrator",
        "Billing account owner"
      ],
      "a": 1,
      "x": "Moving a subscription needs write permissions on both the source and target management groups, and Owner (or equivalent) on the subscription.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/management-groups/manage"
    },
    {
      "id": "i45",
      "t": "rbac",
      "type": "s",
      "q": "You want to restrict an assignment so a service principal can only read blobs whose index tag Project equals 'Alpha'. What do you configure?",
      "o": [
        "A custom role with NotDataActions",
        "A condition on the data role assignment",
        "A custom data role with a blob index tag expression in NotDataActions",
        "A Deny policy on blob index tags"
      ],
      "a": 1,
      "x": "Azure ABAC conditions on role assignments can filter data actions by blob index tags, container names, and more.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-auth-abac"
    },
    {
      "id": "sI1_1",
      "d": "identity",
      "t": "governance",
      "type": "yn",
      "group": "sI1",
      "gi": 0,
      "gn": 3,
      "stem": "Your company has a subscription with resource groups RG-Prod and RG-Dev. Requirement: <b>Every resource created in the subscription must have a tag named 'Owner'. Existing resources without the tag must be fixed.</b>",
      "q": "You assign a policy with the <b>Deny</b> effect that requires the 'Owner' tag at the subscription.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "Deny blocks new untagged resources but doesn't fix existing ones. They only show as non-compliant.",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny"
    },
    {
      "id": "sI1_2",
      "d": "identity",
      "t": "governance",
      "type": "yn",
      "group": "sI1",
      "gi": 1,
      "gn": 3,
      "stem": "Your company has a subscription with resource groups RG-Prod and RG-Dev. Requirement: <b>Every resource created in the subscription must have a tag named 'Owner'. Existing resources without the tag must be fixed.</b>",
      "q": "You assign a policy with the <b>Modify</b> effect that adds the 'Owner' tag with a default value, and create a remediation task.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 0,
      "x": "Modify adds the tag on create/update, and the remediation task applies it to existing resources.",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/how-to/remediate-resources"
    },
    {
      "id": "sI1_3",
      "d": "identity",
      "t": "governance",
      "type": "yn",
      "group": "sI1",
      "gi": 2,
      "gn": 3,
      "stem": "Your company has a subscription with resource groups RG-Prod and RG-Dev. Requirement: <b>Every resource created in the subscription must have a tag named 'Owner'. Existing resources without the tag must be fixed.</b>",
      "q": "You add the 'Owner' tag to the subscription and both resource groups.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "Tags aren't inherited by child resources.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources"
    },
    {
      "id": "sI2_1",
      "d": "identity",
      "t": "rbac",
      "type": "yn",
      "group": "sI2",
      "gi": 0,
      "gn": 3,
      "stem": "User1 must be able to <b>create and manage virtual machines</b> in RG1, and <b>must not be able to grant access</b> to other users. You need to follow least privilege.",
      "q": "You assign User1 the <b>Owner</b> role on RG1.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "Owner can assign roles, which violates the requirement.",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/privileged"
    },
    {
      "id": "sI2_2",
      "d": "identity",
      "t": "rbac",
      "type": "yn",
      "group": "sI2",
      "gi": 1,
      "gn": 3,
      "stem": "User1 must be able to <b>create and manage virtual machines</b> in RG1, and <b>must not be able to grant access</b> to other users. You need to follow least privilege.",
      "q": "You assign User1 the <b>Virtual Machine Contributor</b> role on RG1.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 0,
      "x": "VM Contributor manages VMs without access management. Note: attaching VMs to a VNet also needs join permissions on the subnet (Network Contributor or a custom role) if the VNet is elsewhere. As stated, it meets the goal.",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/compute"
    },
    {
      "id": "sI2_3",
      "d": "identity",
      "t": "rbac",
      "type": "yn",
      "group": "sI2",
      "gi": 2,
      "gn": 3,
      "stem": "User1 must be able to <b>create and manage virtual machines</b> in RG1, and <b>must not be able to grant access</b> to other users. You need to follow least privilege.",
      "q": "You assign User1 the <b>User Access Administrator</b> role on RG1.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "UAA only manages access. It can't create VMs, and it CAN grant access.",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/privileged"
    },
    {
      "id": "s01",
      "t": "stg-access",
      "type": "s",
      "q": "An external auditor needs read access to one container for 3 days. You must be able to revoke access at any time <b>without affecting other applications</b> that use the account keys. What should you do?",
      "o": [
        "Create an account SAS and regenerate key1 when needed",
        "Issue a service SAS tied to a stored access policy",
        "Issue an account SAS scoped to blobs and delete its access policy to revoke it",
        "Create a user delegation SAS valid for 30 days"
      ],
      "a": 1,
      "x": "A service SAS tied to a stored access policy can be revoked by deleting or changing the policy. Key rotation would break every app using that key. A user delegation SAS can't exceed 7 days, and it has no policy.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy"
    },
    {
      "id": "s02",
      "t": "stg-access",
      "type": "s",
      "q": "Your security team requires that SAS tokens are <b>not signed with storage account keys</b>. Which SAS type can you still use for Blob storage?",
      "o": [
        "Account SAS",
        "Service SAS",
        "User delegation SAS",
        "Service SAS referencing a container access policy"
      ],
      "a": 2,
      "x": "A user delegation SAS uses a delegation key obtained with Microsoft Entra credentials. Current REST versions also support user delegation for Azure Files, Queue Storage, and Table Storage.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/create-user-delegation-sas"
    },
    {
      "id": "s03",
      "t": "stg-access",
      "type": "s",
      "q": "You disable <b>'Allow storage account key access'</b> on StorageAcct1. Which access method stops working?",
      "o": [
        "Entra ID with Storage Blob Data Contributor",
        "User delegation SAS",
        "Service SAS signed with key1",
        "Managed identity with Storage Blob Data Reader"
      ],
      "a": 2,
      "x": "Disabling shared key authorization rejects shared key requests and SAS tokens signed with account keys. Entra-based access and user delegation SAS keep working.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/shared-key-authorization-prevent"
    },
    {
      "id": "s04",
      "t": "stg-access",
      "type": "s",
      "q": "What is the maximum number of stored access policies on a single blob container?",
      "o": [
        "1",
        "5",
        "10",
        "Unlimited"
      ],
      "a": 1,
      "x": "You can set up to five stored access policies per container, file share, queue, or table.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy"
    },
    {
      "id": "s05",
      "t": "stg-access",
      "type": "o",
      "q": "Apps currently use <b>key1</b> of a storage account. You must rotate both keys with no downtime. Arrange the steps.",
      "items": [
        "Update apps to use key2",
        "Regenerate key1",
        "Update apps to use the new key1",
        "Regenerate key2"
      ],
      "pool": [
        "Disable shared key access",
        "Delete all SAS tokens"
      ],
      "x": "Two keys exist so you can always keep one valid while regenerating the other.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage"
    },
    {
      "id": "s06",
      "t": "stg-access",
      "type": "s",
      "q": "StorageAcct2's firewall is set to <b>Enabled from selected virtual networks and IP addresses</b>. You add VNet1/Subnet1, but VMs in Subnet1 still get 403 errors. What is most likely missing?",
      "o": [
        "A private DNS zone",
        "A Microsoft.Storage service endpoint",
        "An NSG rule allowing TCP 445",
        "A private DNS zone linked to the client subnet’s virtual network"
      ],
      "a": 1,
      "x": "A VNet rule on the storage firewall needs the Microsoft.Storage service endpoint enabled on that subnet. The portal usually offers to enable it. If it's missing, the traffic arrives from a public IP and is rejected.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security"
    },
    {
      "id": "s07",
      "t": "stg-access",
      "type": "s",
      "q": "On-premises servers connected through site-to-site VPN must access a storage account's blobs over a <b>private IP</b>. Public network access must be disabled. What should you configure?",
      "o": [
        "A service endpoint on the gateway subnet",
        "Blob private endpoint and private DNS resolution from on-premises",
        "An IP firewall rule with the on-prem private range",
        "A file private endpoint with conditional forwarding for the blob service’s private zone"
      ],
      "a": 1,
      "x": "Private endpoints are reachable from on-prem over VPN/ExpressRoute. Service endpoints are not. On-prem DNS must forward to Azure (for example the DNS Private Resolver) to resolve the privatelink name to the private IP.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints"
    },
    {
      "id": "s08",
      "t": "stg-access",
      "type": "s",
      "q": "You add an IP firewall rule for <b>10.20.0.0/16</b> (your on-prem range) to a storage account. What happens?",
      "o": [
        "The rule applies only when clients reach the account through a VPN gateway",
        "The private CIDR is ineligible",
        "All private networks are allowed",
        "It automatically creates a private endpoint"
      ],
      "a": 1,
      "x": "Storage IP network rules only support public IP addresses. Private ranges aren't allowed. Use a private endpoint for private connectivity.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security"
    },
    {
      "id": "s09",
      "t": "stg-access",
      "type": "m",
      "q": "You're configuring Azure Files identity-based access with on-prem AD DS. Users should modify files in 'Projects' but only change NTFS permissions if they're admins. Which do you need? <i>Select two.</i>",
      "o": [
        "Assign Storage File Data SMB Share Contributor at share level to users",
        "Set NTFS ACLs on directories/files",
        "Assign Storage Blob Data Contributor",
        "Enable anonymous access",
        "Assign Storage Account Contributor to users"
      ],
      "a": [
        0,
        1
      ],
      "x": "Share-level permission comes from RBAC (SMB Share Contributor for read/write/delete). File/folder permissions come from NTFS ACLs. Admins who change ACLs need Elevated Contributor plus NTFS rights.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-ad-ds-assign-permissions"
    },
    {
      "id": "s10",
      "t": "stg-access",
      "type": "s",
      "q": "Users on home networks can't mount an Azure file share over SMB, but it works from the office. Most likely cause?",
      "o": [
        "The client must use a domain-joined machine to mount any SMB share",
        "Outbound TCP 445 is blocked",
        "The storage account is GRS",
        "SMB requires a private endpoint"
      ],
      "a": 1,
      "x": "SMB uses TCP 445, which many ISPs block. Alternatives: VPN (P2S), ExpressRoute, or Azure File Sync to a local server.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-how-to-use-files-windows"
    },
    {
      "id": "s11",
      "t": "stg-access",
      "type": "s",
      "q": "Hybrid users on Entra-joined Windows clients (no line of sight to domain controllers) must access Azure Files with their identities. Which identity source should you enable?",
      "o": [
        "Entra Domain Services",
        "On-premises AD DS authentication",
        "Microsoft Entra Kerberos",
        "Storage account key"
      ],
      "a": 2,
      "x": "Microsoft Entra Kerberos issues Kerberos tickets for Azure Files from Entra ID, so clients don't need a line of sight to DCs.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-auth-hybrid-identities-enable"
    },
    {
      "id": "s12",
      "t": "stg-access",
      "type": "s",
      "q": "During its validity period, an auditor presents a container SAS containing <code>sp=rl&amp;sr=c&amp;se=2026-10-15T18:00:00Z</code>. Which access does it grant?",
      "o": [
        "Read and list on a single blob",
        "Container read and list until expiry",
        "Read/write on the account",
        "Read and list every container in the account until expiry"
      ],
      "a": 1,
      "x": "The token allows reading and listing blobs in the signed container until its specified UTC expiry.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/create-service-sas"
    },
    {
      "id": "s13",
      "t": "stg-accounts",
      "type": "s",
      "q": "Data must remain available if an entire Azure <b>region</b> fails, and apps must be able to <b>read</b> from the secondary region at any time. Data must also survive a zone failure in the primary. Which redundancy?",
      "o": [
        "ZRS",
        "GRS",
        "RA-GRS",
        "RA-GZRS"
      ],
      "a": 3,
      "x": "RA-GZRS = ZRS in primary + LRS in the paired region + read access to the secondary.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
    },
    {
      "id": "s14",
      "t": "stg-accounts",
      "type": "s",
      "q": "You need to store blobs in the <b>Archive</b> tier and protect against a <b>regional</b> outage at the lowest cost. Which redundancy?",
      "o": [
        "LRS",
        "ZRS",
        "GRS",
        "GZRS"
      ],
      "a": 2,
      "x": "Archive supports LRS, GRS, and RA-GRS only. GRS gives regional protection. GZRS doesn't support archive.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
    },
    {
      "id": "s15",
      "t": "stg-accounts",
      "type": "s",
      "q": "You need a classic SSD-backed Azure Files storage account for low-latency NFS 4.1 shares. Which account kind should you select?",
      "o": [
        "StorageV2 standard",
        "BlockBlobStorage premium",
        "FileStorage premium",
        "BlobStorage (legacy)"
      ],
      "a": 2,
      "x": "For a classic SSD file share, select the premium FileStorage account kind. Azure Files also has standalone shares and additional media options under different deployment models.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/files-nfs-protocol"
    },
    {
      "id": "s16",
      "t": "stg-accounts",
      "type": "m",
      "q": "You're configuring <b>object replication</b> from StorageA (source) to StorageB (destination). Which must be enabled? <i>Select all that apply.</i>",
      "o": [
        "Blob versioning on StorageA",
        "Blob versioning on StorageB",
        "Change feed on StorageA",
        "Change feed on StorageB",
        "Hierarchical namespace on both"
      ],
      "a": [
        0,
        1,
        2
      ],
      "x": "Versioning on both, change feed on source. Hierarchical namespace (Data Lake Gen2) isn't supported with object replication.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
    },
    {
      "id": "s17",
      "t": "stg-accounts",
      "type": "s",
      "q": "After object replication is configured, a developer tries to upload a new blob to the <b>destination</b> container and gets a 409 error. Why?",
      "o": [
        "Replication makes the destination read-only",
        "Versioning is disabled",
        "Replication enforces a lease on each blob until the next synchronization",
        "The container is in archive tier"
      ],
      "a": 0,
      "x": "Destination containers accept reads, deletes, and tier changes, but writes fail with 409 while the policy exists.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
    },
    {
      "id": "s18",
      "t": "stg-accounts",
      "type": "s",
      "q": "You plan to use customer-managed keys for a storage account, stored in Key Vault KV1. Which Key Vault settings are required?",
      "o": [
        "Soft delete and purge protection",
        "RBAC permission model only",
        "Automatic key rotation and a private endpoint for the vault",
        "Public network access disabled"
      ],
      "a": 0,
      "x": "CMK for Azure Storage requires soft delete and purge protection, so the key can't be permanently destroyed accidentally. The storage account's managed identity needs key access.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-overview"
    },
    {
      "id": "s19",
      "t": "stg-accounts",
      "type": "s",
      "q": "Compliance requires <b>double encryption</b> of data at rest in a new storage account. When must you enable infrastructure encryption?",
      "o": [
        "Any time in Encryption settings",
        "At account creation only",
        "After enabling CMK",
        "After first data upload"
      ],
      "a": 1,
      "x": "Infrastructure encryption can only be enabled when the account is created.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/infrastructure-encryption-enable"
    },
    {
      "id": "s20",
      "t": "stg-accounts",
      "type": "s",
      "q": "You need to copy 2 TB from an on-premises file server to Blob storage from the command line, and resume if interrupted. What should you use?",
      "o": [
        "Azure Storage Explorer",
        "AzCopy",
        "Azure Import/Export",
        "Robocopy to a blob URL"
      ],
      "a": 1,
      "x": "AzCopy is the CLI for large transfers. It supports resume (job plans) and parallelism. Storage Explorer is a GUI (built on AzCopy). Import/Export ships disks.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10"
    },
    {
      "id": "s21",
      "t": "stg-accounts",
      "type": "s",
      "q": "Your account is GRS. The primary region has an outage and you initiate an unplanned customer-managed failover. What is the account's redundancy afterwards?",
      "o": [
        "Geo-redundancy with the previous primary as secondary",
        "RA-GRS",
        "LRS",
        "ZRS"
      ],
      "a": 2,
      "x": "After an unplanned failover, the account becomes LRS in the new primary. Reconfigure geo-redundancy afterwards.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance"
    },
    {
      "id": "s22",
      "t": "stg-accounts",
      "type": "s",
      "q": "How can you estimate how much data could be lost if you fail over a GRS account now?",
      "o": [
        "Inspect Last Sync Time",
        "Compare the primary and secondary endpoints’ availability metrics",
        "Check the replication SLA",
        "Check the lifecycle policy"
      ],
      "a": 0,
      "x": "Writes before the Last Sync Time are guaranteed on the secondary. Later writes could be lost.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance"
    },
    {
      "id": "s23",
      "t": "stg-data",
      "type": "s",
      "q": "Blob data isn't accessed after 30 days and must be deleted after 365 days. Automate it at the lowest cost. What should you configure?",
      "o": [
        "A blob lifecycle policy",
        "A container immutability policy with a 365-day retention period",
        "A Logic App that runs daily",
        "Change the account default tier to Cool"
      ],
      "a": 0,
      "x": "Lifecycle management is built in and free to configure. It moves and deletes blobs by age.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
    },
    {
      "id": "s24",
      "t": "stg-data",
      "type": "s",
      "q": "A 2 GiB archived blob must be made readable as quickly as possible. Which option should you select?",
      "o": [
        "Standard-priority rehydration directly into Premium storage",
        "High-priority rehydration to Hot",
        "Create a lifecycle rule to move it to Hot",
        "Copy it with AzCopy using --archive"
      ],
      "a": 1,
      "x": "High-priority rehydration expedites moving an archived blob to an online tier. Recovery time varies, so a one-hour deadline cannot be guaranteed.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/archive-rehydrate-overview"
    },
    {
      "id": "s25",
      "t": "stg-data",
      "type": "s",
      "q": "In a standard GPv2 account, a block blob has spent 10 days in Cool. You move it to Hot. Which charge follows from the 30-day minimum Cool duration?",
      "o": [
        "A retrieval charge with the minimum-duration fee waived for Hot destinations",
        "A charge for 20 remaining days",
        "The move is blocked for 30 days",
        "The blob is rehydrated"
      ],
      "a": 1,
      "x": "Cool has a 30-day minimum. Moving or deleting earlier incurs a prorated early deletion charge.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
    },
    {
      "id": "s26",
      "t": "stg-data",
      "type": "s",
      "q": "A user accidentally deleted a whole <b>container</b>. Blob soft delete (14 days) is enabled, but container soft delete is not. Can you restore it?",
      "o": [
        "Yes, from blob soft delete",
        "No, container recovery was disabled",
        "Yes, restore every blob version and Azure recreates the deleted container",
        "Yes, via Activity log"
      ],
      "a": 1,
      "x": "Blob soft delete doesn't protect against container deletion. Enable container soft delete (and consider a lock) to cover that.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-container-overview"
    },
    {
      "id": "s27",
      "t": "stg-data",
      "type": "s",
      "q": "Apps overwrite blobs frequently. You must be able to recover any previous state of a blob automatically. What should you enable?",
      "o": [
        "Blob versioning",
        "Container soft delete",
        "Immutability policy",
        "Change feed only"
      ],
      "a": 0,
      "x": "Versioning keeps a previous version automatically on every overwrite or delete.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview"
    },
    {
      "id": "s28",
      "t": "stg-data",
      "type": "s",
      "q": "You need to restore a set of block blobs in a container to their state 3 days ago. What must be enabled?",
      "o": [
        "Only blob soft delete",
        "Enable blob point-in-time restore",
        "Enable change feed and replay its entries to reconstruct each blob",
        "Snapshots on every blob"
      ],
      "a": 1,
      "x": "Point-in-time restore depends on versioning, change feed, and blob soft delete, with a restore window shorter than the soft delete retention.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/point-in-time-restore-overview"
    },
    {
      "id": "s29",
      "t": "stg-data",
      "type": "s",
      "q": "You set a container's public access level to <b>Blob</b>, but anonymous requests still fail. Why?",
      "o": [
        "Account-level anonymous access is disabled",
        "The container grants anonymous reads only when account keys are disabled",
        "Anonymous access requires Premium",
        "The container must be named $web"
      ],
      "a": 0,
      "x": "Anonymous access at container level only works when the account-level setting allows it. It's disabled by default on new accounts.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/anonymous-read-access-configure"
    },
    {
      "id": "s30",
      "t": "stg-data",
      "type": "s",
      "q": "A user deleted a file from an Azure file share yesterday. Share soft delete is enabled and share snapshots are taken daily. How do you recover the file?",
      "o": [
        "Undelete the individual file under the share soft-delete retention policy",
        "Recover it from a share snapshot",
        "Restore from blob soft delete",
        "It can't be recovered"
      ],
      "a": 1,
      "x": "Share soft delete protects the whole share from deletion. Individual files are recovered from snapshots or Azure Backup.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-snapshots-files"
    },
    {
      "id": "s31",
      "t": "stg-data",
      "type": "s",
      "q": "What is the maximum number of snapshots per Azure file share?",
      "o": [
        "50",
        "100",
        "200",
        "1000"
      ],
      "a": 2,
      "x": "Azure Files supports up to 200 share snapshots per share.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-snapshots-files"
    },
    {
      "id": "s32",
      "t": "stg-data",
      "type": "s",
      "q": "A lifecycle rule has <code>\"prefixMatch\": [\"logs/\"]</code>. Which blobs does it target?",
      "o": [
        "All blobs in a container named 'logs'",
        "Blobs in a virtual folder 'logs' in every container",
        "Blobs whose names end with 'logs'",
        "Only blobs tagged 'logs'"
      ],
      "a": 0,
      "x": "prefixMatch strings start with the container name. \"logs/\" matches the container named logs. \"data/logs/\" would match the logs folder in container data.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-structure"
    },
    {
      "id": "s33",
      "t": "stg-data",
      "type": "s",
      "q": "You want to tier blobs based on how long since they were last <b>read</b>, not modified. What must you enable first?",
      "o": [
        "Change feed",
        "Last access time tracking",
        "Blob change feed with retention longer than the tiering interval",
        "Blob index tags"
      ],
      "a": 1,
      "x": "daysAfterLastAccessTimeGreaterThan conditions need last access time tracking enabled on the account.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-structure"
    },
    {
      "id": "s34",
      "t": "stg-data",
      "type": "s",
      "q": "You change a lifecycle management policy. How soon should you expect it to act?",
      "o": [
        "At the next hourly scan unless the account default access tier has changed",
        "Within 5 minutes",
        "Allow up to 24 hours for the policy to take effect",
        "Only at the start of the next month"
      ],
      "a": 2,
      "x": "Policy changes can take up to 24 hours to take effect. Runs are daily.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
    },
    {
      "id": "s35",
      "t": "stg-data",
      "type": "s",
      "q": "Which default access tiers can you set at the storage account level?",
      "o": [
        "Hot, Cool, Cold, Archive",
        "Hot, Cool, Cold",
        "Hot and Archive only",
        "Hot only"
      ],
      "a": 1,
      "x": "The account default can be Hot, Cool, or Cold. Archive is only set per blob.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
    },
    {
      "id": "s36",
      "t": "stg-data",
      "type": "h",
      "q": "Complete the lifecycle policy so that block blobs in container 'invoices' move to cool after 30 days, archive after 180 days, and are deleted after 7 years.",
      "parts": [
        {
          "l": "prefixMatch",
          "o": [
            "\"invoices/\"",
            "\"*/invoices\"",
            "\"$root/invoices\""
          ],
          "a": 0
        },
        {
          "l": "Action at 30 days",
          "o": [
            "tierToCool",
            "tierToHot",
            "enableAutoTierToHotFromCool"
          ],
          "a": 0
        },
        {
          "l": "Action at 180 days",
          "o": [
            "tierToCold",
            "tierToArchive",
            "delete"
          ],
          "a": 1
        },
        {
          "l": "Delete condition",
          "o": [
            "daysAfterModificationGreaterThan: 2555",
            "daysAfterCreationGreaterThan: 7",
            "daysAfterLastTierChangeGreaterThan: 7"
          ],
          "a": 0
        }
      ],
      "x": "7 years ≈ 2555 days. Ages are expressed in days.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-structure"
    },
    {
      "id": "s37",
      "t": "stg-accounts",
      "type": "h",
      "q": "Select the redundancy option for each requirement (lowest cost that meets it).",
      "parts": [
        {
          "l": "Dev/test data, a single datacenter is fine",
          "o": [
            "LRS",
            "ZRS",
            "GRS",
            "RA-GZRS"
          ],
          "a": 0
        },
        {
          "l": "Survive a zone outage; no geo needed",
          "o": [
            "LRS",
            "ZRS",
            "GRS",
            "RA-GZRS"
          ],
          "a": 1
        },
        {
          "l": "Survive a region outage; archive needed",
          "o": [
            "LRS",
            "ZRS",
            "GRS",
            "GZRS"
          ],
          "a": 2
        },
        {
          "l": "Zone + region + always-readable secondary",
          "o": [
            "GRS",
            "GZRS",
            "RA-GRS",
            "RA-GZRS"
          ],
          "a": 3
        }
      ],
      "x": "Match each failure domain to the cheapest option that covers it.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
    },
    {
      "id": "s38",
      "t": "stg-access",
      "type": "s",
      "q": "Which account-wide operation initiates revocation of all outstanding user delegation SAS tokens?",
      "o": [
        "Regenerate key1 and key2",
        "Revoke user delegation keys",
        "Delete stored access policies",
        "Rotate the account key originally used to create the delegation key"
      ],
      "a": 1,
      "x": "Revoking the account's user delegation keys invalidates SAS tokens signed with those keys. Cache propagation can delay enforcement.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/create-user-delegation-sas"
    },
    {
      "id": "s39",
      "t": "stg-access",
      "type": "s",
      "q": "An app in VNet1 accesses a storage account through a private endpoint. Name resolution from VNet1 still returns a <b>public</b> IP. What is missing?",
      "o": [
        "A service endpoint",
        "Link the blob private zone and populate its A record",
        "Add the endpoint IP to the public zone and enable subnet service endpoints",
        "A UDR to the private endpoint"
      ],
      "a": 1,
      "x": "Private endpoints rely on the privatelink DNS zone. Without a VNet link, the CNAME resolves via public DNS.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints"
    },
    {
      "id": "s40",
      "t": "stg-accounts",
      "type": "s",
      "q": "Which tool gives a GUI to browse blobs, file shares, queues, and tables across subscriptions, and to manage SAS and access policies from your desktop?",
      "o": [
        "Azure Storage Mover with an endpoint agent",
        "Azure Storage Explorer",
        "Azure Data Box",
        "Azure File Sync"
      ],
      "a": 1,
      "x": "Storage Explorer is the cross-platform desktop GUI.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/storage-explorer/vs-azure-tools-storage-manage-with-storage-explorer"
    },
    {
      "id": "sS1_1",
      "d": "storage",
      "t": "stg-data",
      "type": "yn",
      "group": "sS1",
      "gi": 0,
      "gn": 3,
      "stem": "You have a storage account with a container named <b>backups</b>. Requirement: <b>Blobs must be retained for at least 90 days and nobody, including administrators, can modify or delete them during that period.</b>",
      "q": "You enable blob soft delete with 90-day retention.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "Soft delete lets you undelete, but blobs can still be modified or deleted (and soft-deleted blobs purged when retention ends).",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview"
    },
    {
      "id": "sS1_2",
      "d": "storage",
      "t": "stg-data",
      "type": "yn",
      "group": "sS1",
      "gi": 1,
      "gn": 3,
      "stem": "You have a storage account with a container named <b>backups</b>. Requirement: <b>Blobs must be retained for at least 90 days and nobody, including administrators, can modify or delete them during that period.</b>",
      "q": "You configure a time-based retention (immutability) policy of 90 days on the container and lock it.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 0,
      "x": "A locked time-based immutability (WORM) policy prevents modification and deletion for the period, even for admins.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview"
    },
    {
      "id": "sS1_3",
      "d": "storage",
      "t": "stg-data",
      "type": "yn",
      "group": "sS1",
      "gi": 2,
      "gn": 3,
      "stem": "You have a storage account with a container named <b>backups</b>. Requirement: <b>Blobs must be retained for at least 90 days and nobody, including administrators, can modify or delete them during that period.</b>",
      "q": "You apply a CanNotDelete lock on the storage account.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "Resource locks act on the management plane. Blobs can still be deleted or overwritten through the data plane.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
    },
    {
      "id": "c01",
      "t": "arm",
      "type": "s",
      "q": "You deploy a template to RG1 in <b>Complete</b> mode. RG1 contains a VM and a storage account. The template only defines the storage account. What happens?",
      "o": [
        "The VM is left unchanged",
        "The VM is deleted",
        "The deployment fails",
        "The VM is moved to another RG"
      ],
      "a": 1,
      "x": "Complete mode deletes resources in the RG that aren't in the template. Incremental (the default) would leave the VM.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-modes"
    },
    {
      "id": "c02",
      "t": "arm",
      "type": "s",
      "q": "You need a template that creates three resource groups. Which deployment command should you use?",
      "o": [
        "az deployment group create",
        "az deployment sub create",
        "az group create --template-file",
        "New-AzResourceGroupDeployment"
      ],
      "a": 1,
      "x": "Resource groups are subscription-level resources, so you need a subscription-scope deployment (targetScope = 'subscription' in Bicep).",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-to-subscription"
    },
    {
      "id": "c03",
      "t": "arm",
      "type": "s",
      "q": "You have an existing ARM template <code>main.json</code> and want to maintain it in Bicep. Which command?",
      "o": [
        "az bicep build --file main.json",
        "az bicep decompile --file main.json",
        "az deployment group export",
        "az deployment group export --name main --resource-group RG1"
      ],
      "a": 1,
      "x": "decompile converts JSON → Bicep. build converts Bicep → JSON.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/bicep-cli"
    },
    {
      "id": "c04",
      "t": "arm",
      "type": "s",
      "q": "You need to preview what a deployment will create, change, or delete without deploying. What should you run?",
      "o": [
        "az deployment group validate",
        "az deployment group what-if",
        "az deployment group create --no-wait",
        "az bicep lint"
      ],
      "a": 1,
      "x": "What-if predicts changes to resources. Validation checks a proposed deployment but does not produce this change list.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deploy-what-if"
    },
    {
      "id": "c05",
      "t": "arm",
      "type": "s",
      "q": "A template parameter <code>adminPassword</code> must come from Key Vault KV1 at deployment time. The deployment fails with an access error on KV1 even though you're Owner. What should you enable on KV1?",
      "o": [
        "Access for Azure virtual machine deployment on the target vault",
        "Access for ARM template deployment",
        "Purge protection",
        "Azure Disk Encryption for volume encryption"
      ],
      "a": 1,
      "x": "For Key Vault references in parameter files, the vault's access configuration must allow ARM template deployment. The deployer also needs Microsoft.KeyVault/vaults/deploy/action.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/key-vault-parameter"
    },
    {
      "id": "c06",
      "t": "arm",
      "type": "s",
      "q": "In Bicep, <code>param sku string</code> has the decorator <code>@allowed(['Standard_LRS','Standard_GRS'])</code>. A user deploys with sku = Standard_ZRS. Result?",
      "o": [
        "Deployed with ZRS",
        "Deployment validation fails",
        "Deployed with LRS (default)",
        "Deployed with GRS"
      ],
      "a": 1,
      "x": "Values outside @allowed fail validation before any resource is deployed.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/parameters"
    },
    {
      "id": "c07",
      "t": "arm",
      "type": "s",
      "q": "You export a template from a resource group in the portal to reuse it for other environments. What should you expect?",
      "o": [
        "It's fully parameterized and ready to reuse",
        "Expect gaps and parameterize literal values",
        "Expect complete resource definitions but supply previously deployed secrets",
        "It includes the data inside storage accounts"
      ],
      "a": 1,
      "x": "Exported templates capture current configuration with hard-coded names/values, and not every type or property is exportable. Treat them as a starting point.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/export-template-portal"
    },
    {
      "id": "c08",
      "t": "arm",
      "type": "s",
      "q": "Each deployment uses a different deployment name in the same unchanged resource group. Which expression generates a repeatable storage-name suffix across those deployments?",
      "o": [
        "newGuid()",
        "uniqueString(resourceGroup().id)",
        "utcNow()",
        "uniqueString(deployment().name)"
      ],
      "a": 1,
      "x": "uniqueString hashes its inputs deterministically. Include a workload-specific input if you need distinct names for multiple accounts in one group. Check global name availability before creation.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/bicep-functions-string"
    },
    {
      "id": "c09",
      "t": "arm",
      "type": "s",
      "q": "In a Bicep file, a NIC resource references <code>subnet.id</code> of a subnet declared in the same file. Do you need dependsOn?",
      "o": [
        "Yes, subnet references only order deployments across resource groups",
        "No, the reference implies ordering",
        "Only for cross-RG resources",
        "Only in Complete mode"
      ],
      "a": 1,
      "x": "Referencing a resource's property creates an implicit dependency in Bicep.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/resource-dependencies"
    },
    {
      "id": "c10",
      "t": "arm",
      "type": "h",
      "q": "Complete the Bicep to deploy a storage account in the resource group's region, with a name that is unique per RG, and output its ID.",
      "parts": [
        {
          "l": "location:",
          "o": [
            "resourceGroup().location",
            "deployment().location",
            "'global'"
          ],
          "a": 0
        },
        {
          "l": "name:",
          "o": [
            "'st${uniqueString(resourceGroup().id)}'",
            "newGuid()",
            "'st${utcNow()}'"
          ],
          "a": 0
        },
        {
          "l": "output saId string =",
          "o": [
            "sa.id",
            "sa.properties.id",
            "resourceId(sa)"
          ],
          "a": 0
        }
      ],
      "x": "resourceGroup().location, uniqueString for deterministic names, and a symbolic reference (sa.id) for outputs.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/bicep-functions-string"
    },
    {
      "id": "c11",
      "t": "vm",
      "type": "s",
      "q": "You need an SLA of <b>99.99%</b> for a web tier running on VMs. What should you deploy?",
      "o": [
        "Two VMs in an availability set",
        "Two VMs in different zones",
        "One VM with Premium SSD",
        "Three VMs in an availability set with distinct fault domains"
      ],
      "a": 1,
      "x": "Two or more instances across zones = 99.99%. An availability set = 99.95%. A single VM on premium disks = 99.9%.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability"
    },
    {
      "id": "c12",
      "t": "vm",
      "type": "s",
      "q": "You have an existing VM, VM1. You must add it to availability set AS1. What should you do?",
      "o": [
        "Change VM1's availability setting in the portal",
        "Redeploy VM1",
        "Recreate VM1 in AS1 with its retained disks",
        "Deallocate VM1 and change its availability set before restarting it"
      ],
      "a": 2,
      "x": "A VM can only be placed in an availability set at creation. Recreate it from its OS disk inside the set.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/change-availability-set"
    },
    {
      "id": "c13",
      "t": "vm",
      "type": "s",
      "q": "An availability set is created with 2 fault domains and 5 update domains. You deploy 12 VMs. How many VMs can be offline at once during planned platform maintenance?",
      "o": [
        "2",
        "3",
        "5",
        "6"
      ],
      "a": 1,
      "x": "12 VMs over 5 UDs: 3,3,2,2,2. Only one UD is rebooted at a time, so at most 3 VMs are down.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview"
    },
    {
      "id": "c14",
      "t": "vm",
      "type": "s",
      "q": "Your target VM size is supported in the region and compatible with the VM, but the current hardware cluster does not offer it. What should you try?",
      "o": [
        "Deallocate, then resize",
        "Redeploy the VM to another region",
        "Restart the guest and retry the resize on the current cluster",
        "Upgrade the subscription"
      ],
      "a": 0,
      "x": "Deallocation releases the host allocation and allows placement on a compatible cluster, subject to regional capacity and quota.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm"
    },
    {
      "id": "c15",
      "t": "vm",
      "type": "s",
      "q": "An application stored critical files on the D: drive of a Windows VM. After a maintenance event the files are gone. Why?",
      "o": [
        "The application used temporary storage",
        "Azure Backup deleted them",
        "Read-only host caching discarded writes to the attached data volume",
        "The data disk cache was disabled"
      ],
      "a": 0,
      "x": "The temp disk is local to the host and is lost on deallocation, redeploy, host migration, or failure.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/managed-disks-overview"
    },
    {
      "id": "c16",
      "t": "vm",
      "type": "s",
      "q": "You need a single VM with the best possible SLA without adding VMs. Which disk configuration?",
      "o": [
        "Standard HDD for all disks",
        "Standard SSD OS disk, Premium data disks",
        "Premium SSD for OS and data",
        "Premium SSD for the OS and Standard SSD for every data disk"
      ],
      "a": 2,
      "x": "The 99.9% single-instance SLA requires premium-class disks for the OS and all data disks.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability"
    },
    {
      "id": "c17",
      "t": "vm",
      "type": "s",
      "q": "A database needs a data disk with independently adjustable IOPS, throughput, and capacity. The design excludes Ultra Disk. Which remaining disk type meets these requirements?",
      "o": [
        "Premium SSD",
        "Premium SSD v2",
        "Standard SSD",
        "Premium SSD with on-demand bursting enabled"
      ],
      "a": 1,
      "x": "Premium SSD v2 lets you set capacity, IOPS, and throughput independently. It can't be an OS disk, which is fine for a data disk.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types"
    },
    {
      "id": "c18",
      "t": "vm",
      "type": "s",
      "q": "You need to reduce a 1 TiB managed data disk to 512 GiB. What can you do?",
      "o": [
        "Resize the disk in the portal after deallocation",
        "Copy the data to a new 512 GiB disk",
        "Use az disk update --size-gb 512",
        "Shrink the guest partition, then request 512 GiB on the detached disk"
      ],
      "a": 1,
      "x": "Managed disks can only grow.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/expand-os-disk"
    },
    {
      "id": "c19",
      "t": "vm",
      "type": "m",
      "q": "You need to enable <b>encryption at host</b> on VM1. Which actions are required? <i>Select two.</i>",
      "o": [
        "Register the EncryptionAtHost feature for the subscription",
        "Deallocate VM1 before enabling the setting",
        "Enable Azure Disk Encryption first",
        "Create a Recovery Services vault",
        "Use Ultra disks"
      ],
      "a": [
        0,
        1
      ],
      "x": "The feature must be registered (Microsoft.Compute/EncryptionAtHost), and the VM must be deallocated to change the setting. It's incompatible with ADE.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-enable-host-based-encryption-portal"
    },
    {
      "id": "c20",
      "t": "vm",
      "type": "s",
      "q": "Which encryption option ensures the VM's <b>temporary disk and OS/data disk caches</b> are encrypted, without using guest CPU?",
      "o": [
        "Server-side encryption with platform-managed keys only",
        "Azure Disk Encryption",
        "Encryption at host",
        "Storage Service Encryption with CMK only"
      ],
      "a": 2,
      "x": "Encryption at host encrypts temp disks and caches at the host. SSE alone covers persisted managed disks. ADE runs in the guest.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-enable-host-based-encryption-portal"
    },
    {
      "id": "c21",
      "t": "vm",
      "type": "s",
      "q": "You must move VM1 (with its NIC, disks, and public IP) from Sub1 to Sub2 in the same tenant. The VNet stays in Sub1. What happens?",
      "o": [
        "The move works; the NIC stays connected to the VNet in Sub1",
        "Validation fails on the VNet dependency",
        "The move succeeds if the disks and NIC are deallocated with the VM",
        "You must deallocate VM1 first and it works"
      ],
      "a": 1,
      "x": "For a subscription move, dependent resources must move together. A NIC can't be in a different subscription from its VNet.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-limitations/virtual-machines-move-limitations"
    },
    {
      "id": "c22",
      "t": "vm",
      "type": "s",
      "q": "You need to move VM2 from West Europe to North Europe with an orchestrated prepare/move/commit process. What should you use?",
      "o": [
        "Resource group move",
        "Azure Resource Mover",
        "An ARM move request on the source resource group",
        "VM Redeploy"
      ],
      "a": 1,
      "x": "Resource Mover handles cross-region moves (using Site Recovery replication for VMs). Resource group moves don't change regions.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/resource-mover/tutorial-move-region-virtual-machines"
    },
    {
      "id": "c23",
      "t": "vm",
      "type": "s",
      "q": "A VM was shut down from inside Windows. The portal shows <b>Stopped</b>. Are you still billed for compute?",
      "o": [
        "No, billing ends when the guest operating system finishes shutdown",
        "Yes, the VM remains allocated",
        "Only for the public IP",
        "Only if in an availability set"
      ],
      "a": 1,
      "x": "An OS shutdown leaves the VM allocated. Stop from the portal/CLI (deallocate) to stop compute billing.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/states-billing"
    },
    {
      "id": "c24",
      "t": "vm",
      "type": "s",
      "q": "You need to run a PowerShell script on 20 existing Windows VMs after deployment to install software. What should you use?",
      "o": [
        "Custom Script Extension",
        "A custom-data script added to each existing VM’s model",
        "Azure Advisor",
        "Boot diagnostics"
      ],
      "a": 0,
      "x": "The Custom Script Extension downloads and runs scripts on VMs. cloud-init is for Linux at first boot.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/extensions/custom-script-windows"
    },
    {
      "id": "c25",
      "t": "vm",
      "type": "s",
      "q": "A data disk hosts SQL Server transaction logs (write-heavy). Which host caching setting is recommended?",
      "o": [
        "ReadOnly",
        "ReadWrite",
        "None",
        "Write Accelerator on Standard SSD"
      ],
      "a": 2,
      "x": "Log disks: caching None. Data files (read-heavy): ReadOnly. ReadWrite is typically only for the OS disk.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-sql/virtual-machines/windows/performance-guidelines-best-practices-storage"
    },
    {
      "id": "c26",
      "t": "vm",
      "type": "s",
      "q": "A VM must be in availability zone 2 and also in availability set AS1. Is this possible?",
      "o": [
        "Yes, if all members of AS1 have been deployed in the same zone",
        "No, the placements are mutually exclusive",
        "Only with Premium SSD",
        "Only in Flexible VMSS"
      ],
      "a": 1,
      "x": "Zones and availability sets are mutually exclusive for a VM.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability"
    },
    {
      "id": "c27",
      "t": "vmss",
      "type": "s",
      "q": "A scale set has a scale-out rule (CPU > 75%) but no scale-in rule. What happens after the load drops?",
      "o": [
        "It scales in automatically to the minimum",
        "It stays at the higher instance count",
        "It scales in after the cooldown",
        "It deletes the scale set"
      ],
      "a": 1,
      "x": "Autoscale only does what the rules say. Always pair scale-out with scale-in.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-best-practices"
    },
    {
      "id": "c28",
      "t": "vmss",
      "type": "s",
      "q": "You have two scale-in rules: CPU &lt; 25% and memory &lt; 30%. CPU is 20% and memory is 50%. Does autoscale scale in?",
      "o": [
        "Yes, any scale-in rule is enough",
        "No, memory exceeds its threshold",
        "Yes, because the scale-in rule with the lowest threshold takes precedence",
        "No, scale-in rules never combine"
      ],
      "a": 1,
      "x": "Scale out when ANY rule is met. Scale in only when ALL scale-in rules are met.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-best-practices"
    },
    {
      "id": "c29",
      "t": "vmss",
      "type": "s",
      "q": "During scale-in, the oldest VMs should be removed first. What should you configure?",
      "o": [
        "Instance protection",
        "OldestVM scale-in policy",
        "Upgrade policy: Rolling",
        "Rolling upgrade policy with oldest-instance-first ordering"
      ],
      "a": 1,
      "x": "OldestVM selects the oldest eligible instance after zone balancing and applicable protection constraints.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-scale-in-policy"
    },
    {
      "id": "c30",
      "t": "vmss",
      "type": "s",
      "q": "One VMSS instance runs a long-running job and must not be removed during scale-in. What should you use?",
      "o": [
        "Scale-in policy NewestVM",
        "Protect the instance from scale-in",
        "A CanNotDelete lock on the VMSS",
        "Set the VMSS scale-in policy to remove the newest instance first"
      ],
      "a": 1,
      "x": "Instance protection excludes a specific instance from scale-in (or from scale-set actions).",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-instance-protection"
    },
    {
      "id": "c31",
      "t": "vmss",
      "type": "s",
      "q": "You update the model of a Uniform scale set (new image). Instances should be updated in batches while staying healthy. Which upgrade policy?",
      "o": [
        "Manual",
        "Automatic",
        "Rolling",
        "Scheduled"
      ],
      "a": 2,
      "x": "Rolling mode upgrades batches and evaluates their health between batches. Automatic mode provides no ordering guarantee and can take all instances down together. Manual mode requires an explicit instance upgrade.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-upgrade-policy"
    },
    {
      "id": "c32",
      "t": "vmss",
      "type": "s",
      "q": "Which VMSS orchestration mode allows mixing different VM sizes and Spot/regular VMs in the same set?",
      "o": [
        "Uniform",
        "Flexible",
        "Classic",
        "Batch"
      ],
      "a": 1,
      "x": "Flexible orchestration supports heterogeneous instances and is recommended for new deployments.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-orchestration-modes"
    },
    {
      "id": "c33",
      "t": "containers",
      "type": "s",
      "q": "You need a container registry replicated to West Europe and East US, reachable through private endpoints. Which SKU?",
      "o": [
        "Basic",
        "Standard",
        "Premium",
        "Any SKU"
      ],
      "a": 2,
      "x": "Geo-replication and private link are Premium-only features.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus"
    },
    {
      "id": "c34",
      "t": "containers",
      "type": "s",
      "q": "An ACI container group must pull images from a registry configured for RBAC Registry Permissions, without a stored registry password. What should you do?",
      "o": [
        "Enable the ACR admin user",
        "Grant the group’s managed identity AcrPull",
        "Grant the deployment principal AcrPull and disable the ACR admin account",
        "Use a storage account SAS"
      ],
      "a": 1,
      "x": "Use a managed identity for the image pull and grant AcrPull at the registry. Registries configured for ABAC repository permissions instead use Container Registry Repository Reader.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-instances/using-azure-container-registry-mi"
    },
    {
      "id": "c35",
      "t": "containers",
      "type": "s",
      "q": "A container in Azure Container Instances must retry after a nonzero exit and remain stopped after a successful exit. Which restart policy meets both requirements?",
      "o": [
        "Always",
        "OnFailure",
        "Never",
        "Manual"
      ],
      "a": 1,
      "x": "OnFailure restarts only on non-zero exit codes. Never never restarts. Always (the default) restarts continuously, which is wrong for batch.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-restart-policy"
    },
    {
      "id": "c36",
      "t": "containers",
      "type": "s",
      "q": "A container in ACI needs more memory. What do you do?",
      "o": [
        "Increase the container’s request while the existing group is running",
        "Change the memory setting on the running container group",
        "Redeploy with more memory",
        "Add a sidecar container"
      ],
      "a": 2,
      "x": "Changing CPU or memory requires deleting the group and deploying it again with the updated requests.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-update"
    },
    {
      "id": "c37",
      "t": "containers",
      "type": "s",
      "q": "An Azure Storage queue drives a worker. You need a managed container service with a queue-length scaling rule, up to 30 replicas and zero running replicas when idle. Which option fits?",
      "o": [
        "Azure Container Instances",
        "Container Apps with a queue rule and limits of 0–30",
        "App Service Standard with autoscale",
        "Container Instances with a queue-triggered restart policy and a 30-group limit"
      ],
      "a": 1,
      "x": "Container Apps supports event-driven scaling including scale to zero. ACI has no autoscale.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
    },
    {
      "id": "c38",
      "t": "containers",
      "type": "s",
      "q": "A Container App has one HTTP scaling rule with a target of 10 concurrent requests per replica and a maximum of 10 replicas. The scale metric is steady at 45. What is the target replica count?",
      "o": [
        "1",
        "4",
        "5",
        "10"
      ],
      "a": 2,
      "x": "The target is ceil(45 ÷ 10) = 5. The observed running count can differ temporarily while replicas start or stop.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
    },
    {
      "id": "c39",
      "t": "containers",
      "type": "s",
      "q": "Users complain that the first request to a Container App after quiet periods is slow. What should you change?",
      "o": [
        "Set minReplicas to 1",
        "Increase maxReplicas",
        "Switch to ACI",
        "Disable ingress"
      ],
      "a": 0,
      "x": "With minReplicas 0 the app scales to zero, causing cold starts. Keep at least one replica warm.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
    },
    {
      "id": "c40",
      "t": "containers",
      "type": "s",
      "q": "You want to send 20% of traffic to a new version of a Container App. What should you configure?",
      "o": [
        "Single revision mode",
        "Split traffic between active revisions",
        "A second environment",
        "Split requests between replicas of the active revision by replica weight"
      ],
      "a": 1,
      "x": "Multiple revision mode lets several revisions run with weighted traffic.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-apps/traffic-splitting"
    },
    {
      "id": "c41",
      "t": "containers",
      "type": "s",
      "q": "Which statement about ACI container groups is correct?",
      "o": [
        "Multi-container groups are supported on Windows and Linux",
        "Multi-container groups are supported on Linux only",
        "Container groups autoscale by default",
        "Each container in a group gets its own public IP"
      ],
      "a": 1,
      "x": "Multi-container groups are Linux only. Containers share the group's IP, ports, and lifecycle.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-container-groups"
    },
    {
      "id": "c42",
      "t": "containers",
      "type": "s",
      "q": "You need to build a container image from a Dockerfile in the cloud and push it to ACR, from a machine without Docker installed. Which command?",
      "o": [
        "docker push",
        "az acr build",
        "az acr import",
        "az container create"
      ],
      "a": 1,
      "x": "az acr build uses ACR Tasks to build and push in Azure.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-quickstart-task-cli"
    },
    {
      "id": "c43",
      "t": "appservice",
      "type": "s",
      "q": "A web app needs <b>two staging slots</b> and autoscaling at the lowest cost. Which tier?",
      "o": [
        "Basic B1",
        "Standard S1",
        "Premium P1v3",
        "Isolated I1v2"
      ],
      "a": 1,
      "x": "Standard is the lowest tier with slots (5) and autoscale.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "c44",
      "t": "appservice",
      "type": "s",
      "q": "A web app runs in the Free (F1) tier. You need to bind a custom domain with an SSL certificate. What must you do first?",
      "o": [
        "Upload a certificate",
        "Upgrade the plan to Basic",
        "Add a managed certificate before changing the App Service plan tier",
        "Create a deployment slot"
      ],
      "a": 1,
      "x": "Free supports no custom domains. TLS/SSL binding for custom domains requires Basic or higher.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-bindings"
    },
    {
      "id": "c45",
      "t": "appservice",
      "type": "s",
      "q": "You want www.contoso.com to follow the web app’s default hostname and protect the binding against subdomain takeover. Which pair of DNS records should you configure?",
      "o": [
        "A record www → app IP only",
        "CNAME www to the app and TXT asuid.www to its ID",
        "CNAME www to the app and TXT asuid to the production slot hostname",
        "NS record"
      ],
      "a": 1,
      "x": "A subdomain uses a CNAME to the default hostname, plus the asuid TXT record for domain verification.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain"
    },
    {
      "id": "c46",
      "t": "appservice",
      "type": "s",
      "q": "You want to map the <b>root domain contoso.com</b> to an App Service. Which record type points the name to the app?",
      "o": [
        "CNAME",
        "A record for the app’s inbound IP",
        "TXT record containing the app’s custom domain verification ID",
        "PTR"
      ],
      "a": 1,
      "x": "The DNS standard doesn't allow a CNAME at the apex. Use an A record (with TXT asuid for verification) or an Azure DNS alias where supported.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain"
    },
    {
      "id": "c47",
      "t": "appservice",
      "type": "s",
      "q": "You want a free TLS certificate for <b>*.contoso.com</b> on App Service. What's true?",
      "o": [
        "Use an App Service managed certificate",
        "Import a wildcard certificate",
        "Free certificates only work in the Free tier",
        "Issue a managed certificate at the apex and inherit it on each subdomain"
      ],
      "a": 1,
      "x": "The free managed certificate doesn't support wildcards and isn't exportable.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-certificate"
    },
    {
      "id": "c48",
      "t": "appservice",
      "type": "s",
      "q": "The staging slot uses a test database. After swapping, production must keep using the production connection string. What should you do?",
      "o": [
        "Make the connection string slot-specific",
        "Clone production configuration to staging immediately before the swap",
        "Use swap with preview",
        "Nothing; connection strings never swap"
      ],
      "a": 0,
      "x": "Slot-specific (sticky) settings stay with the slot during swaps. Unmarked app settings and connection strings move with the code.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "c49",
      "t": "appservice",
      "type": "m",
      "q": "Which settings stay with the slot and are NOT swapped by default? <i>Select three.</i>",
      "o": [
        "Custom domain names",
        "Scale settings",
        "App settings not marked as slot settings",
        "Managed identities",
        "Handler mappings"
      ],
      "a": [
        0,
        1,
        3
      ],
      "x": "Not swapped: custom domains, TLS bindings, scale settings, managed identities, IP restrictions, Always On, VNet integration. App settings (non-sticky) and handler mappings DO swap.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "c50",
      "t": "appservice",
      "type": "s",
      "q": "A web app must call an API on a VM with a private IP in VNet1. Which feature?",
      "o": [
        "Private endpoint",
        "VNet integration",
        "Access restrictions",
        "Hybrid connection to Azure DNS"
      ],
      "a": 1,
      "x": "VNet integration handles outbound traffic from the app into a VNet. A private endpoint handles inbound.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/overview-vnet-integration"
    },
    {
      "id": "c51",
      "t": "appservice",
      "type": "s",
      "q": "A web app should only be reachable privately from VNet2 and on-premises (via VPN), not from the internet. What should you configure?",
      "o": [
        "VNet integration",
        "Private endpoint with public access disabled",
        "An NSG on the app",
        "Regional VNet integration plus Route All on the integration subnet"
      ],
      "a": 1,
      "x": "A private endpoint gives the app a private inbound IP. Disable public access to block internet traffic.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/overview-private-endpoint"
    },
    {
      "id": "c52",
      "t": "appservice",
      "type": "s",
      "q": "You are configuring a new App Service backup for a web app and its Azure SQL database. You need downloadable app files and database point-in-time recovery. Which design satisfies both requirements?",
      "o": [
        "Automatic app backups with SQL recovery points from the app’s backup history",
        "Custom app backup plus native SQL backups",
        "Automatic backups",
        "A Recovery Services vault"
      ],
      "a": 1,
      "x": "Use a custom App Service backup to your storage account for downloadable app files, and Azure SQL automated backups for database recovery. From April 2026, new custom backup configurations cannot add linked Azure SQL or SQL Server databases.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/manage-backup"
    },
    {
      "id": "c53",
      "t": "appservice",
      "type": "s",
      "q": "An App Service plan hosts three apps. Per-app scaling is disabled. After the plan scales out to four workers, on how many workers does each app run?",
      "o": [
        "Two for production and one for each remaining app",
        "Four per app",
        "Apps share 4 total, divided evenly",
        "Only the first app scales"
      ],
      "a": 1,
      "x": "All apps in a plan run on every instance of the plan (unless per-app scaling is configured).",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
    },
    {
      "id": "c54",
      "t": "appservice",
      "type": "s",
      "q": "Why might a deployment slot swap setting 'Auto swap' be unavailable for your web app?",
      "o": [
        "The app runs on Linux",
        "The plan is Premium",
        "The app has managed identity",
        "The app has slots"
      ],
      "a": 0,
      "x": "Auto swap isn't supported for Linux web apps or Web App for Containers.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "c55",
      "t": "appservice",
      "type": "o",
      "q": "You're deploying a new release with zero downtime using slots. Arrange the steps.",
      "items": [
        "Deploy the new code to the staging slot",
        "Validate the staging slot (warm-up/tests)",
        "Swap staging with production",
        "Monitor; swap back if issues occur"
      ],
      "pool": [
        "Stop the production slot",
        "Delete the staging slot"
      ],
      "x": "Deploy → validate → swap → monitor (roll back by swapping again).",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "sC1_1",
      "d": "compute",
      "t": "appservice",
      "type": "yn",
      "group": "sC1",
      "gi": 0,
      "gn": 3,
      "stem": "You have a web app in a <b>Basic B1</b> plan. Requirement: <b>the app must automatically add instances when CPU exceeds 70%.</b>",
      "q": "You configure a custom autoscale rule on the B1 plan.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "Basic doesn't support autoscale (manual scale up to 3 only).",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/manage-scale-up"
    },
    {
      "id": "sC1_2",
      "d": "compute",
      "t": "appservice",
      "type": "yn",
      "group": "sC1",
      "gi": 1,
      "gn": 3,
      "stem": "You have a web app in a <b>Basic B1</b> plan. Requirement: <b>the app must automatically add instances when CPU exceeds 70%.</b>",
      "q": "You scale up the plan to Standard S1 and configure a CPU-based autoscale rule.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 0,
      "x": "Standard+ supports autoscale.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/manage-scale-up"
    },
    {
      "id": "sC1_3",
      "d": "compute",
      "t": "appservice",
      "type": "yn",
      "group": "sC1",
      "gi": 2,
      "gn": 3,
      "stem": "You have a web app in a <b>Basic B1</b> plan. Requirement: <b>the app must automatically add instances when CPU exceeds 70%.</b>",
      "q": "You enable Always On and increase the instance count to 3.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "Manual scaling doesn't meet the 'automatically' requirement.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/manage-scale-up"
    },
    {
      "id": "sC2_1",
      "d": "compute",
      "t": "vm",
      "type": "yn",
      "group": "sC2",
      "gi": 0,
      "gn": 3,
      "stem": "You have VM1 in West Europe. Requirement: <b>move VM1 to North Europe with minimal downtime.</b>",
      "q": "You move VM1 to a resource group located in North Europe.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "A resource group move doesn't change the resource's region.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription"
    },
    {
      "id": "sC2_2",
      "d": "compute",
      "t": "vm",
      "type": "yn",
      "group": "sC2",
      "gi": 1,
      "gn": 3,
      "stem": "You have VM1 in West Europe. Requirement: <b>move VM1 to North Europe with minimal downtime.</b>",
      "q": "You use Azure Resource Mover to move VM1 to North Europe.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 0,
      "x": "Resource Mover orchestrates cross-region moves.",
      "learn": "https://learn.microsoft.com/en-us/azure/resource-mover/tutorial-move-region-virtual-machines"
    },
    {
      "id": "sC2_3",
      "d": "compute",
      "t": "vm",
      "type": "yn",
      "group": "sC2",
      "gi": 2,
      "gn": 3,
      "stem": "You have VM1 in West Europe. Requirement: <b>move VM1 to North Europe with minimal downtime.</b>",
      "q": "You enable Azure Site Recovery replication of VM1 to North Europe and perform a failover.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 0,
      "x": "ASR replication plus failover (then commit) is also a valid cross-region move method.",
      "learn": "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-migrate"
    },
    {
      "id": "n01",
      "t": "vnet",
      "type": "s",
      "q": "You create subnet 10.1.1.0/28. How many IP addresses can you assign to VMs?",
      "o": [
        "16",
        "14",
        "11",
        "8"
      ],
      "a": 2,
      "x": "A /28 has 16 addresses. Azure reserves 5 (network, .1, .2, .3, broadcast), leaving 11.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq"
    },
    {
      "id": "n02",
      "t": "vnet",
      "type": "s",
      "q": "You need a subnet for at least 60 VMs, using the smallest possible prefix. Which prefix?",
      "o": [
        "/27",
        "/26",
        "/25",
        "/24"
      ],
      "a": 2,
      "x": "/26 = 64 − 5 = 59 usable, which isn't enough. /25 = 123 usable.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq"
    },
    {
      "id": "n03",
      "t": "vnet",
      "type": "s",
      "q": "VNet-A is peered with VNet-Hub, and VNet-B is peered with VNet-Hub. VMs in VNet-A can't reach VMs in VNet-B. Why?",
      "o": [
        "NSGs block it by default",
        "Peering isn't transitive",
        "Global peering is required",
        "The peerings need 'Use remote gateways'"
      ],
      "a": 1,
      "x": "Peering is non-transitive. Peer A↔B directly, or route through a hub NVA/firewall with UDRs.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
    },
    {
      "id": "n04",
      "t": "vnet",
      "type": "s",
      "q": "You want to peer VNet1 (10.0.0.0/16) with VNet2 (10.0.128.0/17). What happens?",
      "o": [
        "Peering succeeds",
        "Peering fails because the address spaces overlap",
        "Peering succeeds, but only for non-overlapping subnets",
        "Azure re-addresses VNet2"
      ],
      "a": 1,
      "x": "Peered VNets must not have overlapping address spaces. 10.0.128.0/17 is inside 10.0.0.0/16.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
    },
    {
      "id": "n05",
      "t": "vnet",
      "type": "s",
      "q": "Spoke VNets must use the VPN gateway in the hub to reach on-premises. What should you configure on the peerings?",
      "o": [
        "Hub: Use remote gateways; Spoke: Allow gateway transit",
        "Hub: Allow gateway transit; Spoke: Use remote gateways",
        "Both: Allow forwarded traffic only",
        "Both: Use remote gateways"
      ],
      "a": 1,
      "x": "The hub offers its gateway (Allow gateway transit), and the spoke consumes it (Use remote gateways).",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-peering-gateway-transit"
    },
    {
      "id": "n06",
      "t": "vnet",
      "type": "s",
      "q": "You add a new address range to VNet1, which is peered with VNet2. VNet2 can't reach the new range. What should you do?",
      "o": [
        "Delete and recreate the peering",
        "Sync the peering",
        "Add a UDR",
        "Restart the VMs"
      ],
      "a": 1,
      "x": "After changing the address space of a peered VNet, sync the peering on the remote side.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
    },
    {
      "id": "n07",
      "t": "vnet",
      "type": "s",
      "q": "All internet-bound traffic from Subnet-App must pass through a firewall VM at 10.0.0.4. What should you create?",
      "o": [
        "Subnet-App default route via appliance 10.0.0.4",
        "An NSG outbound deny rule to Internet",
        "A default route via 10.0.0.4 associated only with the firewall’s own subnet",
        "A NAT gateway on Subnet-App"
      ],
      "a": 0,
      "x": "A UDR with next hop Virtual appliance forces traffic through the NVA. Also enable IP forwarding on the NVA NIC.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
    },
    {
      "id": "n08",
      "t": "vnet",
      "type": "s",
      "q": "You configured a UDR to route traffic through an NVA, but packets are dropped at the NVA and aren't forwarded. What should you check first?",
      "o": [
        "Forwarding on the NIC and in the guest",
        "The NVA has a public IP",
        "Gateway transit and forwarded traffic on the NVA’s local subnet",
        "The NSG's default rules"
      ],
      "a": 0,
      "x": "Azure drops packets not addressed to the NIC unless IP forwarding is enabled on the NIC.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
    },
    {
      "id": "n09",
      "t": "vnet",
      "type": "s",
      "q": "A route table has <code>10.2.0.0/16 → Virtual appliance</code> and <code>10.2.1.0/24 → None</code>. Where does traffic to 10.2.1.5 go?",
      "o": [
        "To the virtual appliance",
        "Dropped",
        "To the internet",
        "To the VNet gateway"
      ],
      "a": 1,
      "x": "Longest prefix match: /24 wins over /16, and its next hop None drops the traffic.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
    },
    {
      "id": "n10",
      "t": "vnet",
      "type": "s",
      "q": "You need a public IP for a VM that is zone-redundant and static. Which SKU?",
      "o": [
        "Basic",
        "Standard",
        "Global Basic",
        "Either; both are identical"
      ],
      "a": 1,
      "x": "The Standard SKU is static, supports zones, and is secure by default. Basic was retired on 30 Sept 2025.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-addresses"
    },
    {
      "id": "n11",
      "t": "vnet",
      "type": "s",
      "q": "You assign a Standard public IP to a VM's NIC with no NSG. Can you RDP from the internet?",
      "o": [
        "Yes, the default inbound rule on a Standard public IP admits management traffic",
        "No, inbound RDP needs an NSG allowance",
        "Only on port 443",
        "Only with Bastion"
      ],
      "a": 1,
      "x": "Standard SKU public IPs block inbound traffic unless an NSG explicitly allows it.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-addresses"
    },
    {
      "id": "n12",
      "t": "vnet",
      "type": "s",
      "q": "VMs in a private subnet with defaultOutboundAccess set to false cannot download operating-system updates. No public IP, NAT gateway, or load balancer is configured. Which change gives the subnet explicit outbound internet connectivity?",
      "o": [
        "Add an NSG allow rule to Internet",
        "Associate a NAT gateway",
        "Associate a route table with an explicit Internet next hop and no outbound address",
        "Add a service endpoint"
      ],
      "a": 1,
      "x": "Associate a NAT gateway with a public IP or public IP prefix. The subnet lacks default outbound access. Its configuration and the network API version used at creation determine the default.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access"
    },
    {
      "id": "n13",
      "t": "vnet",
      "type": "s",
      "q": "Which Network Watcher tool tells you whether a packet from VM1 to 10.1.2.4:1433 is allowed or denied, and which NSG rule decided it?",
      "o": [
        "Next hop",
        "IP flow verify",
        "Packet capture",
        "Topology"
      ],
      "a": 1,
      "x": "IP flow verify checks a 5-tuple against effective NSG rules and returns the matching rule.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview"
    },
    {
      "id": "n14",
      "t": "vnet",
      "type": "s",
      "q": "Traffic from VM1 to an on-premises range seems to go to the wrong place. Which tool shows the next hop type and IP for a given destination?",
      "o": [
        "IP flow verify",
        "Next hop",
        "Connection monitor",
        "NSG diagnostics"
      ],
      "a": 1,
      "x": "Next hop shows the effective route (UDR, system, or BGP), next hop type, and address.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/network-watcher/next-hop-overview"
    },
    {
      "id": "n15",
      "t": "vnet",
      "type": "s",
      "q": "You need a one-time end-to-end test from VM1 to sql1.contoso.com on port 1433 that reports latency and where the connection fails. Which tool?",
      "o": [
        "Connection troubleshoot",
        "Connection monitor",
        "IP flow verify for the destination port on the source NIC",
        "Traffic Analytics"
      ],
      "a": 0,
      "x": "Connection troubleshoot = an ad hoc check. Connection monitor = continuous monitoring over time.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/network-watcher/connection-troubleshoot-overview"
    },
    {
      "id": "n16",
      "t": "vnet",
      "type": "s",
      "q": "A route table is in West Europe. You want to associate it with a subnet of a VNet in North Europe. Result?",
      "o": [
        "Association succeeds after both VNets enable remote gateway transit",
        "Association fails across regions",
        "Works only with global peering",
        "Works if you add BGP"
      ],
      "a": 1,
      "x": "Route tables must be in the same region and subscription as the VNet.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/manage-route-table"
    },
    {
      "id": "n17",
      "t": "nsg",
      "type": "s",
      "q": "NSG-Subnet allows TCP 3389 from the internet (priority 100). NSG-NIC on VM1 has no custom rules. Can you RDP to VM1 from the internet (it has a public IP)?",
      "o": [
        "Yes, the subnet allow rule has a lower number than the NIC’s default deny",
        "No, the NIC-level NSG denies inbound RDP",
        "Only if the public IP is Basic",
        "Yes, NIC NSGs only filter outbound"
      ],
      "a": 1,
      "x": "Both NSGs must allow inbound traffic. The NIC NSG's default rules only allow VNet and load balancer traffic.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works"
    },
    {
      "id": "n18",
      "t": "nsg",
      "type": "s",
      "q": "An NSG has: priority 200 Allow TCP 80 from Any; priority 150 Deny TCP 80 from 203.0.113.0/24. A client at 203.0.113.10 connects on port 80. Result?",
      "o": [
        "Allowed",
        "Denied",
        "Depends on rule creation order",
        "Allowed only via HTTPS"
      ],
      "a": 1,
      "x": "The lowest priority number is processed first. 150 matches and denies, so evaluation stops.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
    },
    {
      "id": "n19",
      "t": "nsg",
      "type": "s",
      "q": "You need rules like 'Web servers may connect to DB servers on 1433' that still apply automatically when new VMs are added. What should you use?",
      "o": [
        "Service tags",
        "Application security groups",
        "Route tables",
        "Service tags for the application and database workloads"
      ],
      "a": 1,
      "x": "ASGs group NICs by role. Rules reference ASGs, so new NICs added to an ASG inherit the rule.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups"
    },
    {
      "id": "n20",
      "t": "nsg",
      "type": "s",
      "q": "You try to add a NIC in VNet2 to an application security group that already contains NICs from VNet1. What happens?",
      "o": [
        "Accepted when the two VNets share a subscription and address space",
        "Rejected because the NICs span VNets",
        "It works if VNets are peered",
        "It works if the ASG is global"
      ],
      "a": 1,
      "x": "All network interfaces in an ASG must belong to the same virtual network.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups"
    },
    {
      "id": "n21",
      "t": "nsg",
      "type": "s",
      "q": "Outbound traffic from VM1 is evaluated by NSG-NIC and NSG-Subnet. In what order?",
      "o": [
        "Subnet NSG, then NIC NSG",
        "NIC NSG, then subnet NSG",
        "Only the NIC NSG",
        "Only the subnet NSG"
      ],
      "a": 1,
      "x": "Inbound: subnet → NIC. Outbound: NIC → subnet.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works"
    },
    {
      "id": "n22",
      "t": "nsg",
      "type": "s",
      "q": "Allow outbound HTTPS from VMs to Azure Storage in West Europe only, without maintaining IP lists. What do you use as the destination in the NSG rule?",
      "o": [
        "AzureCloud.WestEurope as the destination of the HTTPS rule",
        "Storage.WestEurope",
        "VirtualNetwork",
        "AzureCloud"
      ],
      "a": 1,
      "x": "Regional service tags are maintained by Microsoft.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/service-tags-overview"
    },
    {
      "id": "n23",
      "t": "nsg",
      "type": "s",
      "q": "Which inbound traffic is allowed by NSG default rules?",
      "o": [
        "All internet traffic on 443",
        "VirtualNetwork and AzureLoadBalancer traffic",
        "RDP from anywhere",
        "VirtualNetwork and Internet traffic to a NIC with a Standard public IP"
      ],
      "a": 1,
      "x": "Default inbound rules: AllowVNetInBound (65000), AllowAzureLoadBalancerInBound (65001), DenyAllInBound (65500).",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
    },
    {
      "id": "n24",
      "t": "nsg",
      "type": "s",
      "q": "Admins must RDP to VMs without public IPs, using only a browser and TLS 443. What should you deploy?",
      "o": [
        "A VPN gateway",
        "Azure Bastion",
        "A NAT gateway",
        "A load balancer inbound NAT rule"
      ],
      "a": 1,
      "x": "Bastion provides RDP/SSH in the portal over TLS without exposing VMs publicly.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison"
    },
    {
      "id": "n25",
      "t": "nsg",
      "type": "s",
      "q": "You create a subnet for Azure Bastion called 'BastionSubnet' with prefix /27. Deployment fails. Why?",
      "o": [
        "Use AzureBastionSubnet with at least a /26",
        "Rename it AzureBastionSubnet and retain the existing /27 prefix",
        "Bastion needs a NAT gateway",
        "The subnet needs a service endpoint"
      ],
      "a": 0,
      "x": "Required: the name AzureBastionSubnet and at least /26.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/bastion/configuration-settings"
    },
    {
      "id": "n26",
      "t": "nsg",
      "type": "s",
      "q": "Admins want to connect to VMs using the native SSH client on their workstations via <code>az network bastion ssh</code>. Minimum Bastion SKU?",
      "o": [
        "Developer",
        "Basic",
        "Standard",
        "Premium"
      ],
      "a": 2,
      "x": "Native client support (and shareable links, IP-based connections, host scaling) needs Standard or higher.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison"
    },
    {
      "id": "n27",
      "t": "nsg",
      "type": "s",
      "q": "Compliance requires recording all Bastion RDP/SSH sessions. Which SKU?",
      "o": [
        "Basic",
        "Standard",
        "Premium",
        "Developer"
      ],
      "a": 2,
      "x": "Session recording is a Premium feature.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison"
    },
    {
      "id": "n28",
      "t": "nsg",
      "type": "s",
      "q": "Bastion is deployed in the hub VNet. VMs are in peered spoke VNets. Which SKU supports connecting to the spoke VMs at the lowest cost with a dedicated host?",
      "o": [
        "Developer",
        "Basic",
        "Standard",
        "Premium"
      ],
      "a": 1,
      "x": "Basic and higher support VMs in peered VNets. Developer doesn't.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison"
    },
    {
      "id": "n29",
      "t": "nsg",
      "type": "s",
      "q": "You enable a service endpoint for Microsoft.Sql on Subnet1. What source IP does Azure SQL see from VMs in Subnet1?",
      "o": [
        "The VM's public IP",
        "The VM’s private address",
        "The NAT gateway IP",
        "The public IP associated with the outbound SNAT configuration"
      ],
      "a": 1,
      "x": "With a service endpoint, the service sees the private source IP and VNet/subnet identity, which lets VNet firewall rules work.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
    },
    {
      "id": "n30",
      "t": "nsg",
      "type": "s",
      "q": "You must prevent data exfiltration so VMs can reach ONLY a specific storage account, not any account in the region, via service endpoints. What should you add?",
      "o": [
        "A service endpoint policy",
        "A service tag limited to Storage in the account’s region",
        "A private DNS zone",
        "A route to Internet"
      ],
      "a": 0,
      "x": "Service endpoint policies restrict service endpoint traffic to specific storage accounts. Private endpoints are the other common answer.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoint-policies-overview"
    },
    {
      "id": "n31",
      "t": "dnslb",
      "type": "s",
      "q": "You created the public zone contoso.com in Azure DNS, but the internet still resolves the old records. What should you do?",
      "o": [
        "Replace the NS record set in Azure DNS with the registrar’s name servers",
        "Delegate the zone at the registrar",
        "Create an A record for @",
        "Link the zone to a VNet"
      ],
      "a": 1,
      "x": "The zone must be delegated: the parent/registrar NS records must point to Azure's name servers.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/dns/dns-delegate-domain-azure-dns"
    },
    {
      "id": "n32",
      "t": "dnslb",
      "type": "s",
      "q": "The apex contoso.com must point to an Azure Front Door endpoint, and follow IP changes automatically. What record should you create?",
      "o": [
        "CNAME @ → endpoint",
        "An apex alias to Front Door",
        "A record with a fixed IP",
        "An apex A record pointing to the currently resolved Front Door address"
      ],
      "a": 1,
      "x": "Apex can't have a CNAME. Azure DNS alias records support the apex and track the target resource.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/dns/dns-alias"
    },
    {
      "id": "n33",
      "t": "dnslb",
      "type": "s",
      "q": "VMs in VNet1 must automatically register their hostnames in private zone corp.contoso.com. What should you configure?",
      "o": [
        "Enable auto-registration on the VNet link",
        "A custom DNS server on VNet1",
        "Enable auto-registration on each VM’s network security group",
        "An A record per VM manually"
      ],
      "a": 0,
      "x": "Private zone VNet links with auto-registration create and remove VM records automatically.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/dns/private-dns-autoregistration"
    },
    {
      "id": "n34",
      "t": "dnslb",
      "type": "s",
      "q": "VNet1 already has auto-registration enabled on a link to zone1.local. You try to enable auto-registration for VNet1 on zone2.local. Result?",
      "o": [
        "Accepted when each registration link has a distinct link resource name",
        "Rejected: one registration zone per VNet",
        "Works if zones are in different RGs",
        "Replaces zone1 automatically"
      ],
      "a": 1,
      "x": "A VNet can have only one private DNS zone with auto-registration. It can still have resolution-only links to others.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/dns/private-dns-autoregistration"
    },
    {
      "id": "n35",
      "t": "dnslb",
      "type": "s",
      "q": "What is the IP address of the Azure-provided DNS resolver, used by default in VNets?",
      "o": [
        "10.0.0.2",
        "168.63.129.16",
        "169.254.169.254",
        "8.8.8.8"
      ],
      "a": 1,
      "x": "168.63.129.16 is Azure's virtual public IP for DNS, health probes, and more. 169.254.169.254 is the Instance Metadata Service.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/what-is-ip-address-168-63-129-16"
    },
    {
      "id": "n36",
      "t": "dnslb",
      "type": "s",
      "q": "You need to load balance TCP 1433 across two SQL VMs from inside the VNet only. What should you deploy?",
      "o": [
        "Public Standard Load Balancer",
        "Internal Standard Load Balancer",
        "Application Gateway",
        "Public Standard Load Balancer with a private backend pool"
      ],
      "a": 1,
      "x": "Internal (private frontend) load balancer for non-HTTP traffic inside the VNet.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/components"
    },
    {
      "id": "n37",
      "t": "dnslb",
      "type": "s",
      "q": "Requests for /images/* must go to one backend pool and /api/* to another, with WAF protection. Which service?",
      "o": [
        "Azure Load Balancer",
        "Application Gateway WAF_v2",
        "Traffic Manager",
        "Standard Load Balancer with separate backend pools per URL path"
      ],
      "a": 1,
      "x": "Path-based routing and WAF are Layer 7 features of Application Gateway (or Front Door for global).",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/application-gateway/features"
    },
    {
      "id": "n38",
      "t": "dnslb",
      "type": "s",
      "q": "A client must always be sent to the same backend VM for the session. Load Balancer setting?",
      "o": [
        "Session persistence: None",
        "Client IP session persistence",
        "Floating IP enabled on the load-balancing rule",
        "Idle timeout 30 min"
      ],
      "a": 1,
      "x": "Client IP (2-tuple) or Client IP and protocol (3-tuple). None = 5-tuple hash.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts"
    },
    {
      "id": "n39",
      "t": "dnslb",
      "type": "s",
      "q": "All backend VMs of a Standard Load Balancer show as unhealthy. The app works when you test locally on each VM. A custom NSG rule at priority 100 denies all inbound traffic not from the VNet. Cause?",
      "o": [
        "The NSG denies the load balancer probe",
        "The probe requires an inbound allow from the frontend public IP",
        "The backend pool must be in another VNet",
        "Session persistence is misconfigured"
      ],
      "a": 0,
      "x": "Probe traffic comes from the AzureLoadBalancer tag. A higher-priority deny overrides the default allow rule 65001.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview"
    },
    {
      "id": "n40",
      "t": "dnslb",
      "type": "s",
      "q": "You need RDP to VM2 behind a public load balancer using port 50002 on the frontend IP. What should you configure?",
      "o": [
        "A load balancing rule on 3389",
        "An inbound NAT rule for VM2",
        "An outbound rule",
        "A load-balancing rule sending frontend port 50002 to the full backend pool"
      ],
      "a": 1,
      "x": "Inbound NAT rules map a frontend port to a specific backend VM and port.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/components"
    },
    {
      "id": "n41",
      "t": "dnslb",
      "type": "s",
      "q": "Two NVAs need a load balancer that forwards TCP and UDP flows on every port for high availability. What should you use?",
      "o": [
        "Public LB with multiple rules",
        "Internal Standard LB with HA ports",
        "Application Gateway",
        "A Standard public frontend with a single wildcard inbound NAT rule"
      ],
      "a": 1,
      "x": "HA ports load-balance all TCP/UDP flows on all ports. Available on internal Standard LB.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-ha-ports-overview"
    },
    {
      "id": "n42",
      "t": "dnslb",
      "type": "s",
      "q": "Which Standard Load Balancer metric helps determine whether the frontend is reachable and serving traffic in the data path?",
      "o": [
        "Health probe status",
        "Data path availability",
        "SNAT connection count",
        "Used SNAT ports grouped by frontend IP address"
      ],
      "a": 1,
      "x": "Data path availability measures the load-balancer frontend's data path health. Health probe status shows backend health.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-standard-diagnostics"
    },
    {
      "id": "n43",
      "t": "vnet",
      "type": "h",
      "q": "Select the correct peering option for each requirement (hub VNet H, spoke VNet S; H has a VPN gateway).",
      "parts": [
        {
          "l": "On H→S peering, to let S use H's gateway",
          "o": [
            "Allow gateway transit",
            "Use remote gateways",
            "Allow forwarded traffic"
          ],
          "a": 0
        },
        {
          "l": "On S→H peering, to use H's gateway",
          "o": [
            "Allow gateway transit",
            "Use remote gateways",
            "Allow forwarded traffic"
          ],
          "a": 1
        },
        {
          "l": "On S→H peering, accept traffic forwarded by an NVA in H (not originating in H)",
          "o": [
            "Allow gateway transit",
            "Use remote gateways",
            "Allow forwarded traffic"
          ],
          "a": 2
        }
      ],
      "x": "Gateway transit is offered by the hub and used by the spoke. Forwarded traffic allows packets not originating in the peer VNet.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-peering-gateway-transit"
    },
    {
      "id": "n44",
      "t": "nsg",
      "type": "o",
      "q": "You need a storage account reachable only through a private IP from VNet1. Arrange the steps.",
      "items": [
        "Create a private endpoint for the blob sub-resource in a VNet1 subnet",
        "Integrate with the private DNS zone privatelink.blob.core.windows.net and link it to VNet1",
        "Set the storage account's public network access to Disabled",
        "Test name resolution and access from a VM in VNet1"
      ],
      "pool": [
        "Enable a Microsoft.Storage service endpoint",
        "Add a route 0.0.0.0/0 to the private endpoint"
      ],
      "x": "Private endpoint → DNS → lock down public access → validate.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints"
    },
    {
      "id": "n45",
      "t": "vnet",
      "type": "s",
      "q": "Which statement about global VNet peering is correct?",
      "o": [
        "It requires a VPN gateway",
        "Cross-region traffic stays on Microsoft’s backbone",
        "Cross-region traffic requires gateway transit to remain on the Microsoft backbone",
        "It's only supported within a geography"
      ],
      "a": 1,
      "x": "Global peering connects VNets across regions over the Microsoft backbone. It's still non-transitive.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
    },
    {
      "id": "sN1_1",
      "d": "network",
      "t": "nsg",
      "type": "yn",
      "group": "sN1",
      "gi": 0,
      "gn": 3,
      "stem": "VM1 and VM2 are in Subnet1. You must ensure <b>VM2 can't be reached by VM1 on any port</b>, while other VNet traffic to VM2 still works.",
      "q": "On VM2's NIC NSG, add an inbound Deny rule from VM1's IP, any port, at priority 100.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 0,
      "x": "The NIC NSG applies to VM2's inbound traffic, even within the same subnet. Priority 100 beats AllowVNetInBound.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works"
    },
    {
      "id": "sN1_2",
      "d": "network",
      "t": "nsg",
      "type": "yn",
      "group": "sN1",
      "gi": 1,
      "gn": 3,
      "stem": "VM1 and VM2 are in Subnet1. You must ensure <b>VM2 can't be reached by VM1 on any port</b>, while other VNet traffic to VM2 still works.",
      "q": "Create a route table with a route to VM2's IP with next hop None, associated to Subnet1.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "That would drop traffic to VM2 from ALL VMs in Subnet1, not just VM1.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
    },
    {
      "id": "sN1_3",
      "d": "network",
      "t": "nsg",
      "type": "yn",
      "group": "sN1",
      "gi": 2,
      "gn": 3,
      "stem": "VM1 and VM2 are in Subnet1. You must ensure <b>VM2 can't be reached by VM1 on any port</b>, while other VNet traffic to VM2 still works.",
      "q": "On the subnet NSG, add an outbound Deny rule from VM1 to VM2 at priority 100.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 0,
      "x": "The subnet NSG's outbound rules apply to traffic leaving VM1. Denying VM1→VM2 blocks it.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works"
    },
    {
      "id": "m01",
      "t": "monitor",
      "type": "s",
      "q": "You need to analyze a storage account's <b>StorageRead/StorageWrite</b> resource logs with KQL. Nothing appears in Log Analytics. What is missing?",
      "o": [
        "A subscription Activity log export filtered to the storage account’s resource group",
        "A diagnostic setting on the blob service",
        "Install the Azure Monitor Agent",
        "Enable the activity log"
      ],
      "a": 1,
      "x": "Resource logs aren't collected until a diagnostic setting routes them.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
    },
    {
      "id": "m02",
      "t": "monitor",
      "type": "s",
      "q": "Who deleted a public IP in the production subscription last week? Where do you look first?",
      "o": [
        "Resource logs of the public IP",
        "Subscription Activity log",
        "Resource logs collected from the virtual network gateway",
        "Network Watcher topology"
      ],
      "a": 1,
      "x": "Control-plane operations (create/update/delete) are in the Activity log, kept for 90 days.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/platform/activity-log"
    },
    {
      "id": "m03",
      "t": "monitor",
      "type": "s",
      "q": "Audit requires keeping activity log events for 2 years and querying them with KQL. What should you do?",
      "o": [
        "Nothing; the activity log keeps 2 years",
        "Export Activity log to a workspace with two-year retention",
        "Extend the subscription Activity log retention to two years and query it in place",
        "Export from the portal monthly"
      ],
      "a": 1,
      "x": "Send the subscription Activity log to Log Analytics and configure two years of interactive retention on AzureActivity. The built-in Activity log holds 90 days. The workspace supports the required KQL queries.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/platform/activity-log"
    },
    {
      "id": "m04",
      "t": "monitor",
      "type": "s",
      "q": "You need <b>memory usage</b> and Windows Event logs from VMs in Log Analytics. What should you deploy?",
      "o": [
        "Diagnostic settings on the VM resource",
        "Azure Monitor Agent and a DCR",
        "Log Analytics (MMA) agent",
        "VM platform diagnostics exported to the Log Analytics workspace"
      ],
      "a": 1,
      "x": "Guest OS data needs AMA + DCR. The legacy MMA agent is retired. Platform metrics don't include guest memory.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/data-collection"
    },
    {
      "id": "m05",
      "t": "monitor",
      "type": "s",
      "q": "You must be alerted when anyone deletes a VM in Sub1. Which alert type?",
      "o": [
        "A metric alert for a sustained drop in VM availability",
        "Log search alert on Perf",
        "An Activity log alert for VM deletion",
        "Smart detection"
      ],
      "a": 2,
      "x": "Activity log alerts fire on control-plane operations.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-types"
    },
    {
      "id": "m06",
      "t": "monitor",
      "type": "s",
      "q": "Alerts should notify the on-call team by SMS and also start an Automation runbook. Where do you configure these actions?",
      "o": [
        "Alert processing rule",
        "Action group",
        "Diagnostic setting",
        "Log Analytics workspace"
      ],
      "a": 1,
      "x": "An action group defines notifications (email/SMS/push/voice) and actions (runbook, Function, Logic App, webhook, ITSM, Event Hub).",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
    },
    {
      "id": "m07",
      "t": "monitor",
      "type": "s",
      "q": "During a planned maintenance window every Saturday 22:00–02:00, alert notifications for RG-Prod must be suppressed without disabling the alert rules. What should you create?",
      "o": [
        "An action group with no receivers",
        "A scheduled alert processing rule",
        "A resource lock",
        "A recurring mute interval on the email receiver in the action group"
      ],
      "a": 1,
      "x": "Alert processing rules can suppress actions (or add action groups) on a schedule and scope.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
    },
    {
      "id": "m08",
      "t": "monitor",
      "type": "s",
      "q": "How long are platform metrics retained in Azure Monitor by default?",
      "o": [
        "30 days",
        "90 days",
        "93 days",
        "1 year"
      ],
      "a": 2,
      "x": "Platform metrics are kept 93 days. Metrics explorer can chart up to 30 days per view.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/data-platform-metrics"
    },
    {
      "id": "m09",
      "t": "monitor",
      "type": "s",
      "q": "What does this query return?<pre>Heartbeat\n| summarize LastSeen = max(TimeGenerated) by Computer\n| where LastSeen &lt; ago(15m)</pre>",
      "o": [
        "Computers with a heartbeat in the last 15 minutes",
        "Computers last seen over 15 minutes ago",
        "The number of heartbeats per computer",
        "Computers that missed a heartbeat at any time during the last 15 minutes"
      ],
      "a": 1,
      "x": "summarize max(TimeGenerated) gets the last heartbeat per computer. The where keeps those older than 15 minutes, i.e. probably offline.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/reference/queries/heartbeat"
    },
    {
      "id": "m10",
      "t": "monitor",
      "type": "h",
      "q": "Complete the KQL to chart average CPU per computer in 5-minute bins over the last day.",
      "parts": [
        {
          "l": "Table",
          "o": [
            "Perf",
            "Heartbeat",
            "AzureActivity"
          ],
          "a": 0
        },
        {
          "l": "Filter",
          "o": [
            "| where CounterName == \"% Processor Time\"",
            "| where OperationName == \"CPU\"",
            "| project CPU"
          ],
          "a": 0
        },
        {
          "l": "Aggregate",
          "o": [
            "| summarize avg(CounterValue) by Computer, bin(TimeGenerated, 5m)",
            "| count by Computer",
            "| top 5 by CounterValue"
          ],
          "a": 0
        },
        {
          "l": "Visualize",
          "o": [
            "| render timechart",
            "| render piechart",
            "| take 5"
          ],
          "a": 0
        }
      ],
      "x": "Perf → where → summarize avg by bin → render timechart.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/kusto/query/bin-function"
    },
    {
      "id": "m11",
      "t": "monitor",
      "type": "s",
      "q": "An existing VM Insights Map shows processes and their connections. Which legacy component supplied that dependency data?",
      "o": [
        "Dependency agent",
        "Network Watcher extension",
        "Azure Monitor Agent’s performance counter data source",
        "Guest configuration extension"
      ],
      "a": 0,
      "x": "The Dependency Agent supplied process and connection data. Portal onboarding for new VMs ended in September 2025, and the Map and agent retire in June 2028. VM performance monitoring with Azure Monitor Agent continues.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/vminsights-maps-retirement"
    },
    {
      "id": "m12",
      "t": "monitor",
      "type": "s",
      "q": "You need to continuously measure latency and packet loss between an Azure VM and an on-premises server over time, with alerts. Which tool?",
      "o": [
        "Connection troubleshoot",
        "Connection monitor",
        "IP flow verify",
        "Packet capture"
      ],
      "a": 1,
      "x": "Connection monitor provides continuous, scheduled tests with metrics and alerts between Azure and on-prem endpoints.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/network-watcher/connection-monitor-overview"
    },
    {
      "id": "m13",
      "t": "monitor",
      "type": "s",
      "q": "You want to log IP traffic flowing through a VNet for security analysis. NSG flow log creation is blocked. What should you use?",
      "o": [
        "Virtual network flow logs",
        "Network Watcher connection monitors targeting each subnet prefix",
        "Packet capture on every VM",
        "Diagnostic settings on the VNet"
      ],
      "a": 0,
      "x": "VNet flow logs replace NSG flow logs (NSG flow logs retire 30 Sept 2027 and new ones can't be created).",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/network-watcher/vnet-flow-logs-overview"
    },
    {
      "id": "m14",
      "t": "monitor",
      "type": "s",
      "q": "An alert rule triggers on 'Percentage CPU > 80' averaged over 5 minutes, evaluated every minute. What type of alert is this?",
      "o": [
        "Log search alert",
        "Metric alert",
        "Activity log alert",
        "Service health alert"
      ],
      "a": 1,
      "x": "A threshold on a platform metric = metric alert.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-create-metric-alert-rule"
    },
    {
      "id": "m15",
      "t": "monitor",
      "type": "s",
      "q": "How many diagnostic settings can you create on a single resource?",
      "o": [
        "1",
        "3",
        "5",
        "Unlimited"
      ],
      "a": 2,
      "x": "Up to five diagnostic settings per resource.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
    },
    {
      "id": "m16",
      "t": "monitor",
      "type": "s",
      "q": "You want to be notified when an Azure outage in West Europe affects services you use. What should you configure?",
      "o": [
        "Resource health alert",
        "An Azure Service Health alert",
        "Metric alert on availability",
        "A resource health alert on the subscription’s recovery vault"
      ],
      "a": 1,
      "x": "Service Health alerts cover Azure incidents, planned maintenance, and advisories for your regions and services.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/service-health/alerts-activity-log-service-notifications-portal"
    },
    {
      "id": "m17",
      "t": "monitor",
      "type": "s",
      "q": "Which Insights view shows capacity, transactions, latency, and availability across all your storage accounts?",
      "o": [
        "Application Insights availability tests grouped by resource",
        "Storage insights",
        "Network insights",
        "Application Insights"
      ],
      "a": 1,
      "x": "Azure Monitor Storage insights gives a unified view across accounts.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-insights-overview"
    },
    {
      "id": "m18",
      "t": "backup",
      "type": "s",
      "q": "You need to back up Azure VMs in West Europe. Where must the Recovery Services vault be?",
      "o": [
        "The paired region selected for the vault’s redundant storage",
        "West Europe",
        "The paired region North Europe",
        "A global location"
      ],
      "a": 1,
      "x": "For Azure VM backup, the vault must be in the same region as the VMs.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
    },
    {
      "id": "m19",
      "t": "backup",
      "type": "s",
      "q": "You need to back up Azure <b>managed disks</b> with snapshots and <b>Azure Blobs</b> (operational backup). Which vault?",
      "o": [
        "Recovery Services vault",
        "Backup vault",
        "Key Vault",
        "Either, same features"
      ],
      "a": 1,
      "x": "Backup vault handles Azure Disks, Blobs, PostgreSQL, AKS. The Recovery Services vault handles VMs, Files, SQL/HANA in VMs, MARS, ASR.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-vault-overview"
    },
    {
      "id": "m20",
      "t": "backup",
      "type": "s",
      "q": "You want to change a vault's storage redundancy from GRS to LRS. VMs are already protected. What happens?",
      "o": [
        "Change the vault redundancy when all scheduled backup jobs are idle",
        "Use a new vault for LRS protection",
        "It changes after the next backup",
        "Only Microsoft support can change it"
      ],
      "a": 1,
      "x": "Vault storage redundancy must be set before protecting any item.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-create-recovery-services-vault"
    },
    {
      "id": "m21",
      "t": "backup",
      "type": "s",
      "q": "You must be able to restore VMs in the paired region if the primary region is down. What do you need?",
      "o": [
        "A ZRS vault with cross-subscription restore enabled for its policies",
        "A GRS vault with Cross Region Restore",
        "Site Recovery only",
        "A second vault in the paired region"
      ],
      "a": 1,
      "x": "Cross Region Restore needs a GRS vault with CRR enabled.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-create-recovery-services-vault"
    },
    {
      "id": "m22",
      "t": "backup",
      "type": "s",
      "q": "A user deleted three files on a VM that's backed up daily. You must restore only those files quickly. What should you use?",
      "o": [
        "Restore VM → Replace existing",
        "File Recovery from a recovery point",
        "Restore the OS disk with Replace existing and browse the guest filesystem",
        "Cross region restore"
      ],
      "a": 1,
      "x": "File recovery mounts a recovery point as local drives so you can copy files.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm"
    },
    {
      "id": "m23",
      "t": "backup",
      "type": "s",
      "q": "You need to restore a VM but change its size and network before it's created. Which restore option?",
      "o": [
        "Create a new VM and select its new size in the restore job",
        "Restore disks",
        "Replace existing",
        "File recovery"
      ],
      "a": 1,
      "x": "Restore disks gives you managed disks and a template to customize.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
    },
    {
      "id": "m24",
      "t": "backup",
      "type": "s",
      "q": "A Trusted Launch VM must be backed up every 4 hours. Which policy type?",
      "o": [
        "Standard policy",
        "Enhanced policy",
        "MARS policy",
        "Snapshot policy in Backup vault"
      ],
      "a": 1,
      "x": "Enhanced policy supports snapshots as often as every four hours. The backup interval determines the choice. Standard policy also supports Trusted Launch through supported CLI, PowerShell, and REST versions.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-enhanced-policy"
    },
    {
      "id": "m25",
      "t": "backup",
      "type": "s",
      "q": "You stop protection for a VM and delete its backup data. What protects you if this was malicious?",
      "o": [
        "A CanNotDelete lock inherited from the backup vault’s resource group",
        "Vault soft delete",
        "Resource locks",
        "Vault encryption"
      ],
      "a": 1,
      "x": "Soft delete retains deleted backup data for 14 days at no charge. Immutable vaults and multi-user authorization add more protection.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-security-feature-cloud"
    },
    {
      "id": "m26",
      "t": "backup",
      "type": "s",
      "q": "You try to delete a Recovery Services vault and it fails. What is the most likely reason?",
      "o": [
        "Protected or soft-deleted backup items remain",
        "The vault uses geo-redundant storage with a secondary region assigned",
        "It has a diagnostic setting",
        "The vault is in use by Advisor"
      ],
      "a": 0,
      "x": "A vault can't be deleted while it has protected or soft-deleted items (and other dependencies like private endpoints).",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-delete-vault"
    },
    {
      "id": "m27",
      "t": "backup",
      "type": "s",
      "q": "You will replicate VMs from West Europe to North Europe. Which vault location keeps failover available during a source-region outage and avoids a dependency on a third region?",
      "o": [
        "West Europe",
        "North Europe",
        "The paired region of the resource group that contains the source VM",
        "Both regions"
      ],
      "a": 1,
      "x": "Place the vault in North Europe for this design. A supported third region is also possible, but an outage there can prevent failover management operations.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/reliability/reliability-site-recovery"
    },
    {
      "id": "m28",
      "t": "backup",
      "type": "s",
      "q": "You need to validate your DR plan without affecting production replication or users. What should you do?",
      "o": [
        "Planned failover",
        "Test failover to an isolated VNet",
        "Unplanned failover",
        "Planned failover to the recovery network with replication enabled"
      ],
      "a": 1,
      "x": "A test failover creates VMs in a test network from replicated data. Production keeps replicating.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-dr-drill"
    },
    {
      "id": "m29",
      "t": "backup",
      "type": "o",
      "q": "The primary region is down. Arrange the Site Recovery steps to run the app in the DR region and later return.",
      "items": [
        "Failover to the target region",
        "Commit the failover",
        "Re-protect (replicate from DR back to primary)",
        "Failback to the primary region"
      ],
      "pool": [
        "Test failover",
        "Disable replication"
      ],
      "x": "Failover → commit → re-protect → failback.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-failover-failback"
    },
    {
      "id": "m30",
      "t": "backup",
      "type": "s",
      "q": "You need Azure Backup reports on backup items, jobs, and storage across vaults. What must you configure first?",
      "o": [
        "Enable diagnostic settings on the workspace and select each vault as a destination",
        "Export each vault’s diagnostics to a shared workspace",
        "A Backup vault",
        "Alert processing rules"
      ],
      "a": 1,
      "x": "Backup reports read data from Log Analytics, which the vaults send via diagnostic settings.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/configure-reports"
    },
    {
      "id": "m31",
      "t": "backup",
      "type": "s",
      "q": "You need to back up files from an on-premises Windows server directly to Azure without a backup server. What do you install?",
      "o": [
        "MARS agent",
        "MABS",
        "Azure Monitor Agent",
        "Mobility service"
      ],
      "a": 0,
      "x": "The Microsoft Azure Recovery Services (MARS) agent backs up files, folders, and system state to a Recovery Services vault.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-windows-with-mars-agent"
    },
    {
      "id": "m32",
      "t": "backup",
      "type": "s",
      "q": "Which vault can back up Azure file shares?",
      "o": [
        "Backup vault",
        "Recovery Services vault",
        "Both",
        "Neither; use snapshots only"
      ],
      "a": 1,
      "x": "Azure Files backup is configured in a Recovery Services vault.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/azure-file-share-backup-overview"
    },
    {
      "id": "m33",
      "t": "backup",
      "type": "s",
      "q": "In a Site Recovery replication policy, what does 'App-consistent snapshot frequency: 4 hours' control?",
      "o": [
        "The maximum tolerable failover downtime",
        "The application-consistent snapshot interval",
        "The interval between crash-consistent recovery points on the replica",
        "The retention of recovery points"
      ],
      "a": 1,
      "x": "Crash-consistent points are created every few minutes. App-consistent points follow this frequency.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-architecture"
    },
    {
      "id": "m34",
      "t": "monitor",
      "type": "h",
      "q": "Select the right feature for each requirement.",
      "parts": [
        {
          "l": "Send an email and SMS when an alert fires",
          "o": [
            "Action group",
            "Alert processing rule",
            "Diagnostic setting"
          ],
          "a": 0
        },
        {
          "l": "Route storage account logs to Log Analytics",
          "o": [
            "Action group",
            "Alert processing rule",
            "Diagnostic setting"
          ],
          "a": 2
        },
        {
          "l": "Stop notifications during a maintenance window",
          "o": [
            "Action group",
            "Alert processing rule",
            "Diagnostic setting"
          ],
          "a": 1
        }
      ],
      "x": "An action group delivers email and SMS. A diagnostic setting sends logs to a workspace. A scheduled alert processing rule suppresses the actions while the alert itself still fires.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
    },
    {
      "id": "sM1_1",
      "d": "monitor",
      "t": "backup",
      "type": "yn",
      "group": "sM1",
      "gi": 0,
      "gn": 3,
      "stem": "VM1 is backed up daily to a Recovery Services vault. Requirement: <b>restore VM1 to the state of yesterday while keeping the same VM (name, NIC, IP).</b>",
      "q": "You use the <b>Replace existing</b> restore option.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 0,
      "x": "Replace existing restores the disks and swaps them on the existing VM, keeping its configuration.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
    },
    {
      "id": "sM1_2",
      "d": "monitor",
      "t": "backup",
      "type": "yn",
      "group": "sM1",
      "gi": 1,
      "gn": 3,
      "stem": "VM1 is backed up daily to a Recovery Services vault. Requirement: <b>restore VM1 to the state of yesterday while keeping the same VM (name, NIC, IP).</b>",
      "q": "You use <b>Create new VM</b> with the name VM1.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "Create new VM needs a name that doesn't exist, and it creates a new NIC/IP.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
    },
    {
      "id": "sM1_3",
      "d": "monitor",
      "t": "backup",
      "type": "yn",
      "group": "sM1",
      "gi": 2,
      "gn": 3,
      "stem": "VM1 is backed up daily to a Recovery Services vault. Requirement: <b>restore VM1 to the state of yesterday while keeping the same VM (name, NIC, IP).</b>",
      "q": "You use <b>File Recovery</b> and copy all files back.",
      "o": [
        "Yes",
        "No"
      ],
      "a": 1,
      "x": "File recovery is for individual files. It doesn't restore the VM state (OS, registry, apps).",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm"
    },
    {
      "id": "i46",
      "sk": "I1",
      "t": "entra",
      "type": "s",
      "q": "You need to create 200 new member users from an HR spreadsheet with the least effort in the portal. What should you use?",
      "o": [
        "Bulk create users from CSV",
        "Bulk invite the spreadsheet entries and convert the invitations to members",
        "Entra Connect",
        "Create each user with New user"
      ],
      "a": 0,
      "x": "Bulk create downloads a CSV template, then creates member users from it. Bulk invite is for B2B guests.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/users-bulk-add"
    },
    {
      "id": "i47",
      "sk": "I1",
      "t": "entra",
      "type": "s",
      "q": "A project team needs a shared mailbox, a SharePoint site, and a Teams team, with membership managed in one place. Which group type?",
      "o": [
        "Security group",
        "Microsoft 365 group",
        "Distribution list",
        "Administrative unit"
      ],
      "a": 1,
      "x": "Microsoft 365 groups provide shared membership for a mailbox, a SharePoint site, and a team. Create the team using the group if a Teams workspace is required.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups"
    },
    {
      "id": "i48",
      "sk": "I2",
      "t": "entra",
      "type": "s",
      "q": "A dynamic group has the rule <code>user.department -eq \"Sales\"</code>. You want to add one contractor from Marketing to the group manually. What happens?",
      "o": [
        "Assign the contractor to a static group and nest it under the dynamic rule",
        "Change the rule to include the contractor",
        "Add them as the group owner to include them",
        "Nested groups solve it automatically"
      ],
      "a": 1,
      "x": "Dynamic groups don't accept manual members. Extend the rule (for example with -or user.userPrincipalName -eq …) or use an assigned group.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "i49",
      "sk": "I2",
      "t": "entra",
      "type": "s",
      "q": "An employee is on leave and must not sign in for 3 months, but their account and group memberships must be kept. What should you do?",
      "o": [
        "Delete the user and restore later",
        "Block sign-in for the user",
        "Revoke active sessions while leaving the account enabled for sign-in",
        "Remove the user from all groups"
      ],
      "a": 1,
      "x": "Blocking sign-in (accountEnabled = false) prevents authentication while keeping the object. A deleted user can only be restored within 30 days.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access"
    },
    {
      "id": "i50",
      "sk": "I2",
      "t": "entra",
      "type": "s",
      "q": "User8 was deleted 12 days ago. You must restore the user with their group memberships. What do you do?",
      "o": [
        "Recreate the user with the same UPN",
        "Restore from Users → Deleted users",
        "It's impossible after 7 days",
        "Restore from the Recycle Bin in Azure Backup"
      ],
      "a": 1,
      "x": "Deleted users are soft-deleted for 30 days and can be restored with their attributes and memberships.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/fundamentals/users-restore"
    },
    {
      "id": "i51",
      "sk": "I3",
      "t": "entra",
      "type": "s",
      "q": "You assign an Entra ID P1 license to a group of 120 users, but you only own 100 licenses. What happens?",
      "o": [
        "The group enters a pending state until all members can receive a license",
        "The remaining users get assignment errors",
        "No user gets a license",
        "Azure buys 20 more automatically"
      ],
      "a": 1,
      "x": "Group-based licensing assigns what's available and reports errors (not enough licenses) for the remaining users.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-groups-resolve-problems"
    },
    {
      "id": "i52",
      "sk": "I3",
      "t": "entra",
      "type": "s",
      "q": "Users should get Microsoft 365 E3 but <b>without</b> the Yammer/Viva Engage service. What should you do?",
      "o": [
        "Disable the service plan in the E3 assignment",
        "Buy a separate license without it",
        "Exclude the app from the group’s enterprise application assignments",
        "Remove users from Microsoft 365 groups"
      ],
      "a": 0,
      "x": "When assigning a license (directly or by group), you can turn off individual service plans.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users"
    },
    {
      "id": "i53",
      "sk": "I3",
      "t": "entra",
      "type": "s",
      "q": "Your tenant has only Entra ID Free and no Microsoft 365 plans that include it. You want licenses assigned automatically based on group membership. What do you need?",
      "o": [
        "Nothing, group-based licensing is free",
        "Entra ID P1 or a qualifying bundled license",
        "Entra ID P2 only",
        "An Azure subscription with the tenant attached as its billing directory"
      ],
      "a": 1,
      "x": "Group-based licensing requires P1 or a qualifying Microsoft 365/Office 365 plan.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing"
    },
    {
      "id": "i54",
      "sk": "I4",
      "t": "entra",
      "type": "s",
      "q": "Only partners from fabrikam.com and tailspin.com may be invited as guests. What should you configure?",
      "o": [
        "Conditional Access",
        "Allowlist the domains in external collaboration settings",
        "Create cross-tenant outbound access rules for both partner directories",
        "Cross-tenant synchronization"
      ],
      "a": 1,
      "x": "External collaboration settings include an allow list or deny list of domains for B2B invitations.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure"
    },
    {
      "id": "i55",
      "sk": "I4",
      "t": "entra",
      "type": "s",
      "q": "A guest lost access to their original email account and needs to sign in with a new address, keeping their permissions. What should you do?",
      "o": [
        "Delete and re-invite the guest",
        "Reset the guest’s redemption status",
        "Convert them to a member",
        "Update the guest object’s contact email and reissue its existing token"
      ],
      "a": 1,
      "x": "Resetting redemption status lets the guest redeem again (optionally with a new email) while keeping the object ID, group memberships, and role assignments.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/entra/external-id/reset-redemption-status"
    },
    {
      "id": "i56",
      "sk": "I11",
      "t": "governance",
      "type": "s",
      "q": "A FinOps analyst must add and change tags on all resources in a subscription, but must not modify the resources themselves. Least privilege?",
      "o": [
        "Contributor",
        "Tag Contributor",
        "Reader",
        "Resource Policy Contributor"
      ],
      "a": 1,
      "x": "Tag Contributor manages tags on entities without access to the entities themselves.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources"
    },
    {
      "id": "i57",
      "sk": "I11",
      "t": "governance",
      "type": "s",
      "q": "Which statement about Azure tags is correct?",
      "o": [
        "Tag names and values are both case-sensitive",
        "Names ignore case when matched; values are case-sensitive",
        "Tags are inherited by child resources",
        "Names preserve case distinctions and values match regardless of case"
      ],
      "a": 1,
      "x": "Names are case-insensitive for operations, values are case-sensitive. There are 50 tags per resource and no inheritance.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources"
    },
    {
      "id": "i58",
      "sk": "I12",
      "t": "governance",
      "type": "s",
      "q": "You delete resource group RG-Test. It contains a VM in West Europe and a storage account in North Europe. What happens?",
      "o": [
        "Only resources in the RG's region are deleted",
        "Both resources are deleted",
        "Only resources deployed using the group’s default region are deleted",
        "The deletion is blocked because regions differ"
      ],
      "a": 1,
      "x": "Deleting an RG deletes everything in it. The RG's location only stores metadata, and resources can be in any region.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview"
    },
    {
      "id": "i59",
      "sk": "I12",
      "t": "governance",
      "type": "s",
      "q": "You need to rename resource group RG-Old to RG-Prod. What can you do?",
      "o": [
        "Change the group display name and redeploy its ARM template incrementally",
        "Move supported resources into a new group",
        "Use az group update --name",
        "Rename via Azure Policy"
      ],
      "a": 1,
      "x": "RG names are immutable. Create a new RG and move resources (types that support moves).",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription"
    },
    {
      "id": "i60",
      "sk": "I12",
      "t": "governance",
      "type": "s",
      "q": "While you move resources from RG1 to RG2, what happens to both resource groups?",
      "o": [
        "Only the moving resources are locked while their parent groups remain writable",
        "Both groups block writes and deletes",
        "Only RG2 is locked",
        "Resources in RG1 are stopped"
      ],
      "a": 1,
      "x": "During a move, the source and target groups are locked. You can't add, update, or delete resources in them until it finishes. Resources keep running.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription"
    },
    {
      "id": "i61",
      "sk": "I13",
      "t": "governance",
      "type": "s",
      "q": "Deploying Azure Container Apps fails with 'MissingSubscriptionRegistration' for Microsoft.App. What should you do?",
      "o": [
        "Request a quota increase",
        "Register Microsoft.App in the subscription",
        "Assign Owner to yourself",
        "Register Microsoft.ContainerInstance in the resource group’s region"
      ],
      "a": 1,
      "x": "Resource providers must be registered in a subscription before you deploy their resource types (Subscription → Resource providers → Register).",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/resource-providers-and-types"
    },
    {
      "id": "i62",
      "sk": "I13",
      "t": "governance",
      "type": "s",
      "q": "Creating a VM fails because the regional vCPU limit for the Dsv5 family is reached. What should you do?",
      "o": [
        "Register Microsoft.Compute",
        "Raise the regional Dsv5 family quota",
        "Create a new resource group",
        "Raise only the total regional vCPU limit and retry the same deployment"
      ],
      "a": 1,
      "x": "vCPU quotas are per subscription, per region, per VM family. Request an increase in Quotas / Usage + quotas.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/quotas/per-vm-quota-requests"
    },
    {
      "id": "i63",
      "sk": "I14",
      "t": "governance",
      "type": "s",
      "q": "Finance wants a monthly CSV of costs delivered automatically to a storage account. What should you configure?",
      "o": [
        "Schedule a budget action group with a storage account as its receiver",
        "Schedule a Cost Management export",
        "An Advisor alert",
        "A Log Analytics workspace"
      ],
      "a": 1,
      "x": "Cost Management exports write cost data to a storage account on a schedule (daily or monthly).",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-improved-exports"
    },
    {
      "id": "i64",
      "sk": "I14",
      "t": "governance",
      "type": "s",
      "q": "You want to see last month's costs grouped by the CostCenter tag. Where?",
      "o": [
        "Group Cost analysis by CostCenter",
        "Azure Advisor",
        "Policy compliance",
        "Group the subscription’s Activity log by the CostCenter field"
      ],
      "a": 0,
      "x": "Cost analysis supports grouping and filtering by tag, resource group, service, and more.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/quick-acm-cost-analysis"
    },
    {
      "id": "i65",
      "sk": "I15",
      "t": "governance",
      "type": "s",
      "q": "New subscriptions created in your tenant must land under management group MG-Sandbox instead of the root. What should you configure?",
      "o": [
        "A Deny policy on the root",
        "Set MG-Sandbox as the default management group",
        "A budget on MG-Sandbox",
        "Assign an Allowed locations policy to MG-Sandbox before subscription creation"
      ],
      "a": 1,
      "x": "Hierarchy settings let you choose the default management group for new subscriptions (and require permissions to create MGs).",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/management-groups/how-to/protect-resource-hierarchy"
    },
    {
      "id": "i66",
      "sk": "I15",
      "t": "governance",
      "type": "m",
      "q": "Which statements about management groups are true? <i>Select two.</i>",
      "o": [
        "A subscription can have only one parent management group",
        "A management group can contain subscriptions and other management groups",
        "A subscription can belong to two management groups for different policies",
        "Management groups can contain resource groups directly"
      ],
      "a": [
        0,
        1
      ],
      "x": "Each MG or subscription has one parent. MGs contain MGs and subscriptions, not resource groups.",
      "d": "identity",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"
    },
    {
      "id": "s41",
      "sk": "S3",
      "t": "stg-access",
      "type": "s",
      "q": "A stored access policy on container 'reports' defines the permissions and expiry. You create a service SAS that references the policy and also specifies its own expiry. What happens?",
      "o": [
        "The SAS expiry takes precedence over the stored value",
        "The policy expiry supersedes the duplicate value",
        "Authorization fails",
        "The shorter expiry wins"
      ],
      "a": 2,
      "x": "A field must be specified either in the stored access policy or in the SAS, not in both.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy"
    },
    {
      "id": "s42",
      "sk": "S3",
      "t": "stg-access",
      "type": "s",
      "q": "You change the expiry time in a stored access policy. How quickly does it apply to SAS tokens that use it?",
      "o": [
        "Immediately, guaranteed",
        "Within about 30 seconds",
        "After 24 hours",
        "Only to new SAS tokens"
      ],
      "a": 1,
      "x": "Changes to stored access policies can take up to 30 seconds to take effect, and they apply to every SAS that references the policy.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy"
    },
    {
      "id": "s43",
      "sk": "S4",
      "t": "stg-access",
      "type": "s",
      "q": "A user has the <b>Reader</b> role on a storage account and can't list the access keys. Which built-in role adds list-keys permission while staying read-only on the account?",
      "o": [
        "Storage Blob Data Reader",
        "Reader and Data Access",
        "Storage Account Key Operator Service Role",
        "Owner"
      ],
      "a": 1,
      "x": "Reader and Data Access adds Microsoft.Storage/storageAccounts/listKeys/action on top of Reader. Anyone who can list keys has full data access.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage"
    },
    {
      "id": "s44",
      "sk": "S4",
      "t": "stg-access",
      "type": "s",
      "q": "Security requires reminders when storage account keys haven't been rotated for 90 days. What should you configure?",
      "o": [
        "Set a 90-day account key expiration policy",
        "A lifecycle management rule",
        "A stored access policy",
        "Set a stored access policy with an expiry 90 days after rotation"
      ],
      "a": 0,
      "x": "The key expiration policy sets a rotation interval and flags keys (and Azure Policy can audit them) when they're overdue.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage"
    },
    {
      "id": "s45",
      "sk": "S6",
      "t": "stg-accounts",
      "type": "s",
      "q": "Which name is valid for a storage account?",
      "o": [
        "Contoso-Data01",
        "contosodata01",
        "cd",
        "contoso_data_2026_archive_prod"
      ],
      "a": 1,
      "x": "3–24 characters, lowercase letters and numbers only, globally unique.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/resource-name-rules"
    },
    {
      "id": "s46",
      "sk": "S6",
      "t": "stg-accounts",
      "type": "s",
      "q": "An IoT workload writes many small block blobs and needs consistently low latency. Which account type?",
      "o": [
        "Standard general-purpose v2",
        "Premium block blob storage",
        "Premium file shares (FileStorage)",
        "Standard general-purpose v2 with Premium file shares"
      ],
      "a": 1,
      "x": "Premium block blob accounts use SSDs for high transaction rates and low latency.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-block-blob-premium"
    },
    {
      "id": "s47",
      "sk": "S6",
      "t": "stg-accounts",
      "type": "m",
      "q": "Security requires that a new storage account rejects HTTP requests and old TLS clients, and allows no anonymous blob access. Which settings? <i>Select three.</i>",
      "o": [
        "Secure transfer required: Enabled",
        "Minimum TLS version: 1.2",
        "Allow Blob anonymous access: Disabled",
        "Hierarchical namespace: Enabled",
        "Access tier: Cool"
      ],
      "a": [
        0,
        1,
        2
      ],
      "x": "These three account settings enforce HTTPS, TLS 1.2+, and no anonymous access.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/security-recommendations"
    },
    {
      "id": "s48",
      "sk": "S8",
      "t": "stg-accounts",
      "type": "s",
      "q": "You configure object replication and choose to replicate <b>only new blobs</b>. Blobs uploaded before the policy existed…",
      "o": [
        "are replicated anyway",
        "are excluded from this rule",
        "are deleted from the source",
        "are copied after the first full versioning scan finishes"
      ],
      "a": 1,
      "x": "A replication rule can copy only new blobs, or also existing blobs (all, or those created after a date).",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
    },
    {
      "id": "s49",
      "sk": "S8",
      "t": "stg-accounts",
      "type": "s",
      "q": "You need to replicate blobs to <b>three</b> different destination accounts with object replication from one source. What happens?",
      "o": [
        "Supported",
        "Not supported; a source account can replicate to at most two destination accounts",
        "Supported only within one region",
        "Supported only with GRS"
      ],
      "a": 1,
      "x": "A source account can have replication policies to at most two destination accounts.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
    },
    {
      "id": "s50",
      "sk": "S9",
      "t": "stg-accounts",
      "type": "s",
      "q": "Two departments share one storage account. Each department's containers must be encrypted with its own customer-managed key. What should you use?",
      "o": [
        "Two storage accounts are mandatory",
        "Assign a department-specific encryption scope per container",
        "Set a different account-level encryption key when each department writes data",
        "Client-side encryption only"
      ],
      "a": 1,
      "x": "Encryption scopes let you manage encryption at container or blob level with separate keys within one account.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/encryption-scope-overview"
    },
    {
      "id": "s51",
      "sk": "S9",
      "t": "stg-accounts",
      "type": "s",
      "q": "You create a storage account and change nothing about encryption. What is true?",
      "o": [
        "Data is unencrypted until you add a key",
        "Encryption at rest uses Microsoft-managed keys",
        "Encryption at rest starts after the first key rotation on the account",
        "Encryption requires Premium"
      ],
      "a": 1,
      "x": "Azure Storage encryption is always on and can't be disabled. The default is Microsoft-managed keys.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-service-encryption"
    },
    {
      "id": "s52",
      "sk": "S10",
      "t": "stg-accounts",
      "type": "s",
      "q": "You run <code>azcopy copy</code> after <code>azcopy login</code> and get a 403 error. You're Owner of the storage account. What's missing?",
      "o": [
        "Grant a blob data role",
        "A private endpoint",
        "The account key in the command",
        "Grant Storage Account Contributor at subscription scope"
      ],
      "a": 0,
      "x": "With Entra auth, AzCopy needs data roles. Owner is a control-plane role.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access"
    },
    {
      "id": "s53",
      "sk": "S10",
      "t": "stg-accounts",
      "type": "s",
      "q": "A local folder must be mirrored to a container. Files deleted locally must also be deleted in the container. Which command?",
      "o": [
        "azcopy copy --recursive",
        "azcopy sync with --delete-destination=true",
        "azcopy remove",
        "azcopy copy with --recursive and --overwrite=ifSourceNewer"
      ],
      "a": 1,
      "x": "sync compares source and destination. --delete-destination removes extra files at the destination.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-blobs-synchronize"
    },
    {
      "id": "s54",
      "sk": "S11",
      "t": "stg-data",
      "type": "s",
      "q": "An HDD pay-as-you-go Azure file share will serve a team that opens and saves documents throughout the day. Which access tier is designed for general-purpose file sharing?",
      "o": [
        "Transaction optimized",
        "Hot",
        "Cool",
        "Premium (provisioned SSD)"
      ],
      "a": 1,
      "x": "Hot is optimized for general-purpose file sharing such as team shares. Transaction optimized targets transaction-heavy apps with little storage, Cool targets online archive, and Premium isn't a standard tier.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-planning"
    },
    {
      "id": "s55",
      "sk": "S11",
      "t": "stg-data",
      "type": "s",
      "q": "A Windows user needs an SMB drive mapping to reconnect to an Azure file share at their next sign-in. Which option provides a persistent mapping?",
      "o": [
        "The connect script from the portal (net use / New-PSDrive with credentials stored via cmdkey)",
        "NFS mount",
        "AzCopy",
        "Storage Explorer"
      ],
      "a": 0,
      "x": "Use the portal's connection instructions to create a persistent SMB mapping in the user's context. Authentication and TCP 445 connectivity must be available.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-how-to-use-files-windows"
    },
    {
      "id": "s56",
      "sk": "S12",
      "t": "stg-data",
      "type": "s",
      "q": "Which name is valid for a blob container?",
      "o": [
        "Invoices_2026",
        "invoices-2026",
        "INVOICES",
        "in"
      ],
      "a": 1,
      "x": "3–63 characters: lowercase letters, numbers, and hyphens. Starts with a letter or number, no consecutive hyphens.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/naming-and-referencing-containers--blobs--and-metadata"
    },
    {
      "id": "s57",
      "sk": "S12",
      "t": "stg-data",
      "type": "s",
      "q": "You set a container's access level to <b>Container</b> (anonymous read for containers and blobs), and anonymous access is allowed on the account. What can an anonymous user do?",
      "o": [
        "Read blobs only if they know the URL",
        "List and read blobs in that container",
        "List every container name and read blobs in the public container",
        "Delete blobs"
      ],
      "a": 1,
      "x": "Container level = list and read. Blob level = read only (no listing). Private = no anonymous access.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/anonymous-read-access-configure"
    },
    {
      "id": "s58",
      "sk": "S14",
      "t": "stg-data",
      "type": "s",
      "q": "Blob soft delete retention is 7 days. A blob was deleted 5 days ago. How do you recover it?",
      "o": [
        "Undelete the blob",
        "Restore from versioning only",
        "Restore the container using the account’s container soft-delete setting",
        "Rehydrate it"
      ],
      "a": 0,
      "x": "Soft-deleted blobs are listed with 'Show deleted blobs' and can be undeleted within the retention period.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-blob-overview"
    },
    {
      "id": "s59",
      "sk": "S14",
      "t": "stg-data",
      "type": "s",
      "q": "Container soft delete is enabled with 14-day retention. A container was deleted 3 days ago. What can you do?",
      "o": [
        "Restore the deleted container and its contents",
        "Only restore individual blobs",
        "Nothing; container soft delete only protects metadata",
        "Recreate the container with the same name to get data back"
      ],
      "a": 0,
      "x": "Container soft delete restores the container and all blobs it held at deletion time.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/soft-delete-container-overview"
    },
    {
      "id": "s60",
      "sk": "S15",
      "t": "stg-data",
      "type": "s",
      "q": "Someone deleted the entire file share 'finance'. Share soft delete is enabled with 14 days. What should you do?",
      "o": [
        "Restore from a share snapshot",
        "Undelete the share from the storage account's File shares list (show deleted shares)",
        "Restore from blob soft delete",
        "Recreate it"
      ],
      "a": 1,
      "x": "Share soft delete lets you undelete the whole share, including its snapshots, within the retention period.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion"
    },
    {
      "id": "s61",
      "sk": "S15",
      "t": "stg-data",
      "type": "s",
      "q": "You need automated daily snapshots of an Azure file share, kept for 30 days, with minimal effort. What should you use?",
      "o": [
        "A Logic App that calls the snapshot API",
        "Azure Backup for Azure Files with a backup policy",
        "Blob lifecycle management",
        "Object replication"
      ],
      "a": 1,
      "x": "Azure Backup (Recovery Services vault) schedules and manages share snapshots with retention.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/azure-file-share-backup-overview"
    },
    {
      "id": "s62",
      "sk": "S17",
      "t": "stg-data",
      "type": "s",
      "q": "Versioning is enabled. A user deletes a blob (soft delete disabled). What remains?",
      "o": [
        "Nothing",
        "The previous version(s) remain and you can promote one to restore the blob",
        "A soft-deleted copy",
        "A snapshot in archive tier"
      ],
      "a": 1,
      "x": "With versioning, deleting the current version keeps prior versions. Restore by promoting (copying) a version to the base blob.",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview"
    },
    {
      "id": "s63",
      "sk": "S17",
      "t": "stg-data",
      "type": "s",
      "q": "Versioning keeps many old versions and costs are rising. What's the best way to control it automatically?",
      "o": [
        "Disable versioning",
        "Add a lifecycle rule that deletes (or tiers) previous versions after N days",
        "Enable container soft delete",
        "Switch to ZRS"
      ],
      "a": 1,
      "x": "Lifecycle management can act on previous versions (for example delete versions older than 90 days).",
      "d": "storage",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
    },
    {
      "id": "c56",
      "sk": "C2",
      "t": "arm",
      "type": "s",
      "q": "An ARM template contains:<pre>\"storageSku\": {\n  \"type\": \"string\",\n  \"defaultValue\": \"Standard_LRS\",\n  \"allowedValues\": [\"Standard_LRS\", \"Standard_GRS\"]\n}</pre>Deployers must also be able to choose zone-redundant storage. What should you change?",
      "o": [
        "Add \"Standard_ZRS\" to allowedValues",
        "Change defaultValue to Standard_ZRS",
        "Change type to array",
        "Add \"Standard_ZRS\" to variables"
      ],
      "a": 0,
      "x": "allowedValues limits accepted inputs. Adding the value permits it. Changing only the default would fail validation.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/parameters"
    },
    {
      "id": "c57",
      "sk": "C2",
      "t": "arm",
      "type": "s",
      "q": "An ARM template must create three storage accounts. Their globally available names must use the prefix st, a zero-based index, and a deterministic resource-group suffix. What should you add?",
      "o": [
        "\"copy\": {\"name\":\"stLoop\",\"count\":3} and name \"[concat('st',copyIndex(),uniqueString(resourceGroup().id))]\"",
        "Three dependsOn entries",
        "\"count\": 3 under properties",
        "A nested template per account"
      ],
      "a": 0,
      "x": "The copy element repeats a resource. copyIndex() gives the zero-based iteration number.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/copy-resources"
    },
    {
      "id": "c58",
      "sk": "C2",
      "t": "arm",
      "type": "s",
      "q": "An ARM template deploys a NIC and a VM. Deployment intermittently fails because the VM is created before the NIC. What do you add to the VM resource?",
      "o": [
        "\"dependsOn\": [\"[resourceId('Microsoft.Network/networkInterfaces', variables('nicName'))]\"]",
        "\"condition\": true",
        "\"apiVersion\": \"latest\"",
        "An output for the NIC"
      ],
      "a": 0,
      "x": "In ARM JSON, resources deploy in parallel unless dependsOn (or a reference() call) orders them.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/resource-dependency"
    },
    {
      "id": "c59",
      "sk": "C2",
      "t": "arm",
      "type": "h",
      "q": "Complete the ARM template so the storage account is deployed to the resource group's region and its blob endpoint is returned.",
      "parts": [
        {
          "l": "\"location\":",
          "o": [
            "\"[resourceGroup().location]\"",
            "\"[deployment().location]\"",
            "\"resourceGroup.location\""
          ],
          "a": 0
        },
        {
          "l": "\"name\":",
          "o": [
            "\"[parameters('saName')]\"",
            "\"parameters.saName\"",
            "\"{saName}\""
          ],
          "a": 0
        },
        {
          "l": "output \"value\":",
          "o": [
            "\"[reference(parameters('saName')).primaryEndpoints.blob]\"",
            "\"[parameters('saName').blob]\"",
            "\"[variables('blob')]\""
          ],
          "a": 0
        }
      ],
      "x": "ARM expressions live in square brackets and use functions: resourceGroup(), parameters(), reference().",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/template-functions-resource"
    },
    {
      "id": "c60",
      "sk": "C3",
      "t": "arm",
      "type": "s",
      "q": "You must modify a Bicep file to deploy one storage account per name in <code>param names array</code>. Which syntax?",
      "o": [
        "resource sa '…' = [for n in names: { name: n … }]",
        "resource sa '…' = copy(names)",
        "resource sa '…' = { count: length(names) }",
        "module sa for names"
      ],
      "a": 0,
      "x": "Bicep uses for-expressions in square brackets for loops.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/loops"
    },
    {
      "id": "c61",
      "sk": "C3",
      "t": "arm",
      "type": "s",
      "q": "A Bicep resource should only be deployed when <code>param deployDiag bool</code> is true. What do you write?",
      "o": [
        "resource diag '…' = if (deployDiag) { … }",
        "resource diag '…' = { condition: deployDiag }",
        "@if(deployDiag) resource diag …",
        "dependsOn: [deployDiag]"
      ],
      "a": 0,
      "x": "Conditional deployment in Bicep uses the if keyword before the resource body.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/conditional-resource-deployment"
    },
    {
      "id": "c62",
      "sk": "C3",
      "t": "arm",
      "type": "s",
      "q": "Your Bicep file must reference a subnet in an existing VNet (not managed by this file) to attach a NIC. What should you use?",
      "o": [
        "The existing keyword: resource vnet '…' existing = { name: 'vnet1' }",
        "Redeclare the full VNet",
        "A module that redeploys the VNet",
        "output vnet"
      ],
      "a": 0,
      "x": "existing references a deployed resource without redeploying it. Then use vnet.properties.subnets or a child resource reference.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/existing-resource"
    },
    {
      "id": "c63",
      "sk": "C1",
      "t": "arm",
      "type": "s",
      "q": "A Bicep file starts with <code>targetScope = 'subscription'</code> and contains <code>resource rg 'Microsoft.Resources/resourceGroups@2024-03-01' = { name: 'rg-app', location: 'westeurope' }</code>. How do you deploy it?",
      "o": [
        "az deployment group create",
        "az deployment sub create --location westeurope",
        "az group create",
        "az deployment mg create"
      ],
      "a": 1,
      "x": "Subscription-scope files are deployed with az deployment sub create (New-AzSubscriptionDeployment), which needs a location for deployment metadata.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-to-subscription"
    },
    {
      "id": "c64",
      "sk": "C5",
      "t": "arm",
      "type": "s",
      "q": "You need the template submitted in a successful deployment last week. The deployment is still in the history of RG-App. Where can you export its template?",
      "o": [
        "RG-App → Export template",
        "RG-App → Deployments → select the deployment → Template",
        "Activity log",
        "Resource Graph"
      ],
      "a": 1,
      "x": "Select the deployment in the resource group’s deployment history to export its submitted template. Secure parameter values are withheld.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/export-template-portal"
    },
    {
      "id": "c65",
      "sk": "C5",
      "t": "arm",
      "type": "s",
      "q": "A pipeline tool accepts only ARM JSON. Your source is main.bicep. What do you run?",
      "o": [
        "az bicep decompile --file main.bicep",
        "az bicep build --file main.bicep",
        "az deployment group export",
        "bicep lint"
      ],
      "a": 1,
      "x": "build transpiles Bicep to ARM JSON. decompile goes the other way.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/bicep-cli"
    },
    {
      "id": "c66",
      "sk": "C6",
      "t": "vm",
      "type": "s",
      "q": "A batch rendering job can be interrupted and restarted. You want the lowest VM cost. What should you use?",
      "o": [
        "Reserved instances",
        "Azure Spot VMs",
        "B-series with Premium SSD",
        "Dedicated hosts"
      ],
      "a": 1,
      "x": "Spot VMs use spare capacity at a deep discount and can be evicted, which suits interruptible work.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/spot-vms"
    },
    {
      "id": "c67",
      "sk": "C6",
      "t": "vm",
      "type": "s",
      "q": "You have Windows Server licenses with Software Assurance and want to reduce the cost of new Windows VMs. What should you enable during creation?",
      "o": [
        "Azure Hybrid Benefit",
        "Spot pricing",
        "Encryption at host",
        "Accelerated networking"
      ],
      "a": 0,
      "x": "Azure Hybrid Benefit lets you use existing licenses, so you pay only the base compute rate.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/windows-server/get-started/azure-hybrid-benefit"
    },
    {
      "id": "c68",
      "sk": "C7",
      "t": "vm",
      "type": "s",
      "q": "Before enabling encryption at host, how do you confirm a VM size supports it?",
      "o": [
        "Check the size's EncryptionAtHostSupported capability (az vm list-skus)",
        "Check the disk SKU",
        "Check the Key Vault SKU",
        "Every size supports it"
      ],
      "a": 0,
      "x": "Supported sizes expose the EncryptionAtHostSupported capability. Pick a supported size before enabling.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-enable-host-based-encryption-portal"
    },
    {
      "id": "c69",
      "sk": "C7",
      "t": "vm",
      "type": "s",
      "q": "VM3 used Azure Disk Encryption last year (now disabled). You try to enable encryption at host. Result?",
      "o": [
        "It works after deallocation",
        "It isn't supported on VMs that currently or previously had ADE enabled",
        "It works if you use CMK",
        "It works on data disks only"
      ],
      "a": 1,
      "x": "Encryption at host can't be enabled on VMs or scale sets that have ever had Azure Disk Encryption enabled.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/disks-enable-host-based-encryption-portal"
    },
    {
      "id": "c70",
      "sk": "C9",
      "t": "vm",
      "type": "s",
      "q": "Three VMs are in an availability set. You want to resize VM1 to a size that isn't available on the current hardware cluster. What must you do?",
      "o": [
        "Resize VM1 while running",
        "Deallocate the whole set before resizing VM1",
        "Move VM1 out of the set",
        "Deallocate VM1 alone and leave the other members allocated to the existing cluster"
      ],
      "a": 1,
      "x": "In an availability set, moving to a size on another cluster requires deallocating all VMs in the set.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm"
    },
    {
      "id": "c71",
      "sk": "C9",
      "t": "vm",
      "type": "s",
      "q": "An in-memory analytics database needs a high memory-to-vCPU ratio. Which VM series?",
      "o": [
        "F-series",
        "E-series",
        "B-series",
        "N-series"
      ],
      "a": 1,
      "x": "E-series is memory-optimized. F is compute-optimized, B is burstable, N is GPU.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/memory-optimized/e-family"
    },
    {
      "id": "c72",
      "sk": "C9",
      "t": "vm",
      "type": "s",
      "q": "A small internal website averages 10% CPU with occasional short spikes. Which size family minimizes cost?",
      "o": [
        "B-series",
        "Compute-optimized F-series",
        "L-series",
        "M-series"
      ],
      "a": 0,
      "x": "B-series banks CPU credits during low usage and bursts when needed.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/general-purpose/b-family"
    },
    {
      "id": "c73",
      "sk": "C15",
      "t": "containers",
      "type": "s",
      "q": "Only other apps in the same Container Apps environment should be able to call this HTTP API. Which ingress setting should you configure?",
      "o": [
        "Enable internal ingress",
        "Ingress disabled and minReplicas 0",
        "A public IP",
        "Enable external ingress and disable traffic to inactive revisions"
      ],
      "a": 0,
      "x": "Internal app ingress limits access to the same Container Apps environment. Access from a different client in the VNet requires a different ingress design.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/container-apps/ingress-overview"
    },
    {
      "id": "c74",
      "sk": "C17",
      "t": "appservice",
      "type": "s",
      "q": "You have a Windows App Service plan. You want to deploy a Linux-based web app into it. What happens?",
      "o": [
        "Select a Linux container runtime in a deployment slot on the Windows plan",
        "Create a Linux App Service plan",
        "It works only in Premium",
        "It works if you use a container"
      ],
      "a": 1,
      "x": "The OS is a property of the plan. Linux apps need a Linux plan.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
    },
    {
      "id": "c75",
      "sk": "C17",
      "t": "appservice",
      "type": "s",
      "q": "You want to move web app WA1 to a different App Service plan. Which condition must be met?",
      "o": [
        "Use a compatible plan in the same webspace",
        "The target plan is in any region",
        "Use a plan of the same pricing tier in any resource group in the subscription",
        "The app must be stopped for 24 hours"
      ],
      "a": 0,
      "x": "You can change an app's plan only to a plan in the same resource group, region, and OS type (same webspace).",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/app-service-plan-manage"
    },
    {
      "id": "c76",
      "sk": "C18",
      "t": "appservice",
      "type": "s",
      "q": "A web app runs out of memory on each instance under normal load. Adding instances doesn't help. What should you do?",
      "o": [
        "Increase the plan’s maximum worker count and enable autoscale",
        "Scale up the plan",
        "Enable ARR affinity",
        "Add a deployment slot"
      ],
      "a": 1,
      "x": "Scale up increases CPU and memory per instance. Scale out adds instances of the same size.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/manage-scale-up"
    },
    {
      "id": "c77",
      "sk": "C19",
      "t": "appservice",
      "type": "s",
      "q": "You create a web app for a .NET API and need to choose where the code runs. Which settings do you set on the Create Web App page?",
      "o": [
        "Publish (Code or Container), Runtime stack, OS, Region, App Service plan",
        "Only the plan",
        "VNet and NSG",
        "Storage account and container"
      ],
      "a": 0,
      "x": "A web app needs a publish model, runtime stack, OS, region, and a plan (new or existing).",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans"
    },
    {
      "id": "c78",
      "sk": "C19",
      "t": "appservice",
      "type": "s",
      "q": "Every push to the main branch in GitHub must deploy automatically to a web app, with the least setup. What should you use?",
      "o": [
        "Connect the GitHub branch in Deployment Center",
        "Upload a deployment ZIP to the staging slot and turn on automatic swaps",
        "Kudu ZIP upload manually",
        "Azure Backup"
      ],
      "a": 0,
      "x": "Deployment Center connects the repo and generates a GitHub Actions workflow for CI/CD.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-continuous-deployment"
    },
    {
      "id": "c79",
      "sk": "C19",
      "t": "appservice",
      "type": "s",
      "q": "Your app code reads configuration from environment variables. Where do you set these values for a web app?",
      "o": [
        "The app’s environment variables",
        "In the App Service plan",
        "The plan’s shared application configuration for its workers",
        "web.config only"
      ],
      "a": 0,
      "x": "App settings are injected as environment variables at runtime, and they override values in config files.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/configure-common"
    },
    {
      "id": "c80",
      "sk": "C20",
      "t": "appservice",
      "type": "s",
      "q": "All HTTP requests to a web app must be redirected to HTTPS. What should you enable?",
      "o": [
        "HTTPS Only",
        "Always On",
        "ARR affinity",
        "Client certificates"
      ],
      "a": 0,
      "x": "HTTPS Only redirects HTTP to HTTPS. Also set the minimum TLS version (for example 1.2).",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/configure-common"
    },
    {
      "id": "c81",
      "sk": "C20",
      "t": "appservice",
      "type": "s",
      "q": "Your organization's TLS certificate for www.contoso.com is stored in Azure Key Vault. How do you use it in App Service?",
      "o": [
        "Import the Key Vault certificate and bind the hostname",
        "Copy the .cer file into wwwroot",
        "Use an App Service managed certificate",
        "Grant the web app access to the vault and reference its secret in an app setting"
      ],
      "a": 0,
      "x": "App Service can import (and sync) certificates from Key Vault. Then bind the certificate to the custom domain (SNI SSL).",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/configure-ssl-bindings"
    },
    {
      "id": "c82",
      "sk": "C21",
      "t": "appservice",
      "type": "s",
      "q": "You are preparing to migrate shop.contoso.com to App Service while its traffic still goes to the old provider. Which DNS record verifies ownership before changing the traffic record?",
      "o": [
        "TXT asuid.shop with the verification ID",
        "TXT shop with the App Service plan’s subscription verification ID",
        "An A record for @",
        "A PTR record"
      ],
      "a": 0,
      "x": "Publish a TXT record named asuid.shop containing the app’s domain verification ID. This verifies ownership before the CNAME is switched.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/app-service-web-tutorial-custom-domain"
    },
    {
      "id": "c83",
      "sk": "C22",
      "t": "appservice",
      "type": "s",
      "q": "You must test a backup of production without touching the live app. Where can you restore it?",
      "o": [
        "Only over the production app",
        "To a new app or a deployment slot",
        "Only to a storage account",
        "Only to another region's Recovery Services vault"
      ],
      "a": 1,
      "x": "App Service restores can target the same app, another app, or a slot.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/manage-backup"
    },
    {
      "id": "c84",
      "sk": "C22",
      "t": "appservice",
      "type": "s",
      "q": "A Standard-tier web app has had no backup configuration so far. Which is true?",
      "o": [
        "Only manual snapshots are available until a storage account is configured",
        "Automatic backups are available",
        "It needs a Recovery Services vault",
        "Backups only exist in Premium"
      ],
      "a": 1,
      "x": "Automatic backups run for Basic tier and higher. Custom backups need a storage account.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/manage-backup"
    },
    {
      "id": "c85",
      "sk": "C23",
      "t": "appservice",
      "type": "s",
      "q": "You configure regional VNet integration for a web app. What must the subnet be?",
      "o": [
        "A dedicated subnet delegated to Microsoft.Web/serverFarms",
        "A subnet delegated to Microsoft.App/environments with private endpoints enabled",
        "AzureBastionSubnet",
        "Any subnet with VMs"
      ],
      "a": 0,
      "x": "Use a dedicated integration subnet delegated to Microsoft.Web/serverFarms. Regional VNet integration provides outbound access from the app.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/overview-vnet-integration"
    },
    {
      "id": "c86",
      "sk": "C23",
      "t": "appservice",
      "type": "s",
      "q": "A web app sits behind Azure Front Door. Direct requests to the app must be blocked. What should you configure on the app?",
      "o": [
        "Allow AzureFrontDoor.Backend with the matching X-Azure-FDID",
        "VNet integration",
        "A private DNS zone",
        "Allow the AzureFrontDoor.Backend service tag and trust every matching request"
      ],
      "a": 0,
      "x": "Access restrictions support service tags plus header filters to allow only your Front Door instance.",
      "d": "compute",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/app-service-ip-restrictions"
    },
    {
      "id": "n46",
      "sk": "N1",
      "t": "vnet",
      "type": "s",
      "q": "VNet1 uses 10.0.0.0/24 and every subnet is full. You need more IP addresses without redeploying anything. What should you do?",
      "o": [
        "Add an additional address space (for example 10.1.0.0/24) to VNet1 and create a new subnet in it",
        "Change the /24 to /16 while VMs are running in all subnets",
        "Create a new VNet and move the VMs",
        "Enable IPv6 only"
      ],
      "a": 0,
      "x": "A VNet can have multiple address spaces. Add one, then create subnets in it (and sync peerings, if any).",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/manage-virtual-network"
    },
    {
      "id": "n47",
      "sk": "N3",
      "t": "vnet",
      "type": "s",
      "q": "A partner firewall must allow your outbound traffic from a predictable, contiguous range of public IPs that you'll expand over time. What should you create?",
      "o": [
        "A public IP prefix",
        "Several Basic public IPs",
        "A NAT rule on a load balancer",
        "A private endpoint"
      ],
      "a": 0,
      "x": "A public IP prefix reserves a contiguous block. Public IPs (and NAT Gateway) can be allocated from it.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-address-prefix"
    },
    {
      "id": "n48",
      "sk": "N3",
      "t": "vnet",
      "type": "s",
      "q": "A VM's public IP must not change when the VM is deallocated. What do you need?",
      "o": [
        "A Standard SKU public IP (always static allocation)",
        "A dynamic public IP",
        "An ASG",
        "A reverse DNS record"
      ],
      "a": 0,
      "x": "Standard public IPs are always static. Dynamic allocation (Basic, now retired) released the IP on deallocation.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-addresses"
    },
    {
      "id": "n49",
      "sk": "N5",
      "t": "vnet",
      "type": "s",
      "q": "VMs in VNet1 and VNet2 are peered and can ping each other by IP, but not by hostname. Both use Azure-provided DNS. What should you do?",
      "o": [
        "Create a private DNS zone, link it to both VNets (auto-registration on one or both)",
        "Enable IP forwarding",
        "Add a UDR",
        "Enable gateway transit"
      ],
      "a": 0,
      "x": "Azure-provided name resolution only works within a VNet. Across VNets, use a private DNS zone linked to each VNet (or custom DNS).",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-name-resolution-for-vms-and-role-instances"
    },
    {
      "id": "n50",
      "sk": "N7",
      "t": "nsg",
      "type": "s",
      "q": "You want to see the combined inbound rules that actually apply to VM1 (subnet NSG + NIC NSG, with service tags expanded). Where do you look?",
      "o": [
        "VM1's network interface → Effective security rules (VM must be running)",
        "The subnet NSG's Inbound rules",
        "Activity log",
        "Route table"
      ],
      "a": 0,
      "x": "Effective security rules on the NIC aggregate every NSG that applies. The VM must be running to show them.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/diagnose-network-traffic-filter-problem"
    },
    {
      "id": "n51",
      "sk": "N7",
      "t": "nsg",
      "type": "s",
      "q": "Effective security rules for VM2's NIC show nothing and the option is unavailable. What's the most likely reason?",
      "o": [
        "VM2 is deallocated",
        "VM2 has no NSG",
        "VM2 uses Bastion",
        "VM2 has a public IP"
      ],
      "a": 0,
      "x": "Effective routes and security rules require the VM to be running.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/diagnose-network-traffic-filter-problem"
    },
    {
      "id": "n52",
      "sk": "N9",
      "t": "nsg",
      "type": "s",
      "q": "You enable a Microsoft.KeyVault service endpoint on Subnet1. Key Vault access from Subnet1 must be allowed and all other networks denied. What else do you configure?",
      "o": [
        "Key Vault networking: 'Allow public access from specific virtual networks and IP addresses' with a VNet rule for Subnet1",
        "A private DNS zone",
        "An NSG rule for 443",
        "Nothing else"
      ],
      "a": 0,
      "x": "A service endpoint alone restricts nothing. The PaaS firewall must allow the subnet and deny everything else.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/key-vault/general/network-security"
    },
    {
      "id": "n53",
      "sk": "N9",
      "t": "nsg",
      "type": "s",
      "q": "You enable the Microsoft.Storage service endpoint on Subnet1. None of your storage accounts have firewall rules. Can VMs in Subnet1 still reach them?",
      "o": [
        "Yes; the endpoint changes the route and source identity but doesn't block anything by itself",
        "No; only allowed accounts are reachable",
        "Only accounts in other regions",
        "Only through a private endpoint"
      ],
      "a": 0,
      "x": "Access is restricted only when a storage account's firewall uses selected networks. Use service endpoint policies to limit which accounts the subnet can reach.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
    },
    {
      "id": "n54",
      "sk": "N10",
      "t": "nsg",
      "type": "s",
      "q": "You apply an NSG and a UDR to the subnet that hosts private endpoints, but they don't affect traffic to the private endpoints. What should you enable?",
      "o": [
        "Private endpoint network policies on the subnet",
        "A service endpoint",
        "IP forwarding",
        "Accelerated networking"
      ],
      "a": 0,
      "x": "NSGs and UDRs apply to private endpoints only when network policies for private endpoints are enabled on the subnet.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/private-link/disable-private-endpoint-network-policy"
    },
    {
      "id": "n55",
      "sk": "N13",
      "t": "dnslb",
      "type": "s",
      "q": "VM1 is in the backend pool of an internal load balancer. When VM1 calls the ILB's frontend IP, the flow sometimes times out (when hashed back to VM1). Why?",
      "o": [
        "A backend VM can't reach an internal LB frontend if the flow is sent back to itself; that isn't supported",
        "The probe is misconfigured",
        "You need HA ports",
        "NSGs block 168.63.129.16"
      ],
      "a": 0,
      "x": "Hairpinning isn't supported. Call another backend directly, or put the caller outside the pool.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-troubleshoot-backend-traffic"
    },
    {
      "id": "n56",
      "sk": "N13",
      "t": "dnslb",
      "type": "s",
      "q": "After you move VMs from a retired Basic load balancer to a Standard public load balancer, the VMs can't reach the internet. What should you add?",
      "o": [
        "An outbound rule on the Standard LB (or a NAT gateway)",
        "A health probe",
        "An inbound NAT rule",
        "Session persistence"
      ],
      "a": 0,
      "x": "Standard LB is secure by default. Backend VMs need explicit outbound connectivity: an outbound rule, NAT gateway, or instance public IP.",
      "d": "network",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access"
    },
    {
      "id": "m35",
      "sk": "M1",
      "t": "monitor",
      "type": "s",
      "q": "You chart a storage account's <b>Transactions</b> metric and need to see which API (GetBlob, PutBlob…) causes the spike. What do you do in Metrics explorer?",
      "o": [
        "Apply splitting by the ApiName dimension",
        "Change the aggregation to Max",
        "Add a diagnostic setting",
        "Pin to a dashboard"
      ],
      "a": 0,
      "x": "Splitting (or filtering) by a dimension breaks a metric down by values such as ApiName or ResponseType.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/analyze-metrics"
    },
    {
      "id": "m36",
      "sk": "M1",
      "t": "monitor",
      "type": "s",
      "q": "Which aggregation should you use to show the total number of requests served per 5-minute interval?",
      "o": [
        "Sum",
        "Average",
        "Max",
        "Min"
      ],
      "a": 0,
      "x": "Counts per interval use Sum. Average suits utilization percentages, and Max/Min suit peaks.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/metrics-aggregation-explained"
    },
    {
      "id": "m37",
      "sk": "M1",
      "t": "monitor",
      "type": "s",
      "q": "You try to plot CPU for VMs in West Europe and North Europe on one metrics chart with multi-resource selection and can't. Why?",
      "o": [
        "Multi-resource metric charts need resources of the same type in the same region",
        "Metrics are only kept for 24 hours",
        "VMs have no CPU metric",
        "You need Log Analytics"
      ],
      "a": 0,
      "x": "Selecting multiple resources in one metric chart requires the same resource type and region. Add a second chart or use a Log Analytics query.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/analyze-metrics"
    },
    {
      "id": "m38",
      "sk": "M2",
      "t": "monitor",
      "type": "s",
      "q": "You need to keep resource logs in a storage account for 7 years for audit and in Log Analytics for 90 days for queries. What do you configure?",
      "o": [
        "One diagnostic setting with both destinations (storage account and Log Analytics workspace)",
        "Two workspaces",
        "Activity log export only",
        "A backup policy"
      ],
      "a": 0,
      "x": "A diagnostic setting can send to several destination types at once, and retention is managed per destination.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
    },
    {
      "id": "m39",
      "sk": "M3",
      "t": "monitor",
      "type": "s",
      "q": "What does this return?<pre>AzureActivity\n| where OperationNameValue has \"delete\"\n| summarize count() by Caller\n| top 5 by count_</pre>",
      "o": [
        "The 5 users or apps that performed the most delete operations",
        "The last 5 deleted resources",
        "5 random delete events",
        "Deletes per resource group"
      ],
      "a": 0,
      "x": "summarize count() by Caller aggregates per caller, and top 5 sorts by the count.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/kusto/query/top-operator"
    },
    {
      "id": "m40",
      "sk": "M3",
      "t": "monitor",
      "type": "s",
      "q": "Which KQL operator adds a calculated column without removing others?",
      "o": [
        "extend",
        "project",
        "summarize",
        "where"
      ],
      "a": 0,
      "x": "extend adds columns. project selects/renames columns, summarize aggregates, where filters rows.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/kusto/query/extend-operator"
    },
    {
      "id": "m41",
      "sk": "M5",
      "t": "monitor",
      "type": "s",
      "q": "Thirty new VMs need guest performance counters in a Log Analytics workspace. Your team will use the Log Analytics-based VM insights experience. Which configuration collects the counters?",
      "o": [
        "Azure Monitor Agent with an associated performance DCR",
        "A platform diagnostic setting on the VM resource",
        "A Dependency Agent extension with a workspace key",
        "An Activity log export with the Administrative category"
      ],
      "a": 0,
      "x": "For the Log Analytics-based VM insights experience, Azure Monitor Agent collects guest performance data according to a data collection rule and sends it to the workspace. Dependency Agent applies only to the deprecated Map experience.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/vminsights-overview"
    },
    {
      "id": "m42",
      "sk": "M5",
      "t": "monitor",
      "type": "s",
      "q": "You want a no-setup view of the health and topology of all networking resources (VNets, gateways, LBs, NSGs) across subscriptions. What should you open?",
      "o": [
        "Azure Monitor Network insights",
        "VM insights",
        "Storage insights",
        "Application Insights"
      ],
      "a": 0,
      "x": "Network insights shows health, metrics, and topology for network resources without agents.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/insights/network-insights-overview"
    },
    {
      "id": "m43",
      "sk": "M8",
      "t": "backup",
      "type": "s",
      "q": "You configure backup of managed disks in a Backup vault. The job fails with permission errors. What's missing?",
      "o": [
        "The Backup vault's managed identity needs roles on the disk (Disk Backup Reader) and on the snapshot resource group (Disk Snapshot Contributor)",
        "The disk must be unattached",
        "A Recovery Services vault",
        "Geo-redundant storage"
      ],
      "a": 0,
      "x": "Backup vaults use their system-assigned managed identity. Grant it the roles on the source disk and the snapshot RG.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-managed-disks"
    },
    {
      "id": "m44",
      "sk": "M8",
      "t": "backup",
      "type": "s",
      "q": "You need to back up an Azure Database for PostgreSQL flexible server and blob containers centrally. What do you create?",
      "o": [
        "A Backup vault",
        "A Recovery Services vault",
        "A Log Analytics workspace",
        "A storage account with GRS"
      ],
      "a": 0,
      "x": "Backup vault supports PostgreSQL, blobs, disks, AKS, and more. Recovery Services vault covers VMs, Files, SQL/HANA in VMs, and MARS.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-vault-overview"
    },
    {
      "id": "m45",
      "sk": "M9",
      "t": "backup",
      "type": "s",
      "q": "You shorten a VM backup policy's daily retention from 30 to 14 days. What happens to existing recovery points?",
      "o": [
        "The new retention applies to existing recovery points too; points older than 14 days are cleaned up",
        "Only new recovery points use 14 days",
        "Existing points are kept forever",
        "The change is rejected"
      ],
      "a": 0,
      "x": "Retention changes in a backup policy apply to existing recovery points as well.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-manage-vms"
    },
    {
      "id": "m46",
      "sk": "M9",
      "t": "backup",
      "type": "h",
      "q": "Configure a VM backup policy that meets: back up every day at 23:00; keep daily points 30 days; keep the Sunday backup 12 weeks; keep the first-of-month backup 12 months.",
      "parts": [
        {
          "l": "Policy sub-type",
          "o": [
            "Standard",
            "Enhanced (hourly)",
            "MARS"
          ],
          "a": 0
        },
        {
          "l": "Daily retention",
          "o": [
            "30 days",
            "7 days",
            "12 weeks"
          ],
          "a": 0
        },
        {
          "l": "Weekly retention",
          "o": [
            "12 weeks on Sunday",
            "12 months",
            "30 days"
          ],
          "a": 0
        },
        {
          "l": "Monthly retention",
          "o": [
            "12 months, first day",
            "12 weeks",
            "Yearly only"
          ],
          "a": 0
        }
      ],
      "x": "A Standard policy covers once-a-day schedules. Retention is set at daily, weekly, monthly, and yearly levels.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-manage-vms"
    },
    {
      "id": "m47",
      "sk": "M12",
      "t": "backup",
      "type": "s",
      "q": "During a Site Recovery failover you need the lowest RTO (fastest failover) rather than the least data loss. Which recovery point?",
      "o": [
        "Latest processed",
        "Latest (lowest RPO)",
        "Latest app-consistent",
        "Custom"
      ],
      "a": 0,
      "x": "Latest processed uses already-processed points, so it's fast (lowest RTO). Latest processes all data first (lowest RPO, slower). App-consistent gives consistency.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-failover-failback"
    },
    {
      "id": "m48",
      "sk": "M13",
      "t": "backup",
      "type": "s",
      "q": "The Ops team must get an email when any VM backup job fails, across all vaults. What's the recommended approach?",
      "o": [
        "Built-in Azure Monitor alerts for Azure Backup, routed by an alert processing rule to an action group with email",
        "Classic Backup alerts per vault",
        "A budget",
        "Advisor recommendations"
      ],
      "a": 0,
      "x": "Azure Backup raises built-in Azure Monitor alerts (for example job failures). Use alert processing rules and action groups to notify.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-monitoring-built-in-monitor"
    },
    {
      "id": "m49",
      "sk": "M13",
      "t": "backup",
      "type": "s",
      "q": "You configured vault diagnostic settings to a Log Analytics workspace 1 hour ago, but Backup reports are empty. What's the most likely reason?",
      "o": [
        "Data can take up to 24 hours to appear in the reports",
        "Reports only support GRS vaults",
        "You need a Backup vault",
        "Reports require Premium Log Analytics"
      ],
      "a": 0,
      "x": "After diagnostic settings are configured, it can take up to 24 hours for initial data to show in Backup reports.",
      "d": "monitor",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/configure-reports"
    },
    {
      "id": "x01",
      "sk": "I9",
      "d": "identity",
      "t": "governance",
      "type": "m",
      "q": "Which Azure Policy effects can change or deploy resources through a remediation task? <i>Select two.</i>",
      "o": [
        "Modify",
        "DeployIfNotExists",
        "Audit",
        "Deny",
        "AuditIfNotExists"
      ],
      "a": [
        0,
        1
      ],
      "x": "Only Modify and DeployIfNotExists remediate, and both need a managed identity on the assignment.",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/how-to/remediate-resources"
    },
    {
      "id": "x02",
      "sk": "I6",
      "d": "identity",
      "t": "rbac",
      "type": "m",
      "q": "Which built-in roles can create role assignments? <i>Select three.</i>",
      "o": [
        "Owner",
        "User Access Administrator",
        "Role Based Access Control Administrator",
        "Contributor",
        "Virtual Machine Contributor"
      ],
      "a": [
        0,
        1,
        2
      ],
      "x": "Contributor and VM Contributor exclude Microsoft.Authorization write.",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/privileged"
    },
    {
      "id": "x03",
      "sk": "S2",
      "d": "storage",
      "t": "stg-access",
      "type": "m",
      "q": "You must give a contractor read-only access to one blob for 24 hours, only from their office IP, only over HTTPS. Which SAS fields do you set? <i>Select three.</i>",
      "o": [
        "sp=r",
        "sip=<office IP>",
        "spr=https",
        "sp=rwdl",
        "srt=sco"
      ],
      "a": [
        0,
        1,
        2
      ],
      "x": "Permissions r, IP restriction sip, protocol spr=https (plus st/se for the time window). srt is an account-SAS field.",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/create-service-sas"
    },
    {
      "id": "x04",
      "sk": "C11",
      "d": "compute",
      "t": "vm",
      "type": "m",
      "q": "Which statements about availability sets are true? <i>Select two.</i>",
      "o": [
        "VMs in a set are spread across fault domains and update domains",
        "An existing VM can be added to a set without recreating it",
        "Two or more VMs in a set give a 99.95% SLA",
        "A VM can be in an availability set and an availability zone"
      ],
      "a": [
        0,
        2
      ],
      "x": "Sets are chosen at creation only, and they're mutually exclusive with zones.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/change-availability-set"
    },
    {
      "id": "x05",
      "sk": "C24",
      "d": "compute",
      "t": "appservice",
      "type": "m",
      "q": "Which items move with the app content during a slot swap by default? <i>Select two.</i>",
      "o": [
        "App settings not marked as slot settings",
        "Handler mappings",
        "Custom domain names",
        "Scale settings",
        "Managed identities"
      ],
      "a": [
        0,
        1
      ],
      "x": "Non-sticky app settings, connection strings, and handler mappings swap. Domains, scale, and identities stay with the slot.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "x06",
      "sk": "N6",
      "d": "network",
      "t": "nsg",
      "type": "m",
      "q": "Which can be used as the source of an NSG security rule? <i>Select three.</i>",
      "o": [
        "An application security group",
        "A service tag such as Internet",
        "An IP address range in CIDR",
        "A route table",
        "A private DNS zone"
      ],
      "a": [
        0,
        1,
        2
      ],
      "x": "NSG sources and destinations: IPs/CIDRs, service tags, ASGs, or Any.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview"
    },
    {
      "id": "x07",
      "sk": "N8",
      "d": "network",
      "t": "nsg",
      "type": "m",
      "q": "You deploy Azure Bastion Basic. Which requirements apply? <i>Select two.</i>",
      "o": [
        "A subnet named AzureBastionSubnet, /26 or larger",
        "A Standard SKU static public IP",
        "A public IP on every target VM",
        "A VPN gateway"
      ],
      "a": [
        0,
        1
      ],
      "x": "Bastion needs its own subnet and a Standard static public IP (except Developer and Premium private-only). Target VMs need no public IP.",
      "learn": "https://learn.microsoft.com/en-us/azure/bastion/configuration-settings"
    },
    {
      "id": "x08",
      "sk": "M4",
      "d": "monitor",
      "t": "monitor",
      "type": "m",
      "q": "Which can an action group do when an alert fires? <i>Select three.</i>",
      "o": [
        "Send an SMS",
        "Run an Automation runbook",
        "Call a webhook",
        "Suppress alerts during a maintenance window",
        "Create a diagnostic setting"
      ],
      "a": [
        0,
        1,
        2
      ],
      "x": "Suppression is an alert processing rule, not an action group.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
    },
    {
      "id": "x09",
      "sk": "M7",
      "d": "monitor",
      "t": "backup",
      "type": "m",
      "q": "Which workloads can you protect with a Recovery Services vault? <i>Select three.</i>",
      "o": [
        "Azure VMs",
        "Azure file shares",
        "SQL Server in Azure VMs",
        "Azure Blobs (operational backup)",
        "Azure Database for PostgreSQL flexible server"
      ],
      "a": [
        0,
        1,
        2
      ],
      "x": "Blobs and PostgreSQL use a Backup vault.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-recovery-services-vault-overview"
    },
    {
      "id": "x10",
      "sk": "S7",
      "d": "storage",
      "t": "stg-accounts",
      "type": "m",
      "q": "Which redundancy options support the Archive access tier? <i>Select three.</i>",
      "o": [
        "LRS",
        "GRS",
        "RA-GRS",
        "ZRS",
        "GZRS"
      ],
      "a": [
        0,
        1,
        2
      ],
      "x": "Archive isn't supported on ZRS, GZRS, or RA-GZRS.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
    },
    {
      "id": "k01",
      "code": 1,
      "sk": "C9",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "You must resize VM1 with Azure PowerShell. Which sequence works?",
      "o": [
        "Set-AzVMSize -Name VM1 -Size Standard_D4s_v5",
        "$vm = Get-AzVM -ResourceGroupName RG1 -Name VM1; $vm.HardwareProfile.VmSize = 'Standard_D4s_v5'; Update-AzVM -VM $vm -ResourceGroupName RG1",
        "Resize-AzVM -VM VM1 -Size Standard_D4s_v5",
        "Update-AzVM -Name VM1 -Size Standard_D4s_v5"
      ],
      "a": 1,
      "x": "Az PowerShell has no Set-AzVMSize or Resize-AzVM. You change the VM object's HardwareProfile.VmSize and push it with Update-AzVM.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm"
    },
    {
      "id": "k02",
      "code": 1,
      "sk": "C6",
      "d": "compute",
      "t": "vm",
      "type": "m",
      "q": "Which commands stop compute billing for VM1? <i>Select two.</i>",
      "o": [
        "az vm deallocate -g RG1 -n VM1",
        "az vm stop -g RG1 -n VM1",
        "Stop-AzVM -ResourceGroupName RG1 -Name VM1",
        "Stop-AzVM -ResourceGroupName RG1 -Name VM1 -StayProvisioned"
      ],
      "a": [
        0,
        2
      ],
      "x": "az vm stop keeps the VM allocated, so it's still billed. Stop-AzVM deallocates by default, and -StayProvisioned keeps it allocated.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/states-billing"
    },
    {
      "id": "k03",
      "code": 1,
      "sk": "I7",
      "d": "identity",
      "t": "rbac",
      "type": "h",
      "q": "Complete the command to give the group 'Ops' (object ID 1111…) Reader on resource group RG-Prod.<pre>New-AzRoleAssignment ___A___ 1111-… -RoleDefinitionName Reader ___B___ RG-Prod</pre>",
      "parts": [
        {
          "l": "A",
          "o": [
            "-ObjectId",
            "-SignInName",
            "-GroupName"
          ],
          "a": 0
        },
        {
          "l": "B",
          "o": [
            "-ResourceGroupName",
            "-Scope",
            "-ResourceName"
          ],
          "a": 0
        }
      ],
      "x": "Groups and service principals use -ObjectId (-SignInName is for users). -ResourceGroupName sets the RG scope (or use -Scope with a full ID).",
      "learn": "https://learn.microsoft.com/en-us/powershell/module/az.resources/new-azroleassignment"
    },
    {
      "id": "k04",
      "code": 1,
      "sk": "I7",
      "d": "identity",
      "t": "rbac",
      "type": "s",
      "q": "What does this command do?<pre>az role assignment create --assignee ann@contoso.com \\\n  --role \"Storage Blob Data Reader\" \\\n  --scope /subscriptions/&lt;sub&gt;/resourceGroups/rg-data/providers/Microsoft.Storage/storageAccounts/st1</pre>",
      "o": [
        "Lets Ann read blob data in st1 using Entra auth",
        "Lets Ann list the keys of st1",
        "Lets Ann read blobs in every storage account in rg-data",
        "Makes Ann Owner of st1"
      ],
      "a": 0,
      "x": "A data-plane role scoped to one storage account. It doesn't include listKeys.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access"
    },
    {
      "id": "k05",
      "code": 1,
      "sk": "I11",
      "d": "identity",
      "t": "governance",
      "type": "s",
      "q": "A resource has tags Env=Prod and Owner=Ann. You run:<pre>Update-AzTag -ResourceId $id -Tag @{CostCenter=\"4711\"} -Operation Replace</pre>Which tags remain?",
      "o": [
        "Env, Owner, CostCenter",
        "Only CostCenter",
        "Env and Owner",
        "None"
      ],
      "a": 1,
      "x": "Replace swaps the whole tag set. Merge would keep Env and Owner and add CostCenter.",
      "learn": "https://learn.microsoft.com/en-us/powershell/module/az.resources/update-aztag"
    },
    {
      "id": "k06",
      "code": 1,
      "sk": "I9",
      "d": "identity",
      "t": "governance",
      "type": "s",
      "q": "This command fails:<pre>az policy assignment create --name inherit-cc --policy &lt;modifyDef&gt; \\\n  --scope /subscriptions/&lt;sub&gt; --mi-system-assigned</pre>The policy uses the Modify effect. What should you add?",
      "o": [
        "--location westeurope (and typically --role/--identity-scope for remediation)",
        "--enforcement-mode DoNotEnforce",
        "--not-scopes",
        "--display-name"
      ],
      "a": 0,
      "x": "A policy assignment with a managed identity needs a location. The identity also needs a role (for example Contributor) to remediate.",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/how-to/remediate-resources"
    },
    {
      "id": "k07",
      "code": 1,
      "sk": "I10",
      "d": "identity",
      "t": "governance",
      "type": "h",
      "q": "Complete the Bicep to prevent deletion of storage account sa.<pre>resource lock 'Microsoft.Authorization/locks@2020-05-01' = {\n  name: 'no-delete'\n  ___A___: sa\n  properties: { level: '___B___' }\n}</pre>",
      "parts": [
        {
          "l": "A",
          "o": [
            "scope",
            "parent",
            "dependsOn"
          ],
          "a": 0
        },
        {
          "l": "B",
          "o": [
            "CanNotDelete",
            "ReadOnly",
            "Delete"
          ],
          "a": 0
        }
      ],
      "x": "Locks are extension resources, so they take scope. The API value is CanNotDelete (the portal label is 'Delete').",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
    },
    {
      "id": "k08",
      "code": 1,
      "sk": "I6",
      "d": "identity",
      "t": "rbac",
      "type": "s",
      "q": "In Bicep, which value should you use for the <code>name</code> of a Microsoft.Authorization/roleAssignments resource?",
      "o": [
        "guid(sa.id, principalId, roleDefinitionId)",
        "'ra-storage-reader'",
        "uniqueString(sa.id)",
        "principalId"
      ],
      "a": 0,
      "x": "Role assignment names must be GUIDs. guid() with deterministic inputs keeps redeployments idempotent.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/scenarios-rbac"
    },
    {
      "id": "k09",
      "code": 1,
      "sk": "I3",
      "d": "identity",
      "t": "entra",
      "type": "o",
      "q": "Using Microsoft Graph PowerShell, you must license new user ann@contoso.com. Arrange the commands.",
      "items": [
        "Connect-MgGraph -Scopes User.ReadWrite.All",
        "Update-MgUser -UserId ann@contoso.com -UsageLocation BE",
        "Set-MgUserLicense -UserId ann@contoso.com -AddLicenses @{SkuId=$sku} -RemoveLicenses @()"
      ],
      "pool": [
        "Set-MsolUserLicense -UserPrincipalName ann@contoso.com",
        "New-AzRoleAssignment -SignInName ann@contoso.com"
      ],
      "x": "Connect, set the usage location, then license. MSOnline cmdlets are retired.",
      "learn": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users"
    },
    {
      "id": "k10",
      "code": 1,
      "sk": "S2",
      "d": "storage",
      "t": "stg-access",
      "type": "s",
      "q": "Which command creates a <b>user delegation SAS</b> for container 'reports'?",
      "o": [
        "az storage container generate-sas --account-name st1 -n reports --permissions rl --expiry 2026-10-20 --auth-mode login --as-user",
        "az storage container generate-sas --account-name st1 -n reports --permissions rl --expiry 2026-10-20 --account-key &lt;key&gt;",
        "az storage account generate-sas --services b --permissions rl",
        "az storage container policy create -c reports -n p1"
      ],
      "a": 0,
      "x": "--as-user with --auth-mode login signs with a user delegation key. --account-key produces a service SAS.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-user-delegation-sas-create-cli"
    },
    {
      "id": "k11",
      "code": 1,
      "sk": "S4",
      "d": "storage",
      "t": "stg-access",
      "type": "s",
      "q": "Apps use key1. Which command is the safe first step of a zero-downtime rotation?",
      "o": [
        "az storage account keys renew -g RG -n st1 --key key2",
        "az storage account keys renew -g RG -n st1 --key key1",
        "az storage account update --allow-shared-key-access false",
        "az storage account keys list --key key1"
      ],
      "a": 0,
      "x": "Regenerate the unused key, move apps to it, then regenerate key1. --key accepts key1, key2, primary, or secondary.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-keys-manage"
    },
    {
      "id": "k12",
      "code": 1,
      "sk": "S1",
      "d": "storage",
      "t": "stg-access",
      "type": "o",
      "q": "Allow only Subnet1 to reach storage account st1 using a service endpoint, with no lock-out. Arrange the commands.",
      "items": [
        "az network vnet subnet update … -n Subnet1 --service-endpoints Microsoft.Storage",
        "az storage account network-rule add … --account-name st1 --vnet-name VNet1 --subnet Subnet1",
        "az storage account update … -n st1 --default-action Deny"
      ],
      "pool": [
        "az network private-dns zone create -n privatelink.blob.core.windows.net",
        "az storage account update -n st1 --allow-blob-public-access true"
      ],
      "x": "Endpoint on the subnet → allow rule → then flip the default action to Deny.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security"
    },
    {
      "id": "k13",
      "code": 1,
      "sk": "S6",
      "d": "storage",
      "t": "stg-accounts",
      "type": "h",
      "q": "Complete the command for a storage account that survives zone and region failures, lets apps read the secondary, and enforces TLS 1.2.<pre>az storage account create -n st1 -g RG -l westeurope --kind StorageV2 \\\n  --sku ___A___ --min-tls-version ___B___</pre>",
      "parts": [
        {
          "l": "A",
          "o": [
            "Standard_RAGZRS",
            "Standard_GZRS",
            "Standard_RAGRS",
            "Premium_ZRS"
          ],
          "a": 0
        },
        {
          "l": "B",
          "o": [
            "TLS1_2",
            "1.2",
            "Tls12"
          ],
          "a": 0
        }
      ],
      "x": "Zone + region + read secondary = RA-GZRS. The CLI value format is TLS1_2.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
    },
    {
      "id": "k14",
      "code": 1,
      "sk": "S17",
      "d": "storage",
      "t": "stg-data",
      "type": "s",
      "q": "You must enable the prerequisites for object replication on the <b>source</b> account. Which command?",
      "o": [
        "az storage account blob-service-properties update -n src -g RG --enable-versioning true --enable-change-feed true",
        "az storage account update -n src --enable-hierarchical-namespace true",
        "az storage account blob-service-properties update -n src --enable-delete-retention true",
        "az storage account or-policy create --enable-versioning"
      ],
      "a": 0,
      "x": "Source needs versioning + change feed. The destination needs versioning only.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
    },
    {
      "id": "k15",
      "code": 1,
      "sk": "S11",
      "d": "storage",
      "t": "stg-data",
      "type": "s",
      "q": "Which command creates a 1 TiB Hot file share through the management plane (no account key needed)?",
      "o": [
        "az storage share-rm create -g RG --storage-account st1 -n finance --quota 1024 --access-tier Hot",
        "az storage share create -n finance --account-key &lt;key&gt;",
        "az storage container create -n finance",
        "az storage blob upload -c finance"
      ],
      "a": 0,
      "x": "share-rm uses ARM (RBAC on the account). 'az storage share' uses the data plane.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/storage/share-rm"
    },
    {
      "id": "k16",
      "code": 1,
      "sk": "C4",
      "d": "compute",
      "t": "arm",
      "type": "s",
      "q": "A Bicep file has <code>targetScope = 'subscription'</code>. Which command deploys it?",
      "o": [
        "az deployment sub create --location westeurope --template-file main.bicep",
        "az deployment group create -g RG --template-file main.bicep",
        "New-AzResourceGroupDeployment -TemplateFile main.bicep",
        "az group create --template-file main.bicep"
      ],
      "a": 0,
      "x": "Subscription scope → az deployment sub create (New-AzSubscriptionDeployment), which needs a location.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-to-subscription"
    },
    {
      "id": "k17",
      "code": 1,
      "sk": "C4",
      "d": "compute",
      "t": "arm",
      "type": "m",
      "q": "You must preview changes, then deploy so that RG resources missing from the template are removed. Which commands? <i>Select two.</i>",
      "o": [
        "az deployment group what-if -g RG --template-file main.json",
        "az deployment group create -g RG --template-file main.json --mode Complete",
        "az deployment group validate -g RG --template-file main.json --mode Incremental",
        "az bicep build --file main.json"
      ],
      "a": [
        0,
        1
      ],
      "x": "what-if previews. Complete mode deletes resources not in the template.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-modes"
    },
    {
      "id": "k18",
      "code": 1,
      "sk": "C1",
      "d": "compute",
      "t": "arm",
      "type": "s",
      "q": "<pre>param env string = 'dev'\nparam names array = [ 'logs', 'raw', 'curated' ]\nresource sas 'Microsoft.Storage/storageAccounts@2023-05-01' = [for n in names: {\n  name: 'st${n}${uniqueString(resourceGroup().id)}'\n  location: resourceGroup().location\n  sku: { name: env == 'prod' ? 'Standard_GRS' : 'Standard_LRS' }\n  kind: 'StorageV2'\n}]</pre>Deployed with default parameters, what is created?",
      "o": [
        "3 storage accounts with Standard_LRS",
        "3 storage accounts with Standard_GRS",
        "1 storage account with Standard_LRS",
        "Nothing; the loop needs a count"
      ],
      "a": 0,
      "x": "The loop iterates the 3 names. env defaults to dev, so the ternary picks LRS.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/loops"
    },
    {
      "id": "k19",
      "code": 1,
      "sk": "C3",
      "d": "compute",
      "t": "arm",
      "type": "h",
      "q": "Complete the Bicep for a subnet as a child of <code>vnet</code>, without nesting.<pre>resource snet 'Microsoft.Network/virtualNetworks/subnets@2024-01-01' = {\n  ___A___: vnet\n  name: '___B___'\n  properties: { addressPrefix: '10.0.2.0/24' }\n}</pre>",
      "parts": [
        {
          "l": "A",
          "o": [
            "parent",
            "scope",
            "dependsOn"
          ],
          "a": 0
        },
        {
          "l": "B",
          "o": [
            "snet-db",
            "vnet1/snet-db",
            "vnet.name/snet-db"
          ],
          "a": 0
        }
      ],
      "x": "With parent, use the short child name. Without parent you'd need 'vnet1/snet-db'.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/child-resource-name-type"
    },
    {
      "id": "k20",
      "code": 1,
      "sk": "C3",
      "d": "compute",
      "t": "arm",
      "type": "s",
      "q": "Which Bicep parameter declaration marks a password as secure so its value is withheld from deployment history?",
      "o": [
        "@secure()\nparam adminPassword string",
        "param adminPassword securestring",
        "@sensitive param adminPassword string",
        "param adminPassword string = keyVault()"
      ],
      "a": 0,
      "x": "The secure decorator marks a string or object parameter as sensitive. Avoid returning secrets in ordinary outputs or writing them to resource properties that expose their values.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/parameters"
    },
    {
      "id": "k21",
      "code": 1,
      "sk": "C5",
      "d": "compute",
      "t": "arm",
      "type": "m",
      "q": "Which commands produce a template from existing Azure state or history? <i>Select two.</i>",
      "o": [
        "az group export -n RG",
        "Save-AzResourceGroupDeploymentTemplate -ResourceGroupName RG -DeploymentName d1",
        "az bicep build --file main.bicep",
        "az deployment group what-if"
      ],
      "a": [
        0,
        1
      ],
      "x": "group export captures current resources. Save-…DeploymentTemplate retrieves the template used in a deployment.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/export-template-portal"
    },
    {
      "id": "k22",
      "code": 1,
      "sk": "C7",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "Which CLI command enables encryption at host on an existing (deallocated) VM?",
      "o": [
        "az vm update -g RG -n VM1 --set securityProfile.encryptionAtHost=true",
        "az vm encryption enable -g RG -n VM1",
        "az disk update --encryption-type EncryptionAtHost",
        "az vm update -g RG -n VM1 --enable-secure-boot"
      ],
      "a": 0,
      "x": "az vm encryption enable is Azure Disk Encryption (in-guest), not encryption at host.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/disks-enable-host-based-encryption-cli"
    },
    {
      "id": "k23",
      "code": 1,
      "sk": "C10",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "You run <code>$vm = Add-AzVMDataDisk -VM $vm -Name data01 -CreateOption Empty -DiskSizeInGB 128 -Lun 1</code>. No disk appears in Azure. Why?",
      "o": [
        "You must run Update-AzVM -VM $vm -ResourceGroupName RG to apply the change",
        "-CreateOption must be Attach",
        "The VM must be in an availability set",
        "Data disks need -Caching None"
      ],
      "a": 0,
      "x": "Add-AzVMDataDisk only modifies the local VM object.",
      "learn": "https://learn.microsoft.com/en-us/powershell/module/az.compute/add-azvmdatadisk"
    },
    {
      "id": "k24",
      "code": 1,
      "sk": "C12",
      "d": "compute",
      "t": "vmss",
      "type": "s",
      "q": "<pre>az monitor autoscale rule create -g RG --autoscale-name as-web \\\n  --condition \"Percentage CPU > 70 avg 10m\" --scale out 2</pre>What does this rule do?",
      "o": [
        "Adds 2 instances when average CPU over 10 minutes exceeds 70%",
        "Sets the instance count to 2",
        "Removes 2 instances when CPU is below 70%",
        "Scales out by 2 every 10 minutes regardless of load"
      ],
      "a": 0,
      "x": "The condition is metric > threshold, aggregation and window. --scale out N adds N.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/monitor/autoscale/rule?view=azure-cli-latest"
    },
    {
      "id": "k25",
      "code": 1,
      "sk": "C14",
      "d": "compute",
      "t": "containers",
      "type": "h",
      "q": "Complete the command so a nightly report container uses 2 GB of RAM, retries failures, and stays stopped after success.<pre>az container create -g RG -n job1 --image acr1.azurecr.io/rep:v1 \\\n  --os-type Linux --cpu 1 --memory ___A___ --restart-policy ___B___</pre>",
      "parts": [
        {
          "l": "A",
          "o": [
            "2",
            "2048",
            "2Gi"
          ],
          "a": 0
        },
        {
          "l": "B",
          "o": [
            "OnFailure",
            "Always",
            "Never-Restart"
          ],
          "a": 0
        }
      ],
      "x": "--memory is in GB. OnFailure restarts only on non-zero exit. Always is the default.",
      "learn": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-restart-policy"
    },
    {
      "id": "k26",
      "code": 1,
      "sk": "C16",
      "d": "compute",
      "t": "containers",
      "type": "s",
      "q": "<pre>az containerapp create … --min-replicas 0 --max-replicas 30 \\\n  --scale-rule-name q --scale-rule-type azure-queue \\\n  --scale-rule-metadata queueName=orders queueLength=20 accountName=st1 \\\n  --scale-rule-auth connection=queue-conn</pre>There are 130 messages in the queue. What target replica count does the queue rule calculate?",
      "o": [
        "7",
        "20",
        "30",
        "1"
      ],
      "a": 0,
      "x": "ceil(130/20) = 7, within max 30. With an empty queue it scales to 0.",
      "learn": "https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
    },
    {
      "id": "k27",
      "code": 1,
      "sk": "C13",
      "d": "compute",
      "t": "containers",
      "type": "s",
      "q": "<code>az acr replication create --registry acr1 --location northeurope</code> fails. What's the most likely reason?",
      "o": [
        "acr1 isn't Premium SKU",
        "The location must be the paired region",
        "The admin user is disabled",
        "az acr login wasn't run"
      ],
      "a": 0,
      "x": "Geo-replication requires Premium: az acr update -n acr1 --sku Premium.",
      "learn": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-skus"
    },
    {
      "id": "k28",
      "code": 1,
      "sk": "C18",
      "d": "compute",
      "t": "appservice",
      "type": "m",
      "q": "Match the intent: which commands <b>scale up</b> and <b>scale out</b> the plan? <i>Select two.</i>",
      "o": [
        "az appservice plan update -g RG -n asp1 --sku P1V3",
        "az appservice plan update -g RG -n asp1 --number-of-workers 4",
        "az webapp scale --instances 4",
        "az webapp update --sku P1V3"
      ],
      "a": [
        0,
        1
      ],
      "x": "--sku changes size/tier (up). --number-of-workers changes the instance count (out). Scaling applies to the plan, not the app.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/appservice/plan"
    },
    {
      "id": "k29",
      "code": 1,
      "sk": "C24",
      "d": "compute",
      "t": "appservice",
      "type": "s",
      "q": "Which command sets DB_CONN on the staging slot so it stays with that slot during swaps?",
      "o": [
        "az webapp config appsettings set -g RG -n app1 --slot staging --slot-settings DB_CONN=…",
        "az webapp config appsettings set -g RG -n app1 --slot staging --settings DB_CONN=…",
        "az webapp config connection-string set --sticky false",
        "az webapp deployment slot swap --preserve DB_CONN"
      ],
      "a": 0,
      "x": "--slot-settings marks the setting slot-specific (sticky). --settings values swap.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/webapp/config/appsettings"
    },
    {
      "id": "k30",
      "code": 1,
      "sk": "C24",
      "d": "compute",
      "t": "appservice",
      "type": "s",
      "q": "Which command sends 20% of production traffic to the staging slot?",
      "o": [
        "az webapp traffic-routing set -g RG -n app1 --distribution staging=20",
        "az webapp deployment slot swap --percent 20",
        "az webapp config set --routing staging:20",
        "az network lb rule create --weight 20"
      ],
      "a": 0,
      "x": "traffic-routing set --distribution slot=percent. The rest goes to production.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/webapp/traffic-routing"
    },
    {
      "id": "k31",
      "code": 1,
      "sk": "C17",
      "d": "compute",
      "t": "appservice",
      "type": "h",
      "q": "Complete the Bicep for a Linux App Service plan and app.<pre>resource plan 'Microsoft.Web/serverfarms@2023-12-01' = {\n  name: 'asp1'\n  location: loc\n  sku: { name: 'S1' }\n  kind: 'linux'\n  properties: { ___A___: true }\n}\nresource app 'Microsoft.Web/sites@2023-12-01' = {\n  name: 'app1'\n  location: loc\n  kind: 'app,linux'\n  properties: { ___B___: plan.id, httpsOnly: true }\n}</pre>",
      "parts": [
        {
          "l": "A",
          "o": [
            "reserved",
            "isLinux",
            "linux"
          ],
          "a": 0
        },
        {
          "l": "B",
          "o": [
            "serverFarmId",
            "appServicePlan",
            "planId"
          ],
          "a": 0
        }
      ],
      "x": "A Linux plan needs reserved: true (with kind linux). Apps reference the plan via serverFarmId.",
      "learn": "https://learn.microsoft.com/en-us/azure/templates/microsoft.web/serverfarms"
    },
    {
      "id": "k32",
      "code": 1,
      "sk": "N2",
      "d": "network",
      "t": "vnet",
      "type": "s",
      "q": "You run only:<pre>az network vnet peering create -g RG -n hub-to-spoke --vnet-name hub \\\n  --remote-vnet &lt;spokeId&gt; --allow-vnet-access</pre>What is the peering state, and is traffic flowing?",
      "o": [
        "Initiated; no traffic until the spoke-to-hub peering is created",
        "Connected; traffic flows both ways",
        "Connected; traffic flows hub→spoke only",
        "Failed; peering needs a gateway"
      ],
      "a": 0,
      "x": "Each command creates one direction. The status is Initiated until the reverse peering exists, then Connected.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/network/vnet/peering"
    },
    {
      "id": "k33",
      "code": 1,
      "sk": "N1",
      "d": "network",
      "t": "vnet",
      "type": "s",
      "q": "<pre>$vnet = Get-AzVirtualNetwork -ResourceGroupName RG -Name vnet1\nAdd-AzVirtualNetworkSubnetConfig -Name snet-db -VirtualNetwork $vnet -AddressPrefix 10.0.2.0/24</pre>The subnet doesn't appear in the portal. What's missing?",
      "o": [
        "$vnet | Set-AzVirtualNetwork",
        "New-AzVirtualNetwork",
        "A route table",
        "Restart the VNet"
      ],
      "a": 0,
      "x": "*-Config cmdlets only change the local object. Set-AzVirtualNetwork commits it.",
      "learn": "https://learn.microsoft.com/en-us/powershell/module/az.network/add-azvirtualnetworksubnetconfig"
    },
    {
      "id": "k34",
      "code": 1,
      "sk": "N4",
      "d": "network",
      "t": "vnet",
      "type": "h",
      "q": "Complete the route so all internet traffic from Subnet-App goes to firewall 10.0.0.4.<pre>az network route-table route create -g RG --route-table-name rt1 -n default \\\n  --address-prefix ___A___ --next-hop-type ___B___ --next-hop-ip-address 10.0.0.4</pre>",
      "parts": [
        {
          "l": "A",
          "o": [
            "0.0.0.0/0",
            "Internet",
            "*"
          ],
          "a": 0
        },
        {
          "l": "B",
          "o": [
            "VirtualAppliance",
            "VirtualNetworkGateway",
            "Internet",
            "VnetLocal"
          ],
          "a": 0
        }
      ],
      "x": "Default route 0.0.0.0/0 to VirtualAppliance with the NVA IP. Also associate the table with the subnet and enable IP forwarding on the NVA NIC.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/network/route-table/route"
    },
    {
      "id": "k35",
      "code": 1,
      "sk": "N6",
      "d": "network",
      "t": "nsg",
      "type": "h",
      "q": "Complete the NSG rule so web servers (ASG asg-web) accept HTTPS from the internet, evaluated before any other custom rule.<pre>az network nsg rule create -g RG --nsg-name nsg1 -n allow-https --priority ___A___ \\\n  --direction Inbound --access Allow --protocol Tcp --source-address-prefixes ___B___ \\\n  ___C___ asg-web --destination-port-ranges 443</pre>",
      "parts": [
        {
          "l": "A",
          "o": [
            "100",
            "4096",
            "65000"
          ],
          "a": 0
        },
        {
          "l": "B",
          "o": [
            "Internet",
            "VirtualNetwork",
            "AzureLoadBalancer"
          ],
          "a": 0
        },
        {
          "l": "C",
          "o": [
            "--destination-asgs",
            "--destination-address-prefixes",
            "--asg"
          ],
          "a": 0
        }
      ],
      "x": "Lowest custom priority = 100. The Internet service tag. ASGs use --source-asgs/--destination-asgs.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/network/nsg/rule"
    },
    {
      "id": "k36",
      "code": 1,
      "sk": "N8",
      "d": "network",
      "t": "nsg",
      "type": "s",
      "q": "<code>az network bastion ssh --name bas1 -g RG --target-resource-id &lt;vmId&gt; --auth-type ssh-key --username azureuser --ssh-key ~/.ssh/id_rsa</code> fails with a feature error. Bastion is Basic SKU. What should you do?",
      "o": [
        "Upgrade Bastion to Standard (or Premium)",
        "Add a public IP to the VM",
        "Rename the subnet to BastionSubnet",
        "Use --auth-type password"
      ],
      "a": 0,
      "x": "Native client (CLI ssh/rdp) needs Standard or higher.",
      "learn": "https://learn.microsoft.com/en-us/azure/bastion/connect-vm-native-client-linux"
    },
    {
      "id": "k37",
      "code": 1,
      "sk": "N10",
      "d": "network",
      "t": "nsg",
      "type": "s",
      "q": "<pre>az network private-endpoint create -g RG -n pe1 --vnet-name vnet1 --subnet snet-pe \\\n  --private-connection-resource-id &lt;storageId&gt; --group-id ___ --connection-name c1</pre>The endpoint must serve Azure Files SMB. Which group ID?",
      "o": [
        "file",
        "blob",
        "smb",
        "share"
      ],
      "a": 0,
      "x": "The group ID is the sub-resource: blob, file, queue, table, dfs, web.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints"
    },
    {
      "id": "k38",
      "code": 1,
      "sk": "N11",
      "d": "network",
      "t": "dnslb",
      "type": "s",
      "q": "Which command makes VMs in vnet1 register their names automatically in corp.contoso.com?",
      "o": [
        "az network private-dns link vnet create -g RG -z corp.contoso.com -n l1 --virtual-network vnet1 --registration-enabled true",
        "az network dns zone create -n corp.contoso.com --zone-type Private",
        "az network vnet update --dns-servers 168.63.129.16",
        "az network private-dns record-set a add-record --auto"
      ],
      "a": 0,
      "x": "--registration-enabled true on the private zone's VNet link.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/network/private-dns/link/vnet"
    },
    {
      "id": "k39",
      "code": 1,
      "sk": "N12",
      "d": "network",
      "t": "dnslb",
      "type": "h",
      "q": "Complete the LB rule so a client always reaches the same backend and probe hp80 decides health.<pre>az network lb rule create -g RG --lb-name lb1 -n http --protocol Tcp \\\n  --frontend-port 80 --backend-port 80 --probe-name hp80 \\\n  --load-distribution ___A___</pre>",
      "parts": [
        {
          "l": "A",
          "o": [
            "SourceIP",
            "Default",
            "SourceIPProtocol",
            "RoundRobin"
          ],
          "a": 0
        }
      ],
      "x": "SourceIP = Client IP (2-tuple) persistence. Default = 5-tuple. SourceIPProtocol = 3-tuple.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/network/lb/rule"
    },
    {
      "id": "k40",
      "code": 1,
      "sk": "N5",
      "d": "network",
      "t": "vnet",
      "type": "s",
      "q": "Which command tells you which NSG rule blocks TCP 1433 from VM1 (10.0.1.4) to 10.0.2.5?",
      "o": [
        "az network watcher test-ip-flow --vm VM1 --direction Outbound --protocol TCP --local 10.0.1.4:* --remote 10.0.2.5:1433",
        "az network watcher show-next-hop --vm VM1 --dest-ip 10.0.2.5",
        "az network watcher flow-log create",
        "az network nic show-effective-route-table"
      ],
      "a": 0,
      "x": "test-ip-flow = IP flow verify (returns the rule). show-next-hop = routing.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/network/watcher"
    },
    {
      "id": "k41",
      "code": 1,
      "sk": "M2",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "In Bicep, how do you attach a diagnostic setting to an existing storage account's blob service?",
      "o": [
        "Declare Microsoft.Insights/diagnosticSettings with scope: blobService (an existing reference to …/blobServices/default)",
        "Add diagnosticSettings inside the storage account's properties",
        "Use parent: sa",
        "Set dependsOn: [sa]"
      ],
      "a": 0,
      "x": "Diagnostic settings are extension resources: scope points to the target resource (the blob service for blob logs).",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
    },
    {
      "id": "k42",
      "code": 1,
      "sk": "M4",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "<pre>az monitor alert-processing-rule create -g RG -n mute --rule-type ___ \\\n  --scopes /subscriptions/&lt;sub&gt;/resourceGroups/rg-prod --schedule-recurrence-type Weekly …</pre>The rule must suppress notifications during maintenance. Which rule type?",
      "o": [
        "RemoveAllActionGroups",
        "AddActionGroups",
        "Suppress",
        "DisableAlerts"
      ],
      "a": 0,
      "x": "The only two types are AddActionGroups and RemoveAllActionGroups (suppression).",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/monitor/alert-processing-rule"
    },
    {
      "id": "k43",
      "code": 1,
      "sk": "M4",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "<code>az monitor metrics alert create -g RG -n cpu --scopes &lt;vmId&gt; --condition \"avg Percentage CPU &gt; 80\" --window-size 5m --evaluation-frequency 1m --action ag1</code>. When does it fire?",
      "o": [
        "When the 5-minute average CPU exceeds 80%, checked every minute",
        "When CPU exceeds 80% once in 5 minutes",
        "Every minute regardless",
        "When 80 alerts occur"
      ],
      "a": 0,
      "x": "Aggregation avg over the window, evaluated at the frequency.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-create-metric-alert-rule"
    },
    {
      "id": "k44",
      "code": 1,
      "sk": "M7",
      "d": "monitor",
      "t": "backup",
      "type": "o",
      "q": "With Azure CLI, protect VM1 in a new vault using LRS. Arrange the commands.",
      "items": [
        "az backup vault create -g RG -n rsv1 -l westeurope",
        "az backup vault backup-properties set -g RG -n rsv1 --backup-storage-redundancy LocallyRedundant",
        "az backup protection enable-for-vm -g RG --vault-name rsv1 --vm VM1 --policy-name DefaultPolicy"
      ],
      "pool": [
        "az dataprotection backup-instance create",
        "az backup vault delete"
      ],
      "x": "Redundancy must be set before the first item is protected. az dataprotection is for Backup vaults.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/quick-backup-vm-cli"
    },
    {
      "id": "k45",
      "code": 1,
      "sk": "M8",
      "d": "monitor",
      "t": "backup",
      "type": "s",
      "q": "Which command family creates and manages an <b>Azure Backup vault</b> (disks, blobs, PostgreSQL)?",
      "o": [
        "az dataprotection backup-vault …",
        "az backup vault …",
        "az recoveryservices …",
        "az storage account backup …"
      ],
      "a": 0,
      "x": "Backup vault = az dataprotection / *-AzDataProtection*. Recovery Services vault = az backup / *-AzRecoveryServices*.",
      "learn": "https://learn.microsoft.com/en-us/cli/azure/dataprotection/backup-vault"
    },
    {
      "id": "e01",
      "ex": 1,
      "sk": "I2",
      "d": "identity",
      "t": "entra",
      "type": "h",
      "q": "Your tenant has these users:<div class=\"exhibit\"><table><thead><tr><th>Name</th><th>Department</th><th>Country</th><th>User type</th></tr></thead><tbody><tr><td>User1</td><td>Sales</td><td>BE</td><td>Member</td></tr><tr><td>User2</td><td>sales</td><td>NL</td><td>Member</td></tr><tr><td>User3</td><td>Sales</td><td>BE</td><td>Guest</td></tr></tbody></table></div>You create a dynamic security group with the rule <code>(user.department -eq \"Sales\") -and (user.country -eq \"BE\")</code>. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "User1 is a member of the group.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "User2 is a member of the group.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "User3 is a member of the group.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "String comparisons in membership rules are case-insensitive, so User2 matches the department but fails on country NL. Guests are evaluated like any user unless the rule filters on userType.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "e02",
      "ex": 1,
      "sk": "I8",
      "d": "identity",
      "t": "rbac",
      "type": "h",
      "q": "Subscription Sub1 contains resource group RG1, which contains VM1. These role assignments exist:<div class=\"exhibit\"><table><thead><tr><th>User</th><th>Role</th><th>Scope</th></tr></thead><tbody><tr><td>User1</td><td>Owner</td><td>RG1</td></tr><tr><td>User2</td><td>Contributor</td><td>Sub1</td></tr><tr><td>User3</td><td>User Access Administrator</td><td>Sub1</td></tr><tr><td>User4</td><td>Reader / Virtual Machine Contributor</td><td>Sub1 / VM1</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "User2 can assign the Reader role to another user on RG1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "User3 can create a virtual machine in RG1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "User4 can restart VM1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "Contributor can't write role assignments. User Access Administrator manages access only. Roles are additive, so User4 gets VM Contributor on VM1.",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles/privileged"
    },
    {
      "id": "e03",
      "ex": 1,
      "sk": "I10",
      "d": "identity",
      "t": "governance",
      "type": "h",
      "q": "Resource group RG1 has a <b>ReadOnly</b> lock. RG1 contains:<div class=\"exhibit\"><table><thead><tr><th>Resource</th><th>Type</th><th>Additional lock</th></tr></thead><tbody><tr><td>VM1</td><td>Virtual machine (running)</td><td>None</td></tr><tr><td>st1</td><td>Storage account</td><td>CanNotDelete</td></tr></tbody></table></div>A user has the Owner role on RG1. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "The user can add a tag to VM1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "The user can restart VM1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "An application can read blobs in st1 by using an existing SAS token.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "The RG ReadOnly lock is inherited and blocks writes/actions (tags, restart) even for Owners. Data-plane access with a SAS isn't a management operation.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
    },
    {
      "id": "e04",
      "ex": 1,
      "sk": "I9",
      "d": "identity",
      "t": "governance",
      "type": "h",
      "q": "You assign the built-in policy <b>Allowed locations</b> (West Europe, North Europe) to subscription Sub1, with an exclusion for RG2. Sub1 contains:<div class=\"exhibit\"><table><thead><tr><th>Resource group</th><th>Existing resource</th><th>Location</th></tr></thead><tbody><tr><td>RG1</td><td>st1 (storage)</td><td>East US</td></tr><tr><td>RG2</td><td>None</td><td>—</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "You can create a VM in East US in RG1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "You can create a VM in East US in RG2.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "st1 is deleted by the policy.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Deny blocks new non-compliant deployments. Excluded scopes aren't evaluated. Existing resources are only flagged as non-compliant, never deleted.",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny"
    },
    {
      "id": "e05",
      "ex": 1,
      "sk": "I11",
      "d": "identity",
      "t": "governance",
      "type": "h",
      "q": "RG1 has the tag <b>Dept: IT</b>. VM1 already exists in RG1 without tags. You then assign <b>Inherit a tag from the resource group if missing</b> (tag name Dept) to RG1, without creating a remediation task. You then create these storage accounts in RG1:<div class=\"exhibit\"><table><thead><tr><th>Account</th><th>Tags at creation</th></tr></thead><tbody><tr><td>st2</td><td>none</td></tr><tr><td>st3</td><td>Dept: HR</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "VM1 has the tag Dept: IT.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "st2 has the tag Dept: IT.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "st3 has the tag Dept: IT.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Modify applies on create/update. Existing VM1 needs remediation. 'If missing' never overwrites an existing value (HR stays).",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/tutorials/govern-tags"
    },
    {
      "id": "e06",
      "ex": 1,
      "sk": "I15",
      "d": "identity",
      "t": "governance",
      "type": "h",
      "q": "Your hierarchy:<div class=\"exhibit\"><table><thead><tr><th>Scope</th><th>Parent</th><th>Assignment</th></tr></thead><tbody><tr><td>MG1</td><td>Tenant root group</td><td>Policy: Not allowed resource types = public IP addresses (Deny)</td></tr><tr><td>MG2</td><td>MG1</td><td>User1: Contributor</td></tr><tr><td>Sub1</td><td>MG2</td><td>—</td></tr><tr><td>MG3</td><td>Tenant root group</td><td>—</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "User1 can create a storage account in Sub1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "User1 can create a public IP address in Sub1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "If Sub1 is moved to MG3, the Deny policy no longer applies to Sub1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "Inherited Contributor allows creation. Deny from MG1 still applies through MG2. Under MG3 (not below MG1) the policy no longer applies.",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"
    },
    {
      "id": "e07",
      "ex": 1,
      "sk": "I5",
      "d": "identity",
      "t": "entra",
      "type": "h",
      "q": "SSPR is set to <b>Selected</b> with group <b>GroupA</b>. GroupB is a member of GroupA.<div class=\"exhibit\"><table><thead><tr><th>User</th><th>Membership</th><th>Role</th></tr></thead><tbody><tr><td>User1</td><td>GroupB</td><td>None</td></tr><tr><td>User2</td><td>None</td><td>Global Administrator</td></tr><tr><td>User3</td><td>None</td><td>None</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "User1 can use SSPR.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "User2 can use SSPR.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "User3 can use SSPR.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Nested members of the selected group are included. Administrators are always enabled for SSPR (two methods). User3 isn't in scope.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr"
    },
    {
      "id": "e08",
      "ex": 1,
      "sk": "I3",
      "d": "identity",
      "t": "entra",
      "type": "s",
      "q": "You plan to assign Microsoft 365 E3 licenses directly to these users:<div class=\"exhibit\"><table><thead><tr><th>User</th><th>Usage location</th><th>Account enabled</th></tr></thead><tbody><tr><td>User1</td><td>Belgium</td><td>Yes</td></tr><tr><td>User2</td><td>(empty)</td><td>Yes</td></tr><tr><td>User3</td><td>Netherlands</td><td>No (sign-in blocked)</td></tr></tbody></table></div>To which users can you assign the license?",
      "o": [
        "User1 only",
        "User1 and User3",
        "User1, User2, and User3",
        "User1 and User2"
      ],
      "a": 1,
      "x": "Usage location is mandatory for license assignment. Blocked sign-in doesn't prevent licensing.",
      "learn": "https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users"
    },
    {
      "id": "e09",
      "ex": 1,
      "sk": "I12",
      "d": "identity",
      "t": "governance",
      "type": "h",
      "q": "RG1 is located in West Europe and contains VM1, which is located in North Europe. You move VM1 (with its disks, NIC, and public IP) to RG2, located in East US, in the same subscription. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "After the move, VM1 runs in East US.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "VM1's resource ID changes.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "During the move, you can create new resources in RG1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Resources keep their region. The ID contains the RG name. Source and target RGs are locked for writes during the move.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-resource-group-and-subscription"
    },
    {
      "id": "e10",
      "ex": 1,
      "sk": "S13",
      "d": "storage",
      "t": "stg-data",
      "type": "s",
      "q": "You have these storage accounts:<div class=\"exhibit\"><table><thead><tr><th>Name</th><th>Kind</th><th>Performance</th><th>Redundancy</th></tr></thead><tbody><tr><td>st1</td><td>StorageV2</td><td>Standard</td><td>LRS</td></tr><tr><td>st2</td><td>StorageV2</td><td>Standard</td><td>ZRS</td></tr><tr><td>st3</td><td>BlockBlobStorage</td><td>Premium</td><td>LRS</td></tr><tr><td>st4</td><td>StorageV2</td><td>Standard</td><td>RA-GRS</td></tr></tbody></table></div>In which accounts can you set a blob to the <b>Archive</b> tier?",
      "o": [
        "st1 and st4 only",
        "st1, st2, and st4",
        "st1 only",
        "st1, st3, and st4"
      ],
      "a": 0,
      "x": "Archive requires Standard performance and LRS/GRS/RA-GRS. Not ZRS, and not premium block blob.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
    },
    {
      "id": "e11",
      "ex": 1,
      "sk": "S11",
      "d": "storage",
      "t": "stg-data",
      "type": "s",
      "q": "You have these storage accounts:<div class=\"exhibit\"><table><thead><tr><th>Name</th><th>Kind</th><th>Performance</th></tr></thead><tbody><tr><td>st1</td><td>StorageV2</td><td>Standard</td></tr><tr><td>st2</td><td>FileStorage</td><td>Premium</td></tr><tr><td>st3</td><td>BlockBlobStorage</td><td>Premium</td></tr></tbody></table></div>You need to create a classic <b>SSD-backed NFS 4.1</b> file share. Where can you create it?",
      "o": [
        "st2 only",
        "st1 and st2",
        "st1, st2, and st3",
        "st3 only"
      ],
      "a": 0,
      "x": "Of the accounts shown, only st2 provides classic SSD file shares. A premium block blob account serves blob workloads.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/files-nfs-protocol"
    },
    {
      "id": "e12",
      "ex": 1,
      "sk": "S1",
      "d": "storage",
      "t": "stg-access",
      "type": "h",
      "q": "Storage account st1 has public network access set to <b>Enabled from selected virtual networks and IP addresses</b>, with these rules:<div class=\"exhibit\"><table><thead><tr><th>Type</th><th>Value</th></tr></thead><tbody><tr><td>Virtual network</td><td>VNet1/Subnet1 (Microsoft.Storage service endpoint enabled)</td></tr><tr><td>IP range</td><td>203.0.113.0/24</td></tr></tbody></table></div>VNet1 is peered with VNet2. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "VM1 in VNet1/Subnet1 can access st1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "VM2 in VNet1/Subnet2 (no service endpoint) can access st1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "An on-premises client with public IP 203.0.113.50 can access st1 over the internet.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "Only listed subnets and IP ranges are allowed. Another subnet in the same VNet isn't covered (and peering doesn't extend VNet rules).",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security"
    },
    {
      "id": "e13",
      "ex": 1,
      "sk": "S16",
      "d": "storage",
      "t": "stg-data",
      "type": "h",
      "q": "st1 has this lifecycle rule:<pre>\"filters\": { \"blobTypes\": [\"blockBlob\"], \"prefixMatch\": [\"data/raw\"] },\n\"actions\": { \"baseBlob\": {\n  \"tierToCool\":    { \"daysAfterModificationGreaterThan\": 30 },\n  \"tierToArchive\": { \"daysAfterModificationGreaterThan\": 90 },\n  \"delete\":        { \"daysAfterModificationGreaterThan\": 365 } } }</pre>Blobs (container/name, last modified):<div class=\"exhibit\"><table><thead><tr><th>Blob</th><th>Last modified</th></tr></thead><tbody><tr><td>data/raw/a.csv</td><td>100 days ago</td></tr><tr><td>data/curated/b.csv</td><td>100 days ago</td></tr><tr><td>logs/raw/c.csv</td><td>400 days ago</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "a.csv is moved to the Archive tier.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "b.csv is moved to the Cool tier.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "c.csv is deleted.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "prefixMatch 'data/raw' = container 'data', names starting 'raw'. Only a.csv matches. Others are untouched.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-structure"
    },
    {
      "id": "e14",
      "ex": 1,
      "sk": "S2",
      "d": "storage",
      "t": "stg-access",
      "type": "h",
      "q": "You generate this SAS for a container:<pre>sp=rl&st=2026-10-15T08:00Z&se=2026-10-15T18:00Z&sip=198.51.100.0-198.51.100.255&spr=https&sr=c</pre>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "A client at 198.51.100.20 can list blobs over HTTPS at 10:00 UTC on 15 Oct.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "The same client can upload a blob at 10:00 UTC.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "A client at 198.51.100.20 can read a blob over HTTP at 12:00 UTC.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "r = read, l = list (no write). spr=https rejects HTTP. sr=c = container scope.",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/create-service-sas"
    },
    {
      "id": "e15",
      "ex": 1,
      "sk": "S8",
      "d": "storage",
      "t": "stg-accounts",
      "type": "s",
      "q": "You plan object replication from st1 to another account. Candidate destinations:<div class=\"exhibit\"><table><thead><tr><th>Account</th><th>Kind</th><th>Blob versioning</th><th>Hierarchical namespace</th></tr></thead><tbody><tr><td>st2</td><td>StorageV2</td><td>Enabled</td><td>Disabled</td></tr><tr><td>st3</td><td>StorageV2</td><td>Disabled</td><td>Disabled</td></tr><tr><td>st4</td><td>StorageV2</td><td>Enabled</td><td>Enabled</td></tr></tbody></table></div>Which account can be the destination without changes?",
      "o": [
        "st2 only",
        "st2 and st3",
        "st2 and st4",
        "st2, st3, and st4"
      ],
      "a": 0,
      "x": "The destination needs versioning, and accounts with hierarchical namespace aren't supported.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
    },
    {
      "id": "e16",
      "ex": 1,
      "sk": "S10",
      "d": "storage",
      "t": "stg-accounts",
      "type": "s",
      "q": "You need to copy 50 TB from an on-premises datacenter to Azure Blob storage. The site has a 100 Mbps internet connection that's mostly in use, and the data must arrive within 2 weeks. What should you use?",
      "o": [
        "AzCopy",
        "Azure Storage Explorer",
        "Azure Data Box",
        "Object replication"
      ],
      "a": 2,
      "x": "50 TB over a busy 100 Mbps link takes far longer than 2 weeks. Offline transfer (Data Box) is the answer. AzCopy/Explorer are network-based.",
      "learn": "https://learn.microsoft.com/en-us/azure/databox/data-box-overview"
    },
    {
      "id": "e17",
      "ex": 1,
      "sk": "S5",
      "d": "storage",
      "t": "stg-access",
      "type": "h",
      "q": "Azure Files share 'eng' uses identity-based access with on-premises AD DS. Assignments:<div class=\"exhibit\"><table><thead><tr><th>Identity</th><th>Share-level role</th><th>NTFS on \\\\eng\\\\specs</th></tr></thead><tbody><tr><td>Group1</td><td>Storage File Data SMB Share Reader</td><td>Modify</td></tr><tr><td>Group2</td><td>Storage File Data SMB Share Contributor</td><td>Read</td></tr><tr><td>Group3</td><td>None</td><td>Full control</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "Group1 members can modify files in specs.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "Group2 members can modify files in specs.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "Group3 members can read files in specs.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "The effective permission is the most restrictive of share level and NTFS. Group1 is limited to read by the share role, Group2 by NTFS, and Group3 has no share access (unless a default share-level permission is set).",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-identity-ad-ds-assign-permissions"
    },
    {
      "id": "e18",
      "ex": 1,
      "sk": "C17",
      "d": "compute",
      "t": "appservice",
      "type": "h",
      "q": "RG1 contains these App Service plans:<div class=\"exhibit\"><table><thead><tr><th>Plan</th><th>OS</th><th>Region</th><th>Tier</th></tr></thead><tbody><tr><td>ASP1</td><td>Windows</td><td>West Europe</td><td>S1</td></tr><tr><td>ASP2</td><td>Linux</td><td>West Europe</td><td>P1v3</td></tr><tr><td>ASP3</td><td>Windows</td><td>North Europe</td><td>S1</td></tr></tbody></table></div>WebApp1 (Windows, .NET) runs in ASP1. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "You can move WebApp1 to ASP2.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "You can move WebApp1 to ASP3.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "You can add 3 deployment slots to WebApp1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "Moving an app requires the same RG, region, and OS. S1 allows 5 slots.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/app-service-plan-manage"
    },
    {
      "id": "e19",
      "ex": 1,
      "sk": "C11",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "You plan to deploy VMs that run the same app in <b>West Europe</b> and <b>North Europe</b>. Each region needs a web subnet and a database subnet. What is the <b>minimum</b> number of virtual networks you need?",
      "o": [
        "1",
        "2",
        "4",
        "3"
      ],
      "a": 1,
      "x": "A VNet is regional (one per region), and it can hold multiple subnets.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq"
    },
    {
      "id": "e20",
      "ex": 1,
      "sk": "C11",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "You need an app tier that keeps at least <b>2 VMs running if any single availability zone fails</b> in a 3-zone region, with VMs spread evenly. What is the minimum number of VMs?",
      "o": [
        "2",
        "3",
        "4",
        "6"
      ],
      "a": 1,
      "x": "3 VMs, one per zone: losing one zone leaves 2. Two VMs would leave 1.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability"
    },
    {
      "id": "e21",
      "ex": 1,
      "sk": "C11",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "An availability set has six VMs, balanced evenly across two fault domains and three update domains. A single rack power failure takes one entire fault domain offline. How many VMs remain available?",
      "o": [
        "1",
        "2",
        "3",
        "4"
      ],
      "a": 2,
      "x": "Each fault domain contains three VMs. Losing one leaves the three in the other domain. The update-domain count applies to planned maintenance.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview"
    },
    {
      "id": "e22",
      "ex": 1,
      "sk": "C8",
      "d": "compute",
      "t": "vm",
      "type": "h",
      "q": "VM1 is in RG1 (Sub1) with this configuration:<div class=\"exhibit\"><table><thead><tr><th>Resource</th><th>Resource group</th></tr></thead><tbody><tr><td>VM1, OS disk, NIC1</td><td>RG1</td></tr><tr><td>VNet1</td><td>RG-Net</td></tr><tr><td>Public IP PIP1</td><td>RG1</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "You can move VM1, its disk, NIC1, and PIP1 to RG2 in Sub1 without moving VNet1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "You can move VM1, its disk, NIC1, and PIP1 to Sub2 without moving VNet1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "Moving VM1 to RG2 changes VM1's private IP address.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Within a subscription, the VM can move without the VNet. Across subscriptions, the NIC's VNet must move too. A move doesn't change networking.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/move-limitations/virtual-machines-move-limitations"
    },
    {
      "id": "e23",
      "ex": 1,
      "sk": "C16",
      "d": "compute",
      "t": "containers",
      "type": "h",
      "q": "You need to run three container workloads:<div class=\"exhibit\"><table><thead><tr><th>Workload</th><th>Requirement</th></tr></thead><tbody><tr><td>W1</td><td>Runs once nightly for 10 minutes, no scaling</td></tr><tr><td>W2</td><td>HTTP API, scales 0–20 on traffic, blue/green releases</td></tr><tr><td>W3</td><td>Needs full Kubernetes API and custom operators</td></tr></tbody></table></div>Select the service for each workload.",
      "parts": [
        {
          "l": "W1",
          "o": [
            "Azure Container Instances",
            "Azure Container Apps",
            "AKS"
          ],
          "a": 0
        },
        {
          "l": "W2",
          "o": [
            "Azure Container Instances",
            "Azure Container Apps",
            "AKS"
          ],
          "a": 1
        },
        {
          "l": "W3",
          "o": [
            "Azure Container Instances",
            "Azure Container Apps",
            "AKS"
          ],
          "a": 2
        }
      ],
      "x": "ACI for simple run-once jobs. Container Apps for autoscale to zero and revisions. AKS when you need the Kubernetes API.",
      "learn": "https://learn.microsoft.com/en-us/azure/container-apps/compare-options"
    },
    {
      "id": "e24",
      "ex": 1,
      "sk": "C24",
      "d": "compute",
      "t": "appservice",
      "type": "h",
      "q": "WebApp1 has slots production and staging. Settings:<div class=\"exhibit\"><table><thead><tr><th>Setting</th><th>Production value</th><th>Staging value</th><th>Deployment slot setting</th></tr></thead><tbody><tr><td>API_URL</td><td>api.contoso.com</td><td>api-test.contoso.com</td><td>No</td></tr><tr><td>DB_CONN</td><td>prod-db</td><td>test-db</td><td>Yes</td></tr><tr><td>Custom domain</td><td>www.contoso.com</td><td>—</td><td>n/a</td></tr></tbody></table></div>You swap staging into production. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "Production uses API_URL = api-test.contoso.com.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "Production uses DB_CONN = test-db.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "www.contoso.com now points to the code that was in staging.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "Non-sticky settings travel with the code. Sticky DB_CONN stays. The custom domain stays on production, which now runs the former staging code.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "e25",
      "ex": 1,
      "sk": "C12",
      "d": "compute",
      "t": "vmss",
      "type": "s",
      "q": "A scale set has autoscale: minimum 2, maximum 10, default 2. Rules: scale out +2 when CPU &gt; 75% (10 min avg). Scale in −1 when CPU &lt; 25% (10 min avg). Cooldown 5 min. Sustained CPU demand continues to trigger scale-out. What is the highest instance count the autoscale profile allows?",
      "o": [
        "4",
        "6",
        "8",
        "10"
      ],
      "a": 3,
      "x": "The configured maximum is 10. Evaluation intervals, cooldown, and instance provisioning affect how long it takes to get there.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-best-practices"
    },
    {
      "id": "e26",
      "ex": 1,
      "sk": "C4",
      "d": "compute",
      "t": "arm",
      "type": "h",
      "q": "RG1 contains VM1, st1, and VNet1. You deploy a template to RG1 that defines only st1 (with a changed SKU) and a new storage account st2. For each mode, select the outcome.",
      "parts": [
        {
          "l": "Incremental: what happens to VM1?",
          "o": [
            "Unchanged",
            "Deleted",
            "Deallocated"
          ],
          "a": 0
        },
        {
          "l": "Complete: what happens to VNet1?",
          "o": [
            "Unchanged",
            "Deleted",
            "Moved"
          ],
          "a": 1
        },
        {
          "l": "Both modes: st1's SKU",
          "o": [
            "Updated to the template value",
            "Unchanged",
            "Reverted to LRS"
          ],
          "a": 0
        }
      ],
      "x": "Both modes create/update what's defined. Only Complete deletes what isn't.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-modes"
    },
    {
      "id": "e27",
      "ex": 1,
      "sk": "N2",
      "d": "network",
      "t": "vnet",
      "type": "h",
      "q": "You have these virtual networks:<div class=\"exhibit\"><table><thead><tr><th>VNet</th><th>Address space</th><th>Peered with</th></tr></thead><tbody><tr><td>VNet1</td><td>10.1.0.0/16</td><td>VNet2, VNet3</td></tr><tr><td>VNet2</td><td>10.2.0.0/16</td><td>VNet1</td></tr><tr><td>VNet3</td><td>10.3.0.0/16</td><td>VNet1</td></tr><tr><td>VNet4</td><td>10.1.128.0/17</td><td>—</td></tr></tbody></table></div>No NVAs or UDRs are configured. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "A VM in VNet2 can connect to a VM in VNet3.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "A VM in VNet1 can connect to a VM in VNet3.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "You can peer VNet4 with VNet1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Peering isn't transitive. VNet4 overlaps VNet1 (10.1.128.0/17 ⊂ 10.1.0.0/16).",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
    },
    {
      "id": "e28",
      "ex": 1,
      "sk": "N7",
      "d": "network",
      "t": "nsg",
      "type": "h",
      "q": "VM1 (10.0.1.4) is in Subnet1. NSG-Subnet1 (on the subnet) and NSG-VM1 (on the NIC) have these inbound rules:<div class=\"exhibit\"><table><thead><tr><th>NSG</th><th>Priority</th><th>Port</th><th>Source</th><th>Action</th></tr></thead><tbody><tr><td>NSG-Subnet1</td><td>100</td><td>3389</td><td>Internet</td><td>Allow</td></tr><tr><td>NSG-Subnet1</td><td>200</td><td>80</td><td>Any</td><td>Allow</td></tr><tr><td>NSG-VM1</td><td>100</td><td>80</td><td>Any</td><td>Allow</td></tr><tr><td>NSG-VM1</td><td>150</td><td>3389</td><td>Any</td><td>Deny</td></tr></tbody></table></div>VM1 has a Standard public IP. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "You can RDP to VM1 from the internet.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "You can reach VM1 on HTTP port 80 from the internet.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "VM2 in Subnet1 can reach VM1 on port 443.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "Both NSGs must allow. RDP: subnet allows, NIC denies. HTTP: both allow. 443 within the VNet: the default AllowVNetInBound in both NSGs allows it.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works"
    },
    {
      "id": "e29",
      "ex": 1,
      "sk": "N4",
      "d": "network",
      "t": "vnet",
      "type": "h",
      "q": "Subnet1 (10.0.1.0/24) is associated with route table RT1:<div class=\"exhibit\"><table><thead><tr><th>Address prefix</th><th>Next hop type</th><th>Next hop IP</th></tr></thead><tbody><tr><td>0.0.0.0/0</td><td>Virtual appliance</td><td>10.0.0.4</td></tr><tr><td>10.0.2.0/24</td><td>Virtual network</td><td>—</td></tr><tr><td>10.0.3.0/24</td><td>None</td><td>—</td></tr></tbody></table></div>For traffic from VM1 in Subnet1, select the next hop.",
      "parts": [
        {
          "l": "To 8.8.8.8",
          "o": [
            "10.0.0.4",
            "Internet",
            "Dropped"
          ],
          "a": 0
        },
        {
          "l": "To 10.0.2.10",
          "o": [
            "10.0.0.4",
            "Virtual network",
            "Dropped"
          ],
          "a": 1
        },
        {
          "l": "To 10.0.3.10",
          "o": [
            "10.0.0.4",
            "Virtual network",
            "Dropped"
          ],
          "a": 2
        }
      ],
      "x": "Longest prefix match. None = drop.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
    },
    {
      "id": "e30",
      "ex": 1,
      "sk": "N11",
      "d": "network",
      "t": "dnslb",
      "type": "h",
      "q": "Private DNS zone contoso.local has these virtual network links:<div class=\"exhibit\"><table><thead><tr><th>VNet</th><th>Auto-registration</th></tr></thead><tbody><tr><td>VNet1</td><td>Enabled</td></tr><tr><td>VNet2</td><td>Disabled</td></tr></tbody></table></div>VNet3 isn't linked. VM1 is in VNet1, VM2 in VNet2, VM3 in VNet3. All VNets are peered and use Azure-provided DNS. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "An A record for VM1 is created automatically.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "VM2 can resolve vm1.contoso.local.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "VM3 can resolve vm1.contoso.local.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Only VMs in registration-enabled VNets are registered. Resolution needs a link (peering doesn't share private zones).",
      "learn": "https://learn.microsoft.com/en-us/azure/dns/private-dns-autoregistration"
    },
    {
      "id": "e31",
      "ex": 1,
      "sk": "N12",
      "d": "network",
      "t": "dnslb",
      "type": "s",
      "q": "You create an internal Standard load balancer LB1 in VNet1 (West Europe). You have these VMs:<div class=\"exhibit\"><table><thead><tr><th>VM</th><th>VNet</th><th>Region</th></tr></thead><tbody><tr><td>VM1</td><td>VNet1</td><td>West Europe</td></tr><tr><td>VM2</td><td>VNet1</td><td>West Europe</td></tr><tr><td>VM3</td><td>VNet2 (peered with VNet1)</td><td>West Europe</td></tr><tr><td>VM4</td><td>VNet5</td><td>North Europe</td></tr></tbody></table></div>Which VMs can you add to LB1's backend pool?",
      "o": [
        "VM1 and VM2 only",
        "VM1, VM2, and VM3",
        "VM1, VM2, VM3, and VM4",
        "VM1 only"
      ],
      "a": 0,
      "x": "A regional load balancer's backend pool (NIC-based) is limited to one virtual network.",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/backend-pool-management"
    },
    {
      "id": "e32",
      "ex": 1,
      "sk": "N8",
      "d": "network",
      "t": "nsg",
      "type": "h",
      "q": "Azure Bastion (Basic SKU) is deployed in VNet-Hub. You have these VNets:<div class=\"exhibit\"><table><thead><tr><th>VNet</th><th>Peered with VNet-Hub</th><th>VM</th></tr></thead><tbody><tr><td>VNet-Hub</td><td>—</td><td>VM1</td></tr><tr><td>VNet-A</td><td>Yes</td><td>VM2</td></tr><tr><td>VNet-B</td><td>No</td><td>VM3</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "You can connect to VM2 through Bastion from the Azure portal.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "You can connect to VM3 through Bastion from the Azure portal.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "You can connect to VM1 with 'az network bastion ssh'.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Basic supports peered VNets. VNet-B isn't peered. The native client requires Standard.",
      "learn": "https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison"
    },
    {
      "id": "e33",
      "ex": 1,
      "sk": "N1",
      "d": "network",
      "t": "vnet",
      "type": "s",
      "q": "You must deploy 3 web VMs, 2 app VMs, Azure Bastion, and a VPN gateway in one VNet. Each VM tier must be in its own subnet. What is the minimum number of subnets?",
      "o": [
        "3",
        "4",
        "5",
        "2"
      ],
      "a": 1,
      "x": "Web, app, AzureBastionSubnet, GatewaySubnet = 4. Bastion and the gateway each need their own dedicated subnet.",
      "learn": "https://learn.microsoft.com/en-us/azure/bastion/configuration-settings"
    },
    {
      "id": "e34",
      "ex": 1,
      "sk": "N9",
      "d": "network",
      "t": "nsg",
      "type": "s",
      "q": "You have 4 VNets in West Europe, each with 2 subnets that host VMs needing private access to a single Azure SQL database. You choose <b>private endpoints</b> and all VNets are peered to a hub. What is the minimum number of private endpoints for the database?",
      "o": [
        "1",
        "4",
        "8",
        "2"
      ],
      "a": 0,
      "x": "Place one endpoint in the hub so each directly peered spoke can reach its private IP. Configure private DNS resolution for all clients. A private endpoint in an arbitrary spoke would also need routing from the other spokes.",
      "learn": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview"
    },
    {
      "id": "e35",
      "ex": 1,
      "sk": "M7",
      "d": "monitor",
      "t": "backup",
      "type": "s",
      "q": "Recovery Services vault RSV1 is in West Europe in Sub1. You have these VMs in Sub1:<div class=\"exhibit\"><table><thead><tr><th>VM</th><th>Region</th><th>Resource group</th></tr></thead><tbody><tr><td>VM1</td><td>West Europe</td><td>RG1</td></tr><tr><td>VM2</td><td>North Europe</td><td>RG1</td></tr><tr><td>VM3</td><td>West Europe</td><td>RG2</td></tr></tbody></table></div>Which VMs can you back up to RSV1?",
      "o": [
        "VM1 only",
        "VM1 and VM3",
        "VM1 and VM2",
        "VM1, VM2, and VM3"
      ],
      "a": 1,
      "x": "The vault and both eligible VMs are in West Europe and Sub1. Resource group boundaries do not affect this regional backup requirement.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix-iaas"
    },
    {
      "id": "e36",
      "ex": 1,
      "sk": "M2",
      "d": "monitor",
      "t": "monitor",
      "type": "h",
      "q": "You need diagnostic settings for VNet resource NSG1 in <b>West Europe</b>. Available destinations:<div class=\"exhibit\"><table><thead><tr><th>Destination</th><th>Region</th></tr></thead><tbody><tr><td>LAW1 (Log Analytics)</td><td>North Europe</td></tr><tr><td>stlogs1 (storage)</td><td>North Europe</td></tr><tr><td>stlogs2 (storage)</td><td>West Europe</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "You can send NSG1 logs to LAW1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "You can archive NSG1 logs to stlogs1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "You can archive NSG1 logs to stlogs2.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "Log Analytics workspaces can be in any region. Storage (and Event Hubs) destinations must be in the same region as a regional resource.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
    },
    {
      "id": "e37",
      "ex": 1,
      "sk": "M4",
      "d": "monitor",
      "t": "monitor",
      "type": "h",
      "q": "You have these alert components for RG-Prod:<div class=\"exhibit\"><table><thead><tr><th>Item</th><th>Configuration</th></tr></thead><tbody><tr><td>Alert rule AR1</td><td>CPU &gt; 80%, Sev 2, action group AG1</td></tr><tr><td>AG1</td><td>Email ops@contoso.com</td></tr><tr><td>Processing rule APR1</td><td>Scope RG-Prod, RemoveAllActionGroups, Saturdays 00:00–23:59</td></tr></tbody></table></div>On Saturday at 10:00 CPU reaches 95% on a VM in RG-Prod. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "An alert instance is created.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "ops@contoso.com receives an email.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "The alert appears in Azure Monitor Alerts.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "Alert processing rules suppress actions (notifications) but the alert still fires and is visible.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
    },
    {
      "id": "e38",
      "ex": 1,
      "sk": "M11",
      "d": "monitor",
      "t": "backup",
      "type": "s",
      "q": "VMs in West Europe must be replicated to North Europe with Azure Site Recovery. You have:<div class=\"exhibit\"><table><thead><tr><th>Vault</th><th>Region</th></tr></thead><tbody><tr><td>RSV-WE</td><td>West Europe</td></tr><tr><td>RSV-NE</td><td>North Europe</td></tr></tbody></table></div>Which vault should you use, and where is the cache storage account created?",
      "o": [
        "RSV-NE; cache in West Europe",
        "RSV-WE; cache in North Europe",
        "RSV-NE; cache in North Europe",
        "RSV-WE; cache in West Europe"
      ],
      "a": 0,
      "x": "Of the two vaults offered, use RSV-NE so a West Europe outage does not prevent failover. The cache storage account belongs in the source region where changes are staged.",
      "learn": "https://learn.microsoft.com/en-us/azure/reliability/reliability-site-recovery"
    },
    {
      "id": "e39",
      "ex": 1,
      "sk": "M10",
      "d": "monitor",
      "t": "backup",
      "type": "h",
      "q": "VM1 is protected in RSV1 with daily backups. A user deleted a 2 GB folder on VM1 this morning, and the VM must also be checked for misconfiguration later. Select the restore option for each need.",
      "parts": [
        {
          "l": "Recover the deleted folder quickly",
          "o": [
            "File Recovery",
            "Replace existing",
            "Restore disks"
          ],
          "a": 0
        },
        {
          "l": "Restore VM1 in place keeping its NIC and IP",
          "o": [
            "File Recovery",
            "Replace existing",
            "Create new VM"
          ],
          "a": 1
        },
        {
          "l": "Get a copy with a different VM size and VNet",
          "o": [
            "Replace existing",
            "Restore disks",
            "File Recovery"
          ],
          "a": 1
        }
      ],
      "x": "Mount the recovery point with File Recovery to copy the folder. Replace existing restores the VM's disks while preserving its network configuration. Restore disks gives you a separate set of disks for a customized VM.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
    },
    {
      "id": "e40",
      "ex": 1,
      "sk": "M1",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "You chart a VM's <b>Percentage CPU</b> over the last 24 hours with time granularity 1 hour and aggregation <b>Max</b>. One point shows 92%. What does it mean?",
      "o": [
        "The highest 1-minute value within that hour was 92%",
        "The hour's average was 92%",
        "CPU was at 92% for the entire hour",
        "92% of the hour had high CPU"
      ],
      "a": 0,
      "x": "Max returns the highest underlying sample in each time grain. Average would smooth it.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/metrics-aggregation-explained"
    },
    {
      "id": "z01",
      "lim": 1,
      "sk": "S6",
      "d": "storage",
      "t": "stg-accounts",
      "type": "s",
      "q": "A Standard general-purpose v2 storage account must become <b>Premium</b> for lower latency. What should you do?",
      "o": [
        "Change the performance setting on the account",
        "Copy the blobs to a premium block blob account",
        "Upgrade the account kind",
        "Convert the account to StorageV2 and switch individual containers to Premium"
      ],
      "a": 1,
      "x": "You can't change a storage account to a different type after it's created. Standard and premium are different types, so create a new account and copy the data.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview"
    },
    {
      "id": "z02",
      "lim": 1,
      "sk": "S6",
      "d": "storage",
      "t": "stg-accounts",
      "type": "s",
      "q": "A storage account in West Europe must be moved to North Europe. What should you do?",
      "o": [
        "Resource group move to an RG in North Europe",
        "Use Azure Resource Mover on the storage account",
        "Create a target account and migrate the data",
        "Export the ARM template and deploy it with the source account’s blob contents"
      ],
      "a": 2,
      "x": "Storage accounts can't change region. Create a copy in the target region and move the data.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-move"
    },
    {
      "id": "z03",
      "lim": 1,
      "sk": "S6",
      "d": "storage",
      "t": "stg-accounts",
      "type": "s",
      "q": "You upgrade a general-purpose v1 account to general-purpose v2. Later you want to revert. What's true?",
      "o": [
        "You can downgrade any time",
        "The upgrade is irreversible",
        "Downgrade requires Premium",
        "Downgrade after removing the features unique to general-purpose v2"
      ],
      "a": 1,
      "x": "The GPv1 → GPv2 upgrade is in place with no downtime, and it's irreversible.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-upgrade"
    },
    {
      "id": "z04",
      "lim": 1,
      "sk": "S15",
      "d": "storage",
      "t": "stg-data",
      "type": "s",
      "q": "You create a new storage account and change no data protection settings. A file share is deleted 3 days later. What happens?",
      "o": [
        "It's gone",
        "It can be undeleted, because file share soft delete is on by default for new accounts (7 days)",
        "It's in blob soft delete",
        "It's in Azure Backup"
      ],
      "a": 1,
      "x": "New accounts have file share soft delete enabled by default, with 7-day retention (configurable from 1 to 365 days).",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion"
    },
    {
      "id": "z05",
      "lim": 1,
      "sk": "N1",
      "d": "network",
      "t": "vnet",
      "type": "s",
      "q": "A VM subnet uses 10.0.1.0/26. The next /26 is unused, both ranges are within the VNet, and the subnet has no service delegation. How can you expand it to 10.0.1.0/25 while preserving every assigned VM address?",
      "o": [
        "Edit the subnet range in place",
        "Move or delete the resources first, because a subnet's range can only change when it's empty, or create a new larger subnet",
        "Add a second address space to the subnet",
        "Restart the VNet"
      ],
      "a": 0,
      "x": "Update the subnet prefix to /25. It contains every existing IP and does not overlap another subnet. A resize that excludes an assigned IP fails.",
      "learn": "https://learn.microsoft.com/en-us/troubleshoot/azure/virtual-network/virtual-network-troubleshoot-cannot-delete-modify-subnet"
    },
    {
      "id": "z06",
      "lim": 1,
      "sk": "C6",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "You need to add a second NIC to running VM1. The new NIC is in VNet2, and VM1's NIC is in VNet1. What happens?",
      "o": [
        "Deallocate VM1 and attach the NIC after enabling forwarded traffic on both peerings",
        "The NIC must belong to VNet1",
        "It works after peering VNet1 and VNet2",
        "It works with accelerated networking"
      ],
      "a": 1,
      "x": "NICs can be in different subnets of the same VNet only. Attach or detach NICs while the VM is deallocated.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-vm"
    },
    {
      "id": "z07",
      "lim": 1,
      "sk": "C8",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "VM1 must move from VNet1 to VNet2 in the same region. What should you do?",
      "o": [
        "Change the NIC's VNet property",
        "Recreate the VM with retained disks and a VNet2 NIC",
        "Peer the VNets and move the NIC",
        "Deallocate the VM and change its existing NIC’s subnet directly to one in VNet2"
      ],
      "a": 1,
      "x": "A NIC can't change VNet. Recreate the VM from its disks with a NIC in the target VNet.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface-vm"
    },
    {
      "id": "z08",
      "lim": 1,
      "sk": "C10",
      "d": "compute",
      "t": "vm",
      "type": "m",
      "q": "Which are NOT supported for a VM that uses an <b>ephemeral OS disk</b>? <i>Select three.</i>",
      "o": [
        "Stop (deallocate)",
        "Azure Backup",
        "Azure Site Recovery",
        "Live migration",
        "Data disks"
      ],
      "a": [
        0,
        1,
        2
      ],
      "x": "Ephemeral OS disks live on local host storage. No stop-deallocate, backup, ASR, snapshots, image capture, or ADE. Data disks and live migration are fine.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/ephemeral-os-disks"
    },
    {
      "id": "z09",
      "lim": 1,
      "sk": "C6",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "Users can't RDP to VM1. The portal shows it running. You want to move it to a new Azure host while keeping its configuration. What do you use?",
      "o": [
        "Redeploy",
        "Reapply",
        "Reset password",
        "Capture"
      ],
      "a": 0,
      "x": "Redeploy moves the VM to a new node and keeps its configuration (temp disk data is lost). Reapply re-runs the VM state on the same host.",
      "learn": "https://learn.microsoft.com/en-us/troubleshoot/azure/virtual-machines/windows/redeploy-to-new-node-windows"
    },
    {
      "id": "z10",
      "lim": 1,
      "sk": "C6",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "You want to use Serial Console to fix a VM that won't boot properly. Which prerequisite is required?",
      "o": [
        "Boot diagnostics enabled on the VM",
        "A public IP",
        "Azure Bastion Standard",
        "Encryption at host"
      ],
      "a": 0,
      "x": "Serial Console requires boot diagnostics (a managed storage account is fine), an account with a password in the guest, and VM Contributor (or higher).",
      "learn": "https://learn.microsoft.com/en-us/troubleshoot/azure/virtual-machines/windows/serial-console-overview"
    },
    {
      "id": "z11",
      "lim": 1,
      "sk": "C15",
      "d": "compute",
      "t": "containers",
      "type": "s",
      "q": "You deploy a Container Apps environment (workload profiles) into your own VNet. What is the minimum subnet size?",
      "o": [
        "/29",
        "/27",
        "/23",
        "/16"
      ],
      "a": 1,
      "x": "Workload profiles: /27 minimum, dedicated to the environment. The legacy consumption-only environment needs /23.",
      "learn": "https://learn.microsoft.com/en-us/azure/container-apps/custom-virtual-networks"
    },
    {
      "id": "z12",
      "lim": 1,
      "sk": "I7",
      "d": "identity",
      "t": "rbac",
      "type": "s",
      "q": "User1 can read RG1. Two minutes ago an admin granted Contributor directly on RG1. Check access lists the new role. Creating a VNet still returns AuthorizationFailed. Which action should User1 try first?",
      "o": [
        "Request Network Contributor on the virtual network.",
        "Refresh the sign-in and retry after propagation.",
        "Ask the admin to register Microsoft.Network again.",
        "Request Contributor on the parent subscription."
      ],
      "a": 1,
      "x": "Propagation takes up to 10 minutes (longer for managed identity group changes). Sign out and in to refresh the token.",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshooting"
    },
    {
      "id": "z13",
      "lim": 1,
      "sk": "I9",
      "d": "identity",
      "t": "governance",
      "type": "s",
      "q": "You need a policy that prevents <b>deleting</b> production databases, while still allowing updates. Which effect?",
      "o": [
        "Deny targeting write operations on the database resource type",
        "DenyAction targeting delete",
        "Audit",
        "Modify"
      ],
      "a": 1,
      "x": "DenyAction supports only the delete action. Deny evaluates create/update requests.",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny-action"
    },
    {
      "id": "z14",
      "lim": 1,
      "sk": "I9",
      "d": "identity",
      "t": "governance",
      "type": "s",
      "q": "Where can you save a custom policy definition so it can be assigned to several subscriptions?",
      "o": [
        "A common parent management group",
        "In a resource group",
        "In each storage account",
        "The subscription that hosts the team’s central policy assignments"
      ],
      "a": 0,
      "x": "Definitions are saved at a management group or a subscription. Assignments can only be at that location or below it.",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/definition-structure-basics"
    },
    {
      "id": "z15",
      "lim": 1,
      "sk": "M2",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "An Analytics-plan Log Analytics table must support interactive queries for 540 days and retain all data for seven years from ingestion. What should you configure?",
      "o": [
        "540 days interactive and seven additional years of table-level retention",
        "540 days interactive and seven years total",
        "Export to storage only",
        "Nothing; data is kept 7 years by default"
      ],
      "a": 1,
      "x": "Set interactive retention to 540 days and total retention to seven years. The total includes both the interactive and long-term periods.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-retention-configure"
    },
    {
      "id": "z16",
      "lim": 1,
      "sk": "M4",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "How many action groups can you attach to one alert rule?",
      "o": [
        "1",
        "5",
        "10",
        "Unlimited"
      ],
      "a": 1,
      "x": "Up to five action groups per alert rule. SMS, voice, push, and email notifications are also rate-limited per recipient.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
    },
    {
      "id": "z17",
      "lim": 1,
      "sk": "M10",
      "d": "monitor",
      "t": "backup",
      "type": "s",
      "q": "You choose <b>Restore disks</b> for VM1. What must you provide?",
      "o": [
        "A staging storage account (in the same region as the vault/VM) and a target resource group",
        "A new VNet",
        "A Backup vault",
        "A Key Vault"
      ],
      "a": 0,
      "x": "Restore disks writes the disks (and a template) using a staging location, then you build the VM.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
    },
    {
      "id": "z18",
      "lim": 1,
      "sk": "N2",
      "d": "network",
      "t": "vnet",
      "type": "s",
      "q": "VNet1 is in Tenant A and VNet2 is in Tenant B. Can they be peered?",
      "o": [
        "No, peering is same-tenant only",
        "Yes, with permissions on both VNets",
        "Yes, provided both subscriptions use the same billing account and region",
        "Only if both are in the same region"
      ],
      "a": 1,
      "x": "Peering works across subscriptions, tenants, and regions (global) when you have permissions on both sides.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
    },
    {
      "id": "z19",
      "lim": 1,
      "sk": "C17",
      "d": "compute",
      "t": "appservice",
      "type": "s",
      "q": "An App Service plan was created in West Europe. You want it in North Europe. What can you do?",
      "o": [
        "Change the plan's region",
        "Redeploy the apps to a new plan in North Europe",
        "Scale up to Premium",
        "Move the plan to a North Europe resource group and restart its workers"
      ],
      "a": 1,
      "x": "A plan's region (and OS) is fixed. Create a new plan and move the apps by redeploying them.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/app-service-plan-manage"
    },
    {
      "id": "z20",
      "lim": 1,
      "sk": "N3",
      "d": "network",
      "t": "vnet",
      "type": "s",
      "q": "An external partner allowlists a public IPv4 address used by a VM. You will replace the VM and its NIC in the same region. Which sequence preserves the allowlisted address?",
      "o": [
        "Delete the NIC and its public IP, then request the same address.",
        "Keep the static Standard public IP and associate it to the replacement NIC.",
        "Export the public IP template and redeploy it under a different name.",
        "Assign the new NIC a public IP from the same availability zone."
      ],
      "a": 1,
      "x": "The allocated address belongs to the public IP resource. Keep that resource, disassociate it from the old IP configuration, and associate it with a compatible replacement. Deleting it releases the address.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/virtual-network-public-ip-address"
    },
    {
      "id": "z21",
      "lim": 1,
      "sk": "C11",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "A supported regional VM must move into availability zone 2 within the same region. Which generally available portal workflow can you use?",
      "o": [
        "Edit the zone property",
        "Use the regional-to-zonal move workflow",
        "Deallocate the VM and edit the zone on its existing network interface",
        "Add it to an availability set"
      ],
      "a": 1,
      "x": "The regional-to-zonal move workflow resolves dependencies and provisions a target VM in the chosen zone. Validate the target before cleaning up source resources.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/move-virtual-machines-regional-zonal-portal"
    },
    {
      "id": "z22",
      "lim": 1,
      "sk": "I15",
      "d": "identity",
      "t": "governance",
      "type": "s",
      "q": "What is the ID of the tenant root management group?",
      "o": [
        "The tenant (directory) ID",
        "'root'",
        "The first subscription's ID",
        "A random GUID"
      ],
      "a": 0,
      "x": "The root management group uses the tenant ID. All MGs and subscriptions fold up to it.",
      "learn": "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview"
    },
    {
      "id": "g01",
      "sk": "I1",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "You need a group that contains Windows devices so you can target them with a policy. Device membership should update automatically. Which group should you create?",
      "o": [
        "Microsoft 365 group with dynamic device membership",
        "Security group with dynamic device membership",
        "Microsoft 365 group with assigned membership",
        "Distribution list"
      ],
      "a": 1,
      "x": "Device members (and dynamic device rules) are only supported in security groups.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "g02",
      "sk": "I1",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "A project needs a shared mailbox, calendar, SharePoint site, and Teams workspace for 15 users, including 3 guests. Which group type?",
      "o": [
        "Security group",
        "Microsoft 365 group",
        "Mail-enabled security group",
        "Role-assignable security group"
      ],
      "a": 1,
      "x": "Microsoft 365 groups provision collaboration resources, and guests can be members.",
      "learn": "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups"
    },
    {
      "id": "g03",
      "sk": "I2",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "You need to add the security group 'Contractors' as a member of Microsoft 365 group 'ProjectX'. What happens?",
      "o": [
        "It works; members inherit",
        "It isn't supported; Microsoft 365 groups can only contain users",
        "It works only for dynamic groups",
        "It works if Contractors is mail-enabled"
      ],
      "a": 1,
      "x": "Microsoft 365 groups don't support nested groups. Add the users directly, or use a security group.",
      "learn": "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups"
    },
    {
      "id": "g04",
      "sk": "I3",
      "d": "identity",
      "t": "groups",
      "type": "h",
      "q": "Group-based licensing assigns Microsoft 365 E3 to <b>GroupA</b>. GroupA's members:<div class=\"exhibit\"><table><thead><tr><th>Member</th><th>Type</th><th>Usage location</th></tr></thead><tbody><tr><td>User1</td><td>User</td><td>BE</td></tr><tr><td>User2</td><td>User</td><td>(empty) (tenant location: BE)</td></tr><tr><td>GroupB</td><td>Security group containing User3</td><td>—</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "User1 receives an E3 license.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "User2 receives an E3 license.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "User3 receives an E3 license.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Group licensing applies to direct members only (no nesting). A user without a usage location inherits the tenant's location through group-based licensing.",
      "learn": "https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing"
    },
    {
      "id": "g05",
      "sk": "I2",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "Group 'Sales' has 40 manually added members. You change its membership type to <b>Dynamic User</b> with rule <code>user.department -eq \"Sales\"</code>. What happens to the 40 members?",
      "o": [
        "All 40 stay, and matching users are added",
        "Members who don't match the rule are removed; matching users are added",
        "All 40 are removed, then the rule runs",
        "The change is blocked while members exist"
      ],
      "a": 1,
      "x": "On conversion, only members that satisfy the rule remain. The group may briefly lose access during processing.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "g06",
      "sk": "I1",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "You need to assign the <b>Helpdesk Administrator</b> Entra role to a group, and membership should be managed by HR attributes. What should you do?",
      "o": [
        "Create a dynamic security group and assign the role",
        "Create a new group with 'Microsoft Entra roles can be assigned' = Yes, with Assigned membership, and maintain members manually (or via a process)",
        "Convert the existing HR dynamic group to role-assignable",
        "Assign the role to a Microsoft 365 dynamic group"
      ],
      "a": 1,
      "x": "Role-assignable groups must be created as such, can't be dynamic, and can't contain nested groups.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/groups-concept"
    },
    {
      "id": "g07",
      "sk": "I3",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "Your tenant has 1,000 users and Entra ID Free. You plan dynamic user groups whose rules match 300 unique users, and dynamic device groups for 500 devices. How many Entra ID P1 licenses do you need at minimum?",
      "o": [
        "0",
        "300",
        "800",
        "1,000"
      ],
      "a": 1,
      "x": "P1 is needed for each unique user member of dynamic groups. Dynamic device groups need no license.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "g08",
      "sk": "I2",
      "d": "identity",
      "t": "groups",
      "type": "h",
      "q": "A dynamic group uses the rule <code>user.objectId -ne null</code>. Your directory contains:<div class=\"exhibit\"><table><thead><tr><th>Object</th><th>Type</th></tr></thead><tbody><tr><td>User1</td><td>Member user</td></tr><tr><td>Guest1</td><td>Guest user (B2B)</td></tr><tr><td>Device1</td><td>Entra-joined device</td></tr></tbody></table></div>For each statement, select Yes or No.",
      "parts": [
        {
          "l": "User1 is a member.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "Guest1 is a member.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "Device1 is a member.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "An 'all users' rule includes guests. Add userType -eq \"Member\" to exclude them. User rules never include devices.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "g09",
      "sk": "I2",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "A Microsoft 365 group and a cloud security group were deleted two days ago. Both appear in Deleted groups in your public-cloud tenant. Which can you restore?",
      "o": [
        "Both",
        "Only the Microsoft 365 group",
        "Only the security group",
        "Neither"
      ],
      "a": 0,
      "x": "Both objects are in their 30-day recovery window and can be restored from Deleted groups.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-restore-deleted"
    },
    {
      "id": "g10",
      "sk": "I2",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "Inactive Microsoft 365 groups should be deleted automatically after 180 days unless renewed. Which feature and license?",
      "o": [
        "Expiration policy for Microsoft 365 groups; Entra ID P1",
        "Access reviews; P2",
        "Lifecycle management policy; Free",
        "Azure Policy; none"
      ],
      "a": 0,
      "x": "The groups expiration policy covers Microsoft 365 groups only (P1). Active groups auto-renew.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-lifecycle"
    },
    {
      "id": "g11",
      "sk": "I2",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "You try to change members of the mail-enabled security group 'All-Finance' in the Entra admin center but the option is read-only. Why?",
      "o": [
        "You need P2",
        "Mail-enabled security groups and distribution lists are managed in Exchange / the Microsoft 365 admin center",
        "The group is dynamic",
        "Groups with mail can't have members"
      ],
      "a": 1,
      "x": "The Entra admin center manages security and Microsoft 365 groups. Mail-enabled security groups are Exchange-managed (and synced groups are managed on-prem).",
      "learn": "https://learn.microsoft.com/en-us/entra/fundamentals/concept-learn-about-groups"
    },
    {
      "id": "g12",
      "sk": "I1",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "Only designated IT users should be able to create Microsoft 365 groups. How should you configure this for ordinary users while minimizing directory privileges?",
      "o": [
        "Restrict group creation and set the IT security group as GroupCreationAllowedGroupId",
        "Apply a subscription policy",
        "Assign Groups Administrator to the entire IT team",
        "Make IT users owners of an existing Microsoft 365 group"
      ],
      "a": 0,
      "x": "Configure EnableGroupCreation and the ID of the allowed group in the directory's Group.Unified settings. Certain administrative roles retain creation privileges.",
      "learn": "https://learn.microsoft.com/en-us/microsoft-365/solutions/manage-creation-of-groups"
    },
    {
      "id": "g13",
      "sk": "I8",
      "d": "identity",
      "t": "groups",
      "type": "h",
      "q": "Security group GroupA has the <b>Reader</b> Azure role on Sub1, and group-based licensing for Microsoft 365 E3. GroupB (with User5) is a member of GroupA. For each statement, select Yes or No.",
      "parts": [
        {
          "l": "User5 can read resources in Sub1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "User5 gets an E3 license from GroupA.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        }
      ],
      "x": "Azure RBAC honors transitive (nested) membership. Group-based licensing doesn't.",
      "learn": "https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing"
    },
    {
      "id": "g14",
      "sk": "I2",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "Which dynamic rule adds all <b>member</b> users but excludes guests?",
      "o": [
        "user.objectId -ne null",
        "(user.objectId -ne null) -and (user.userType -eq \"Member\")",
        "user.userType -eq \"Guest\"",
        "device.objectId -ne null"
      ],
      "a": 1,
      "x": "The 'all users' rule includes guests unless you filter on userType.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "g15",
      "sk": "I1",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "You need a group that automatically contains everyone who reports directly to manager Ann. What do you use?",
      "o": [
        "Direct Reports for \"&lt;Ann's object ID&gt;\" as the dynamic rule (on its own)",
        "user.manager -eq \"Ann\" -and user.department -eq \"Sales\"",
        "An administrative unit",
        "A nested group of Ann's teams"
      ],
      "a": 0,
      "x": "The Direct Reports rule uses the manager's object ID and covers direct reports only. It can't be combined with other expressions.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "g16",
      "sk": "I3",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "Users must be able to request to join a security group from My Groups, and owners must approve. What do you need?",
      "o": [
        "Nothing extra",
        "Entra ID P1 (or P2) and 'Owners can manage group membership requests' enabled",
        "P2 only",
        "Microsoft 365 Business Basic"
      ],
      "a": 1,
      "x": "Self-service group join with owner approval requires P1/P2.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-self-service-management"
    },
    {
      "id": "g17",
      "code": 1,
      "sk": "I1",
      "d": "identity",
      "t": "groups",
      "type": "s",
      "q": "Which command creates a <b>dynamic security group</b> for the Sales department?",
      "o": [
        "New-MgGroup -DisplayName Sales -SecurityEnabled -MailEnabled:$false -MailNickname sales -GroupTypes \"DynamicMembership\" -MembershipRule 'user.department -eq \"Sales\"' -MembershipRuleProcessingState On",
        "az ad group create --display-name Sales --mail-nickname sales --membership-rule 'user.department -eq \"Sales\"'",
        "New-AzADGroup -DisplayName Sales -Dynamic",
        "Set-MgGroup -Dynamic $true"
      ],
      "a": 0,
      "x": "Dynamic groups need GroupTypes DynamicMembership, a MembershipRule, and processing state On (Graph PowerShell). A Microsoft 365 dynamic group adds 'Unified' and MailEnabled.",
      "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
    },
    {
      "id": "r01",
      "lim": 1,
      "sk": "C6",
      "d": "compute",
      "t": "vm",
      "type": "m",
      "q": "VM1 runs in West Europe. Which resources <b>must</b> be in West Europe? <i>Select four.</i>",
      "o": [
        "VM1's network interface",
        "The NSG associated with VM1's NIC",
        "The Recovery Services vault used to back up VM1",
        "VM1's public IP address",
        "The Log Analytics workspace that collects VM1's logs"
      ],
      "a": [
        0,
        1,
        2,
        3
      ],
      "x": "Pipes (NIC, NSG, public IP) and the backup vault stay in the VM's region. Log Analytics can be in any region.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-vm-backup-faq"
    },
    {
      "id": "r02",
      "lim": 1,
      "sk": "M2",
      "d": "monitor",
      "t": "monitor",
      "type": "h",
      "q": "VM1 and its NSG are in <b>West Europe</b>. For each component, select where it can or must be.",
      "parts": [
        {
          "l": "Log Analytics workspace receiving VM1's performance data",
          "o": [
            "Same region as VM1",
            "Any region",
            "Target/DR region"
          ],
          "a": 1
        },
        {
          "l": "Storage account that archives the NSG's diagnostic logs",
          "o": [
            "Same region as VM1",
            "Any region",
            "Target/DR region"
          ],
          "a": 0
        },
        {
          "l": "Recovery Services vault for VM1's daily backup",
          "o": [
            "Same region as VM1",
            "Any region",
            "Target/DR region"
          ],
          "a": 0
        },
        {
          "l": "Preferred location for the Site Recovery vault to avoid a third-region dependency",
          "o": [
            "Same region as VM1",
            "Any region",
            "Target/DR region"
          ],
          "a": 2
        },
        {
          "l": "Action group that emails the on-call team",
          "o": [
            "Same region as VM1",
            "Global or a supported action-group region",
            "Target/DR region"
          ],
          "a": 1
        }
      ],
      "x": "A workspace can receive data across regions. Regional diagnostic log archives and VM backups use the resource region. Place the ASR vault in the target region for this design. Action groups can be global or regional.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
    },
    {
      "id": "r03",
      "lim": 1,
      "sk": "N10",
      "d": "network",
      "t": "nsg",
      "type": "h",
      "q": "VNet1 is in <b>West Europe</b>. Storage account st1 is in <b>North Europe</b>. Web app App1 (plan in West Europe). For each statement, select Yes or No.",
      "parts": [
        {
          "l": "You can create a private endpoint for st1 in a subnet of VNet1.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        },
        {
          "l": "App1 can use regional VNet integration with a VNet in North Europe.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "A private DNS zone can be linked to VNet1 and to a VNet in North Europe.",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "The private endpoint lives in the VNet's region and its target can be anywhere. Regional VNet integration needs the same region. DNS zones are global.",
      "learn": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview"
    },
    {
      "id": "r04",
      "lim": 1,
      "sk": "I12",
      "d": "identity",
      "t": "governance",
      "type": "s",
      "q": "Resource group RG1 was created in <b>West Europe</b>. Can you deploy a VM in <b>East US</b> into RG1?",
      "o": [
        "Yes; the RG location only stores metadata",
        "No; resources must match the RG region",
        "Only with a policy exemption",
        "Only if the VNet is in West Europe"
      ],
      "a": 0,
      "x": "An RG's location is where its metadata lives. Resources inside can be in any region (unless a policy restricts it).",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview"
    },
    {
      "id": "r05",
      "lim": 1,
      "sk": "C7",
      "d": "compute",
      "t": "vm",
      "type": "s",
      "q": "You maintain a legacy Azure Disk Encryption deployment for VM1 (West Europe). Your Key Vault KV1 is in North Europe. What happens?",
      "o": [
        "It works",
        "It fails; the Key Vault must be in the same region and subscription as the VM",
        "It works if KV1 is Premium",
        "It works with purge protection"
      ],
      "a": 1,
      "x": "Azure Disk Encryption requires the key vault and VM in the same subscription and region. Microsoft schedules ADE retirement for September 15, 2028 and recommends encryption at host for new deployments.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/disk-encryption-key-vault"
    },
    {
      "id": "r06",
      "lim": 1,
      "sk": "N9",
      "d": "network",
      "t": "nsg",
      "type": "h",
      "q": "Subnet1 in North Europe has Microsoft.Sql and Microsoft.Storage.Global service endpoints enabled. For each target in West Europe, can you add a VNet rule for Subnet1?",
      "parts": [
        {
          "l": "Azure SQL Database server in West Europe",
          "o": [
            "Yes",
            "No"
          ],
          "a": 1
        },
        {
          "l": "Storage account in West Europe",
          "o": [
            "Yes",
            "No"
          ],
          "a": 0
        }
      ],
      "x": "Azure SQL requires the subnet and logical server to be in the same region. Microsoft.Storage.Global supports storage accounts in other regions.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
    },
    {
      "id": "companion1",
      "course": 1,
      "sk": "I8",
      "d": "identity",
      "t": "rbac",
      "type": "s",
      "q": "Rae has a conditional Blob Data Reader assignment for container red. A separate unconditional Blob Data Reader assignment is inherited from the resource group. Rae reads blue using Entra authentication. What happens?",
      "o": [
        "The container condition denies the read.",
        "The narrower assignment overrides its parent.",
        "The inherited data role permits the read.",
        "The request needs a management-plane Reader role."
      ],
      "a": 2,
      "x": "A condition limits the assignment that carries it. The independent inherited assignment still authorizes the matching data action.",
      "learn": "https://learn.microsoft.com/en-us/role-based-access-control/conditions-overview"
    },
    {
      "id": "companion2",
      "course": 1,
      "sk": "C13",
      "d": "compute",
      "t": "containers",
      "type": "s",
      "q": "A registry uses RBAC Registry + ABAC Repository Permissions. A build agent knows the image path and needs pull access to the receipts repository only. Which assignment meets that requirement?",
      "o": [
        "Repository Reader with a receipts condition",
        "AcrPull scoped to the entire registry",
        "Repository Catalog Lister with a receipts condition",
        "Repository Writer on the registry without a condition"
      ],
      "a": 0,
      "x": "Use Container Registry Repository Reader with a repository condition. Catalog listing is separate from pulling a known image, and classic AcrPull is not honored in this permission mode.",
      "learn": "https://learn.microsoft.com/en-us/container-registry/container-registry-rbac-built-in-roles-overview"
    },
    {
      "id": "companion3",
      "course": 1,
      "sk": "S3",
      "d": "storage",
      "t": "stg-access",
      "type": "s",
      "q": "One container holds four stored access policies. Seven vendors use service SAS tokens tied to one of them. How many additional independent stored policies can you add to that container?",
      "o": [
        "None until an existing SAS expires",
        "One more policy",
        "Three more policies",
        "Five more policies for each vendor"
      ],
      "a": 1,
      "x": "The limit is five stored policies per container. Issuing several SAS tokens against one policy does not consume more policy slots.",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/define-stored-access-policy"
    },
    {
      "id": "companion4",
      "course": 2,
      "sk": "S15",
      "d": "storage",
      "t": "stg-data",
      "type": "s",
      "q": "A shared spreadsheet was overwritten at noon. An Azure Files share snapshot was taken at 09:00. Other users have made valid changes to different files. What recovers the spreadsheet with the smallest impact?",
      "o": [
        "Undelete the share into its original path.",
        "Roll the whole share back to the morning snapshot.",
        "Restore the snapshot as a new storage account.",
        "Copy the morning version of that file from the snapshot."
      ],
      "a": 3,
      "x": "The snapshot supplies a read-only point-in-time version. Recover the individual file while preserving later changes elsewhere in the share.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-snapshots-files"
    },
    {
      "id": "companion5",
      "course": 2,
      "sk": "I10",
      "d": "identity",
      "t": "governance",
      "type": "s",
      "q": "A resource group has a CanNotDelete lock. An operator with permission to delete blobs uses an authorized data-plane request against a blob in that group. Which outcome follows from the lock alone?",
      "o": [
        "Deletion requires removing the resource-group lock.",
        "The blob delete can proceed.",
        "Deletion is allowed only for previous versions.",
        "The lock blocks the request after RBAC succeeds."
      ],
      "a": 1,
      "x": "Resource locks govern management operations. Blob deletion through the data endpoint requires a separate data protection control.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
    },
    {
      "id": "companion6",
      "course": 2,
      "sk": "M4",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "At 02:15 a metric rule matches. A scheduled processing rule suppresses its action groups from 02:00 to 04:00. What evidence should the on-call engineer expect?",
      "o": [
        "A pending alert and a delayed page at 04:00",
        "A fired alert with an email sent to the rule owner",
        "A fired alert with its action-group notifications suppressed",
        "No alert instance until the schedule ends"
      ],
      "a": 2,
      "x": "An alert processing rule can suppress action groups for a scope and schedule. The underlying rules still evaluate and fired alerts remain available.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
    },
    {
      "id": "companion7",
      "course": 3,
      "sk": "N2",
      "d": "network",
      "t": "vnet",
      "type": "s",
      "q": "Hub is peered with East and West. Both peerings are Connected. East can reach Hub, and Hub can reach West. No gateway or routing appliance exists. Which change provides a direct private path between the spokes?",
      "o": [
        "Enable gateway transit on both Hub peerings.",
        "Enable forwarded traffic on the East-to-Hub link.",
        "Add a route in East with Hub as a VNet gateway.",
        "Configure peering in both directions between East and West."
      ],
      "a": 3,
      "x": "Connected peerings are not transitive. Direct spoke peering creates the missing relationship without introducing a routing appliance.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
    },
    {
      "id": "companion8",
      "course": 3,
      "sk": "C24",
      "d": "compute",
      "t": "appservice",
      "type": "s",
      "q": "Production serves release A and staging serves B. Each slot has a different, slot-specific DB connection string. After a successful swap, which pair serves production requests?",
      "o": [
        "Release B and the production database",
        "Release B and the staging database",
        "Release A and the staging database",
        "Release A and the production database"
      ],
      "a": 0,
      "x": "Code moves with the swap. A connection string designated as a deployment slot setting stays with its named slot.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "companion9",
      "course": 3,
      "sk": "N7",
      "d": "network",
      "t": "nsg",
      "type": "s",
      "q": "A new inbound HTTPS connection matches Allow at priority 200 on the subnet NSG and Deny at priority 300 on the NIC NSG. Which change permits it while keeping both NSGs?",
      "o": [
        "Move the subnet Allow to priority 100.",
        "Change the subnet rule to target the NIC IP.",
        "Add a matching NIC Allow at priority 250.",
        "Add a matching subnet Allow at priority 250."
      ],
      "a": 2,
      "x": "Priorities are compared within one NSG. The NIC also needs an applicable allow that wins against its deny.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works"
    },
    {
      "id": "companion10",
      "course": 4,
      "sk": "C3",
      "d": "compute",
      "t": "arm",
      "type": "s",
      "q": "A Bicep file declares an integer parameter with a default of 4. The existing deployment command explicitly passes 8. You change only the default to 16 and preview the same command. Which parameter value reaches the resource?",
      "o": [
        "4 from deployment history",
        "8 from the explicit argument",
        "16 from the current template",
        "The value persisted on the resource"
      ],
      "a": 1,
      "x": "The default supplies a value only when the caller omits the parameter. A template edit alone does not override an explicit deployment argument.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/parameters"
    },
    {
      "id": "companion11",
      "course": 4,
      "sk": "N13",
      "d": "network",
      "t": "dnslb",
      "type": "s",
      "q": "Two backends share an HTTP health probe for /ready. VM-A returns 503 long enough to cross the failure threshold. VM-B returns 200. Where does the load balancer send new TCP connections after the probe update?",
      "o": [
        "Only to VM-B",
        "To both VMs until VM-A restarts",
        "Only to previously idle instances",
        "To VM-A if its guest agent is healthy"
      ],
      "a": 0,
      "x": "Backend eligibility depends on the configured probe. A running guest alone does not make a failing application endpoint healthy.",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview"
    },
    {
      "id": "companion12",
      "course": 4,
      "sk": "M3",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "A DCR ingestion transformation should retain only error records from a stream with a string Severity column. Which fragment is appropriate for a per-record transformation?",
      "o": [
        "source | summarize count() by Severity",
        "source | join kind=inner (Heartbeat) on Computer",
        "source | summarize arg_max(TimeGenerated, *) by Host",
        "source | where Severity == \"Error\""
      ],
      "a": 3,
      "x": "A DCR ingestion transformation processes an input record individually. The filter evaluates a field on that record. Aggregating multiple records or joining another table belongs in a workspace query.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-transformations-kql"
    },
    {
      "id": "companion13",
      "course": 5,
      "sk": "M6",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "A VNet already has virtual network flow logging to a storage account. Analysts need Traffic Analytics to aggregate the flows and query its processed records. What destination must be configured for the analytics data?",
      "o": [
        "A second storage account in the paired region",
        "A supported Log Analytics workspace",
        "An Application Insights availability test",
        "An Event Grid system topic for the VNet"
      ],
      "a": 1,
      "x": "The flow logs go to storage. Traffic Analytics processes the flows into its selected Log Analytics workspace. NSG flow logs are a legacy source for existing deployments.",
      "learn": "https://learn.microsoft.com/en-us/azure/network-watcher/traffic-analytics-overview"
    },
    {
      "id": "companion14",
      "course": 5,
      "sk": "S9",
      "d": "storage",
      "t": "stg-accounts",
      "type": "s",
      "q": "The invoices container has a default encryption scope. An uploader successfully selects another scope on a new blob. What container setting would have prevented this override?",
      "o": [
        "Require infrastructure encryption for both regions.",
        "Disable account-key authorization for blob uploads.",
        "Enforce the container’s default encryption scope.",
        "Move both scopes to the same customer-managed key."
      ],
      "a": 2,
      "x": "A default can be overridden unless the container disallows overrides. Changing the authentication mechanism does not enforce an encryption scope.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/encryption-scope-overview"
    },
    {
      "id": "companion15",
      "course": 5,
      "sk": "M5",
      "d": "monitor",
      "t": "monitor",
      "type": "s",
      "q": "An operations team is retiring an existing VM Insights Map deployment but wants to retain Log Analytics-based guest performance collection. Which component should it keep configured?",
      "o": [
        "Azure Monitor Agent and its performance DCR",
        "Dependency Agent and the connection tables",
        "Network Watcher extension and a flow log",
        "The legacy Log Analytics agent with its workspace key"
      ],
      "a": 0,
      "x": "Dependency Agent supplied dependency mapping. The retirement of Map does not remove guest performance collection through Azure Monitor Agent and its data collection rule.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/vm/vminsights-maps-retirement"
    },
    {
      "id": "companion16",
      "course": 6,
      "sk": "S16",
      "d": "storage",
      "t": "stg-data",
      "type": "s",
      "q": "A lifecycle rule targets reports/monthly/ and moves Hot blobs to Cool after more than 30 days since modification. Which blob qualifies at the next evaluation?",
      "o": [
        "reports/monthly/a.csv edited 12 days ago",
        "reports/daily/b.csv edited 45 days ago",
        "reports/monthly/c.csv edited 31 days ago",
        "reports/monthly/d.csv created 60 days ago and edited yesterday"
      ],
      "a": 2,
      "x": "The prefix and age conditions must both match. Creation time cannot substitute for last-modified time in this rule.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-policy-structure"
    },
    {
      "id": "companion17",
      "course": 6,
      "sk": "S8",
      "d": "storage",
      "t": "stg-accounts",
      "type": "s",
      "q": "The source and destination of a block blob replication policy both have versioning enabled. The destination already has change feed enabled. Which remaining source setting is required?",
      "o": [
        "Enable hierarchical namespace.",
        "Enable container soft delete.",
        "Set the source default tier to Hot.",
        "Enable change feed on the source."
      ],
      "a": 3,
      "x": "Object replication consumes changes at the source. Destination change feed does not replace the source feed, and versioning is required on both sides.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/object-replication-overview"
    },
    {
      "id": "companion18",
      "course": 6,
      "sk": "C23",
      "d": "compute",
      "t": "appservice",
      "type": "s",
      "q": "A web app resolves its database to a private IP. Clients must still access the app over the internet. Which App Service feature sends the application’s outbound database connections into the VNet?",
      "o": [
        "Regional VNet integration",
        "A private endpoint on the web app",
        "A private endpoint on the staging slot",
        "An inbound access restriction for the database subnet"
      ],
      "a": 0,
      "x": "VNet integration provides an outbound path from the app. A private endpoint on the app supplies an inbound path for callers.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/overview-vnet-integration"
    }
  ],
  "codeRules": [
    {
      "h": "Azure CLI grammar",
      "items": [
        "<code>az &lt;group&gt; [&lt;subgroup&gt;] &lt;verb&gt; --kebab-case-params</code>, for example <code>az network vnet subnet update</code>. Verbs: <code>create, show, list, update, delete, set, add</code>.",
        "Short flags: <code>-g</code> resource group, <code>-n</code> name, <code>-l</code> location. <code>--ids</code> replaces name+group with full resource IDs.",
        "Booleans are written as <code>--https-only true</code> or as a bare switch, depending on the command. Read the option: a distractor often uses a PowerShell-style <code>-HttpsOnly</code>.",
        "<code>--query</code> uses JMESPath, for example <code>--query \"[].{name:name, size:hardwareProfile.vmSize}\" -o table</code>. <code>-o tsv</code> for scripting.",
        "Scopes are full IDs: <code>/subscriptions/&lt;id&gt;/resourceGroups/&lt;rg&gt;/providers/Microsoft.Storage/storageAccounts/&lt;name&gt;</code>.",
        "Entra objects live under <code>az ad</code> (<code>az ad user / group / sp</code>). Azure RBAC is <code>az role assignment / definition</code>."
      ]
    },
    {
      "h": "Az PowerShell grammar",
      "items": [
        "<code>Verb-AzNoun -PascalCaseParam</code>. Verbs: <code>Get, New, Set, Update, Remove, Add, Start, Stop, Restart, Move, Test, Enable</code>.",
        "Configuration objects are built in memory first, then pushed: <code>$vm = Get-AzVM …; $vm.HardwareProfile.VmSize = 'Standard_D4s_v5'; Update-AzVM -VM $vm -ResourceGroupName rg</code>. Nothing changes until the Update/Set call.",
        "<code>New-Az…Config</code> cmdlets (for example <code>New-AzNetworkSecurityRuleConfig</code>, <code>New-AzVirtualNetworkSubnetConfig</code>) only create local objects. You still need <code>New-AzNetworkSecurityGroup</code> / <code>Set-AzVirtualNetwork</code>.",
        "Contexts: <code>Connect-AzAccount</code>, then <code>Set-AzContext -Subscription &lt;id&gt;</code> (CLI: <code>az account set --subscription</code>).",
        "Entra users/groups/licenses: <b>Microsoft Graph PowerShell</b> (<code>New-MgUser</code>, <code>Update-MgUser</code>, <code>Set-MgUserLicense</code>). The AzureAD and MSOnline modules are retired, so answers using <code>New-AzureADUser</code> / <code>Set-MsolUser</code> are outdated.",
        "Storage data-plane cmdlets need a context: <code>$ctx = (Get-AzStorageAccount -ResourceGroupName rg -Name sa).Context</code> or <code>New-AzStorageContext -UseConnectedAccount</code>."
      ]
    },
    {
      "h": "Bicep grammar",
      "items": [
        "<code>resource &lt;symbol&gt; '&lt;Type&gt;@&lt;apiVersion&gt;' = { name: … location: … properties: { … } }</code>. The symbolic name is for references inside the file only.",
        "Child resources: <code>parent: vnet</code> with a short name (<code>name: 'snet-app'</code>), or nest them inside the parent. Without <code>parent</code>, the name must be <code>'vnet1/snet-app'</code>.",
        "Extension resources (role assignments, locks, diagnostic settings, policy assignments on a resource) use <code>scope: &lt;symbol&gt;</code>. Role assignment names must be GUIDs, so use <code>guid(sa.id, principalId, roleId)</code>.",
        "<code>targetScope = 'subscription'</code> to create resource groups or subscription-level policy. Default is <code>resourceGroup</code>.",
        "Decorators: <code>@secure()</code>, <code>@allowed([…])</code>, <code>@minLength()</code>, <code>@maxLength()</code>, <code>@minValue()</code>, <code>@description()</code>. Interpolation: <code>'st${uniqueString(resourceGroup().id)}'</code>.",
        "Loops <code>[for x in list: {…}]</code>, conditions <code>= if (deploy) {…}</code>, existing resources <code>existing = { name: … }</code>, modules <code>module m './x.bicep' = { name: … params: {…} }</code>. Parameter files: <code>.bicepparam</code> starting with <code>using './main.bicep'</code>."
      ]
    }
  ],
  "code": [
    {
      "d": "identity",
      "t": "entra",
      "task": "Create a user and a group, add the user",
      "cli": "az ad user create --display-name \"Ann Lee\" \\\n  --user-principal-name ann@contoso.com --password \"<pwd>\"\naz ad group create --display-name Sales --mail-nickname sales\naz ad group member add --group Sales --member-id <userObjectId>",
      "ps": "New-MgUser -DisplayName \"Ann Lee\" -UserPrincipalName ann@contoso.com `\n  -AccountEnabled -MailNickname ann -PasswordProfile @{Password=\"<pwd>\"}\nNew-MgGroup -DisplayName Sales -MailEnabled:$false -SecurityEnabled -MailNickname sales\nNew-MgGroupMember -GroupId <groupId> -DirectoryObjectId <userId>",
      "note": "Graph PowerShell (Mg) replaces AzureAD/MSOnline."
    },
    {
      "d": "identity",
      "t": "entra",
      "task": "Assign a license (usage location first)",
      "ps": "Update-MgUser -UserId ann@contoso.com -UsageLocation BE\nSet-MgUserLicense -UserId ann@contoso.com `\n  -AddLicenses @{SkuId = \"<skuId>\"} -RemoveLicenses @()",
      "note": "Without UsageLocation the license assignment fails. Set-MgUserLicense needs both -AddLicenses and -RemoveLicenses (an empty array is fine)."
    },
    {
      "d": "identity",
      "t": "groups",
      "task": "Dynamic security group and Microsoft 365 group",
      "ps": "# dynamic SECURITY group (users)\nNew-MgGroup -DisplayName \"Sales-Dyn\" -MailNickname salesdyn -SecurityEnabled -MailEnabled:$false `\n  -GroupTypes \"DynamicMembership\" `\n  -MembershipRule 'user.department -eq \"Sales\"' -MembershipRuleProcessingState \"On\"\n# Microsoft 365 group (Unified) with dynamic membership\nNew-MgGroup -DisplayName \"ProjectX\" -MailNickname projectx -MailEnabled -SecurityEnabled:$false `\n  -GroupTypes \"Unified\",\"DynamicMembership\" `\n  -MembershipRule '(user.objectId -ne null) -and (user.userType -eq \"Member\")' -MembershipRuleProcessingState \"On\"\n# role-assignable group (must be set at creation, assigned membership only)\nNew-MgGroup -DisplayName \"Helpdesk-Admins\" -MailNickname hdadmins -SecurityEnabled -MailEnabled:$false `\n  -IsAssignableToRole:$true",
      "cli": "az ad group create --display-name Sales --mail-nickname sales   # assigned security group only\n# az ad has no dynamic-rule flags; use Graph (PowerShell or az rest) for dynamic groups",
      "note": "'Unified' = Microsoft 365 group. 'DynamicMembership' + MembershipRule = dynamic. IsAssignableToRole is creation-only."
    },
    {
      "d": "identity",
      "t": "rbac",
      "task": "Assign a built-in role at a resource group scope",
      "cli": "az role assignment create --assignee ann@contoso.com \\\n  --role \"Virtual Machine Contributor\" \\\n  --scope /subscriptions/<sub>/resourceGroups/rg-app",
      "ps": "New-AzRoleAssignment -SignInName ann@contoso.com `\n  -RoleDefinitionName \"Virtual Machine Contributor\" -ResourceGroupName rg-app\n# group or service principal:\nNew-AzRoleAssignment -ObjectId <groupObjectId> -RoleDefinitionName Reader -Scope <scope>",
      "bicep": "resource ra 'Microsoft.Authorization/roleAssignments@2022-04-01' = {\n  name: guid(rg.id, principalId, vmContribRoleId)\n  properties: {\n    roleDefinitionId: subscriptionResourceId('Microsoft.Authorization/roleDefinitions', vmContribRoleId)\n    principalId: principalId\n    principalType: 'Group'\n  }\n}",
      "note": "PowerShell uses -SignInName for users and -ObjectId for groups/SPs. The Bicep name must be a GUID."
    },
    {
      "d": "identity",
      "t": "rbac",
      "task": "Create a custom role from JSON",
      "cli": "az role definition create --role-definition @vm-operator.json\naz role definition list --custom-role-only true -o table",
      "ps": "New-AzRoleDefinition -InputFile .\\vm-operator.json\n# or clone and edit:\n$r = Get-AzRoleDefinition \"Virtual Machine Contributor\"\n$r.Id = $null; $r.Name = \"VM Operator\"; $r.Actions.Clear()\n$r.Actions.Add(\"Microsoft.Compute/virtualMachines/restart/action\")\n$r.AssignableScopes.Clear(); $r.AssignableScopes.Add(\"/subscriptions/<sub>\")\nNew-AzRoleDefinition -Role $r",
      "note": "AssignableScopes is required. Actions/NotActions = control plane, DataActions = data plane."
    },
    {
      "d": "identity",
      "t": "rbac",
      "task": "See who has access at a scope",
      "cli": "az role assignment list --scope /subscriptions/<sub>/resourceGroups/rg-app \\\n  --include-inherited -o table\naz role assignment list --assignee ann@contoso.com --all",
      "ps": "Get-AzRoleAssignment -ResourceGroupName rg-app\nGet-AzRoleAssignment -SignInName ann@contoso.com",
      "note": "--include-inherited shows assignments from the subscription/MG above."
    },
    {
      "d": "identity",
      "t": "governance",
      "task": "Create and remove a resource lock",
      "cli": "az lock create --name no-delete --lock-type CanNotDelete --resource-group rg-prod\naz lock create --name ro --lock-type ReadOnly --resource-group rg-prod \\\n  --resource-name sa1 --resource-type Microsoft.Storage/storageAccounts\naz lock delete --name no-delete --resource-group rg-prod",
      "ps": "New-AzResourceLock -LockName no-delete -LockLevel CanNotDelete -ResourceGroupName rg-prod\nRemove-AzResourceLock -LockName no-delete -ResourceGroupName rg-prod",
      "bicep": "resource lock 'Microsoft.Authorization/locks@2020-05-01' = {\n  name: 'no-delete'\n  scope: sa            // extension resource → scope\n  properties: { level: 'CanNotDelete', notes: 'Prod data' }\n}",
      "note": "Lock levels: CanNotDelete / ReadOnly (the portal calls the first one 'Delete')."
    },
    {
      "d": "identity",
      "t": "governance",
      "task": "Tag resources: merge vs replace",
      "cli": "az tag update --resource-id <id> --operation merge --tags CostCenter=4711\naz tag update --resource-id <id> --operation replace --tags Env=Prod\naz group update -n rg-app --set tags.Env=Prod",
      "ps": "Update-AzTag -ResourceId <id> -Tag @{CostCenter=\"4711\"} -Operation Merge\nUpdate-AzTag -ResourceId <id> -Tag @{Env=\"Prod\"} -Operation Replace\nNew-AzTag -ResourceId <id> -Tag @{Env=\"Prod\"}   # overwrites all tags",
      "note": "Replace (and New-AzTag) wipe existing tags. Merge adds or updates without removing others."
    },
    {
      "d": "identity",
      "t": "governance",
      "task": "Assign a policy with remediation identity",
      "cli": "az policy assignment create --name inherit-cc \\\n  --policy \"<definitionNameOrId>\" --scope /subscriptions/<sub> \\\n  --params \"{ 'tagName': { 'value': 'CostCenter' } }\" \\\n  --mi-system-assigned --identity-scope /subscriptions/<sub> \\\n  --role Contributor --location westeurope\naz policy remediation create --name fix-cc --policy-assignment inherit-cc",
      "ps": "$def = Get-AzPolicyDefinition -Name <definitionName>\nNew-AzPolicyAssignment -Name inherit-cc -PolicyDefinition $def -Scope \"/subscriptions/<sub>\" `\n  -PolicyParameterObject @{tagName=\"CostCenter\"} -IdentityType SystemAssigned -Location westeurope\nStart-AzPolicyRemediation -Name fix-cc -PolicyAssignmentId <assignmentId>",
      "note": "Modify/DeployIfNotExists need a managed identity, and an identity needs a --location/-Location. Existing resources are only fixed by the remediation task."
    },
    {
      "d": "identity",
      "t": "governance",
      "task": "Move resources / register a provider / switch subscription",
      "cli": "az resource move --destination-group rg-new --ids <id1> <id2>\naz provider register --namespace Microsoft.App\naz account set --subscription \"<name-or-id>\"",
      "ps": "Move-AzResource -DestinationResourceGroupName rg-new -ResourceId <id1>,<id2>\nRegister-AzResourceProvider -ProviderNamespace Microsoft.App\nSet-AzContext -Subscription \"<name-or-id>\"",
      "note": "A move keeps the region. Add --destination-subscription-id / -DestinationSubscriptionId for a cross-subscription move."
    },
    {
      "d": "identity",
      "t": "governance",
      "task": "Create a management group and move a subscription",
      "cli": "az account management-group create --name mg-eu --parent mg-root\naz account management-group subscription add --name mg-eu --subscription <subId>",
      "ps": "New-AzManagementGroup -GroupName mg-eu -ParentId /providers/Microsoft.Management/managementGroups/mg-root\nNew-AzManagementGroupSubscription -GroupName mg-eu -SubscriptionId <subId>"
    },
    {
      "d": "storage",
      "t": "stg-accounts",
      "task": "Create a hardened storage account",
      "cli": "az storage account create -n stcontoso01 -g rg-data -l westeurope \\\n  --sku Standard_RAGZRS --kind StorageV2 --access-tier Hot \\\n  --min-tls-version TLS1_2 --https-only true --allow-blob-public-access false",
      "ps": "New-AzStorageAccount -ResourceGroupName rg-data -Name stcontoso01 -Location westeurope `\n  -SkuName Standard_RAGZRS -Kind StorageV2 -AccessTier Hot `\n  -MinimumTlsVersion TLS1_2 -EnableHttpsTrafficOnly $true -AllowBlobPublicAccess $false",
      "bicep": "resource sa 'Microsoft.Storage/storageAccounts@2023-05-01' = {\n  name: 'st${uniqueString(resourceGroup().id)}'\n  location: location\n  sku: { name: 'Standard_RAGZRS' }\n  kind: 'StorageV2'\n  properties: {\n    accessTier: 'Hot'\n    minimumTlsVersion: 'TLS1_2'\n    supportsHttpsTrafficOnly: true\n    allowBlobPublicAccess: false\n  }\n}",
      "note": "The SKU encodes redundancy: Standard_LRS/ZRS/GRS/RAGRS/GZRS/RAGZRS, Premium_LRS/ZRS. Change it later with az storage account update --sku / Set-AzStorageAccount -SkuName."
    },
    {
      "d": "storage",
      "t": "stg-access",
      "task": "Rotate keys",
      "cli": "az storage account keys list -n stcontoso01 -g rg-data\naz storage account keys renew -n stcontoso01 -g rg-data --key secondary\n# accepted: key1 | key2 | primary | secondary",
      "ps": "New-AzStorageAccountKey -ResourceGroupName rg-data -Name stcontoso01 -KeyName key2",
      "note": "Renew the key your apps are NOT using, switch the apps, then renew the other one."
    },
    {
      "d": "storage",
      "t": "stg-access",
      "task": "SAS: user delegation vs stored access policy",
      "cli": "# user delegation SAS (user delegation key for Blob, ≤7 days)\naz storage container generate-sas --account-name stcontoso01 --name reports \\\n  --permissions rl --expiry 2026-10-20T18:00Z --auth-mode login --as-user\n# stored access policy + service SAS that references it\naz storage container policy create --account-name stcontoso01 -c reports \\\n  -n auditor --permissions r --expiry 2026-10-31\naz storage container generate-sas --account-name stcontoso01 -n reports --policy-name auditor",
      "ps": "$ctx = New-AzStorageContext -StorageAccountName stcontoso01 -UseConnectedAccount\nNew-AzStorageContainerSASToken -Name reports -Permission rl -ExpiryTime (Get-Date).AddDays(1) -Context $ctx\n# stored access policy (key-based context)\nNew-AzStorageContainerStoredAccessPolicy -Container reports -Policy auditor -Permission r `\n  -ExpiryTime (Get-Date).AddDays(14) -Context $keyCtx\nNew-AzStorageContainerSASToken -Name reports -Policy auditor -Context $keyCtx",
      "note": "--as-user requires --auth-mode login. A SAS that references a policy must not repeat the policy's fields."
    },
    {
      "d": "storage",
      "t": "stg-access",
      "task": "Firewall: allow one subnet and deny everything else",
      "cli": "az network vnet subnet update -g rg-net --vnet-name vnet1 -n snet-app \\\n  --service-endpoints Microsoft.Storage\naz storage account network-rule add -g rg-data --account-name stcontoso01 \\\n  --vnet-name vnet1 --subnet snet-app\naz storage account update -g rg-data -n stcontoso01 --default-action Deny \\\n  --bypass AzureServices",
      "ps": "Add-AzStorageAccountNetworkRule -ResourceGroupName rg-data -Name stcontoso01 `\n  -VirtualNetworkResourceId <subnetId>\nUpdate-AzStorageAccountNetworkRuleSet -ResourceGroupName rg-data -Name stcontoso01 `\n  -DefaultAction Deny -Bypass AzureServices",
      "note": "Order matters: allow rules first, then default-action Deny, otherwise you lock yourself out."
    },
    {
      "d": "storage",
      "t": "stg-data",
      "task": "Soft delete, versioning, change feed, container soft delete",
      "cli": "az storage account blob-service-properties update -n stcontoso01 -g rg-data \\\n  --enable-delete-retention true --delete-retention-days 14 \\\n  --enable-container-delete-retention true --container-delete-retention-days 14 \\\n  --enable-versioning true --enable-change-feed true",
      "ps": "Enable-AzStorageBlobDeleteRetentionPolicy -ResourceGroupName rg-data -StorageAccountName stcontoso01 -RetentionDays 14\nEnable-AzStorageContainerDeleteRetentionPolicy -ResourceGroupName rg-data -StorageAccountName stcontoso01 -RetentionDays 14\nUpdate-AzStorageBlobServiceProperty -ResourceGroupName rg-data -StorageAccountName stcontoso01 `\n  -IsVersioningEnabled $true -EnableChangeFeed $true",
      "note": "Versioning + change feed (+ soft delete) are prerequisites for object replication / point-in-time restore."
    },
    {
      "d": "storage",
      "t": "stg-data",
      "task": "Lifecycle policy and tier changes",
      "cli": "az storage account management-policy create -g rg-data --account-name stcontoso01 \\\n  --policy @policy.json\naz storage blob set-tier --account-name stcontoso01 -c archive -n big.bak \\\n  --tier Hot --rehydrate-priority High --auth-mode login",
      "ps": "Set-AzStorageAccountManagementPolicy -ResourceGroupName rg-data -StorageAccountName stcontoso01 -Policy $policy\n$blob = Get-AzStorageBlob -Container archive -Blob big.bak -Context $ctx\n$blob.BlobClient.SetAccessTier(\"Hot\", $null, \"High\")",
      "note": "Lifecycle rules can't rehydrate from Archive. Use set-tier or copy."
    },
    {
      "d": "storage",
      "t": "stg-data",
      "task": "Create a file share with quota and tier",
      "cli": "az storage share-rm create -g rg-data --storage-account stcontoso01 \\\n  --name finance --quota 1024 --access-tier Hot",
      "ps": "New-AzRmStorageShare -ResourceGroupName rg-data -StorageAccountName stcontoso01 `\n  -Name finance -QuotaGiB 1024 -AccessTier Hot",
      "bicep": "resource share 'Microsoft.Storage/storageAccounts/fileServices/shares@2023-05-01' = {\n  name: '${sa.name}/default/finance'\n  properties: { shareQuota: 1024, accessTier: 'Hot' }\n}",
      "note": "The share-rm commands use the management plane (ARM). The older 'az storage share' commands use the data plane (keys/SAS)."
    },
    {
      "d": "storage",
      "t": "stg-accounts",
      "task": "Copy data with AzCopy",
      "cli": "azcopy login\nazcopy copy \"C:\\data\" \"https://stcontoso01.blob.core.windows.net/raw\" --recursive\nazcopy sync \"C:\\site\" \"https://stcontoso01.blob.core.windows.net/$web\" --delete-destination=true\nazcopy copy \"https://src.blob.core.windows.net/c?<SAS>\" \"https://dst.blob.core.windows.net/c?<SAS>\" --recursive",
      "note": "azcopy login (Entra) needs a Storage Blob Data role. SAS works without it."
    },
    {
      "d": "compute",
      "t": "arm",
      "task": "Deploy, what-if, complete mode",
      "cli": "az deployment group create -g rg-app --template-file main.bicep \\\n  --parameters main.bicepparam            # or @params.json / key=value\naz deployment group what-if -g rg-app --template-file main.bicep\naz deployment group create -g rg-app --template-file main.json --mode Complete\naz deployment sub create --location westeurope --template-file rgs.bicep",
      "ps": "New-AzResourceGroupDeployment -ResourceGroupName rg-app -TemplateFile main.bicep `\n  -TemplateParameterFile main.parameters.json\nNew-AzResourceGroupDeployment -ResourceGroupName rg-app -TemplateFile main.json -WhatIf\nNew-AzResourceGroupDeployment -ResourceGroupName rg-app -TemplateFile main.json -Mode Complete\nNew-AzSubscriptionDeployment -Location westeurope -TemplateFile rgs.bicep",
      "note": "Subscription-scope deployments need a location (for deployment metadata). Complete mode exists only at RG scope."
    },
    {
      "d": "compute",
      "t": "arm",
      "task": "Export and convert",
      "cli": "az group export -n rg-app > rg-app.json\naz deployment group export -g rg-app -n <deploymentName>   # template that was used\naz bicep decompile --file rg-app.json      # JSON → Bicep\naz bicep build --file main.bicep           # Bicep → JSON",
      "ps": "Export-AzResourceGroup -ResourceGroupName rg-app -Path .\\rg-app.json\nSave-AzResourceGroupDeploymentTemplate -ResourceGroupName rg-app -DeploymentName <name>"
    },
    {
      "d": "compute",
      "t": "arm",
      "task": "Bicep: module, loop, condition, existing, output",
      "bicep": "targetScope = 'resourceGroup'\n@allowed([ 'dev', 'prod' ])\nparam env string\nparam names array = [ 'logs', 'raw' ]\n@secure()\nparam adminPassword string\n\nresource vnet 'Microsoft.Network/virtualNetworks@2024-01-01' existing = { name: 'vnet-hub' }\n\nresource sas 'Microsoft.Storage/storageAccounts@2023-05-01' = [for n in names: {\n  name: 'st${n}${uniqueString(resourceGroup().id)}'\n  location: resourceGroup().location\n  sku: { name: env == 'prod' ? 'Standard_GRS' : 'Standard_LRS' }\n  kind: 'StorageV2'\n}]\n\nmodule diag './diag.bicep' = if (env == 'prod') {\n  name: 'diagDeploy'\n  params: { workspaceId: lawId }\n}\n\noutput firstBlob string = sas[0].properties.primaryEndpoints.blob",
      "note": "Know how to read each line. The exam shows a file like this and asks how many resources, which SKU, or what gets deployed in dev."
    },
    {
      "d": "compute",
      "t": "vm",
      "task": "Create a VM (zone, no public IP, SSH)",
      "cli": "az vm create -g rg-app -n vm-web1 --image Ubuntu2204 --size Standard_B2s \\\n  --zone 1 --vnet-name vnet1 --subnet snet-web --public-ip-address \"\" \\\n  --admin-username azureuser --generate-ssh-keys --nsg \"\"",
      "ps": "New-AzVM -ResourceGroupName rg-app -Name vm-web1 -Location westeurope `\n  -Image Ubuntu2204 -Size Standard_B2s -Zone 1 `\n  -VirtualNetworkName vnet1 -SubnetName snet-web -Credential (Get-Credential)",
      "bicep": "resource vm 'Microsoft.Compute/virtualMachines@2024-07-01' = {\n  name: 'vm-web1'\n  location: location\n  zones: [ '1' ]\n  properties: {\n    hardwareProfile: { vmSize: 'Standard_B2s' }\n    networkProfile: { networkInterfaces: [ { id: nic.id } ] }\n    securityProfile: { encryptionAtHost: true }\n    // osProfile, storageProfile …\n  }\n}",
      "note": "--public-ip-address \"\" = no public IP. Availability set: --availability-set (can't be combined with --zone)."
    },
    {
      "d": "compute",
      "t": "vm",
      "task": "Resize a VM",
      "cli": "az vm list-vm-resize-options -g rg-app -n vm-web1 -o table\naz vm resize -g rg-app -n vm-web1 --size Standard_D4s_v5",
      "ps": "$vm = Get-AzVM -ResourceGroupName rg-app -Name vm-web1\n$vm.HardwareProfile.VmSize = \"Standard_D4s_v5\"\nUpdate-AzVM -VM $vm -ResourceGroupName rg-app",
      "note": "There's no Set-AzVMSize / Resize-AzVM in Az PowerShell. You change the object and Update-AzVM. If the size isn't listed, deallocate first."
    },
    {
      "d": "compute",
      "t": "vm",
      "task": "Stop vs deallocate",
      "cli": "az vm stop -g rg-app -n vm-web1         # still allocated → still billed\naz vm deallocate -g rg-app -n vm-web1   # compute billing stops",
      "ps": "Stop-AzVM -ResourceGroupName rg-app -Name vm-web1                  # deallocates (default)\nStop-AzVM -ResourceGroupName rg-app -Name vm-web1 -StayProvisioned # stopped, still billed",
      "note": "Opposite defaults: CLI 'stop' keeps it allocated, PowerShell Stop-AzVM deallocates unless -StayProvisioned."
    },
    {
      "d": "compute",
      "t": "vm",
      "task": "Disks: attach, grow, change SKU",
      "cli": "az vm disk attach -g rg-app --vm-name vm-web1 --name data01 --new \\\n  --size-gb 256 --sku Premium_LRS\naz disk update -g rg-app -n data01 --size-gb 512           # grow only\naz vm deallocate -g rg-app -n vm-web1\naz disk update -g rg-app -n data01 --sku StandardSSD_LRS",
      "ps": "$vm = Get-AzVM -ResourceGroupName rg-app -Name vm-web1\n$vm = Add-AzVMDataDisk -VM $vm -Name data01 -CreateOption Empty -DiskSizeInGB 256 -Lun 0\nUpdate-AzVM -VM $vm -ResourceGroupName rg-app",
      "note": "Add-AzVMDataDisk only changes the local object. Update-AzVM applies it."
    },
    {
      "d": "compute",
      "t": "vm",
      "task": "Encryption at host",
      "cli": "az feature register --namespace Microsoft.Compute --name EncryptionAtHost\naz vm deallocate -g rg-app -n vm-web1\naz vm update -g rg-app -n vm-web1 --set securityProfile.encryptionAtHost=true\naz vm start -g rg-app -n vm-web1\n# new VM: az vm create … --encryption-at-host true",
      "ps": "Register-AzProviderFeature -FeatureName EncryptionAtHost -ProviderNamespace Microsoft.Compute\nStop-AzVM -ResourceGroupName rg-app -Name vm-web1 -Force\n$vm = Get-AzVM -ResourceGroupName rg-app -Name vm-web1\nUpdate-AzVM -VM $vm -ResourceGroupName rg-app -EncryptionAtHost $true"
    },
    {
      "d": "compute",
      "t": "vmss",
      "task": "Scale set + autoscale rules",
      "cli": "az vmss create -g rg-app -n vmss-web --image Ubuntu2204 --orchestration-mode Flexible \\\n  --instance-count 2 --zones 1 2 3 --admin-username azureuser --generate-ssh-keys\naz monitor autoscale create -g rg-app --resource vmss-web \\\n  --resource-type Microsoft.Compute/virtualMachineScaleSets \\\n  --name as-web --min-count 2 --max-count 10 --count 2\naz monitor autoscale rule create -g rg-app --autoscale-name as-web \\\n  --condition \"Percentage CPU > 70 avg 10m\" --scale out 2\naz monitor autoscale rule create -g rg-app --autoscale-name as-web \\\n  --condition \"Percentage CPU < 30 avg 10m\" --scale in 1\naz vmss scale -g rg-app -n vmss-web --new-capacity 4   # manual",
      "note": "Always add the scale-in rule. Autoscale settings belong to Azure Monitor (az monitor autoscale)."
    },
    {
      "d": "compute",
      "t": "containers",
      "task": "ACR: create, geo-replicate, build, grant pull",
      "cli": "az acr create -g rg-app -n acrcontoso --sku Premium\naz acr replication create --registry acrcontoso --location northeurope\naz acr build --registry acrcontoso --image web:v1 .\naz role assignment create --assignee <miPrincipalId> --role AcrPull --scope <acrId>",
      "ps": "New-AzContainerRegistry -ResourceGroupName rg-app -Name acrcontoso -Sku Premium\nNew-AzContainerRegistryReplication -ResourceGroupName rg-app -RegistryName acrcontoso -Location northeurope",
      "note": "Geo-replication requires Premium. For managed identity image pulls, use AcrPull in registry RBAC mode or Container Registry Repository Reader in repository ABAC mode."
    },
    {
      "d": "compute",
      "t": "containers",
      "task": "ACI: run-once job with resources",
      "cli": "az container create -g rg-app -n job-report --image acrcontoso.azurecr.io/report:v1 \\\n  --cpu 1 --memory 1.5 --restart-policy OnFailure --os-type Linux \\\n  --assign-identity --acr-identity [system]\naz container logs -g rg-app -n job-report",
      "note": "Default restart policy = Always. CPU/memory can't be changed in place, so recreate the group."
    },
    {
      "d": "compute",
      "t": "containers",
      "task": "Container Apps: ingress and scale rule",
      "cli": "az containerapp env create -g rg-app -n cae-prod -l westeurope\naz containerapp create -g rg-app -n orders --environment cae-prod \\\n  --image acrcontoso.azurecr.io/orders:v1 \\\n  --ingress internal --target-port 8080 \\\n  --min-replicas 0 --max-replicas 30 \\\n  --scale-rule-name queue --scale-rule-type azure-queue \\\n  --scale-rule-metadata queueName=orders queueLength=20 accountName=stcontoso01 \\\n  --scale-rule-auth connection=queue-conn\naz containerapp revision set-mode -g rg-app -n orders --mode multiple\naz containerapp ingress traffic set -g rg-app -n orders --revision-weight orders--v1=80 orders--v2=20",
      "note": "--ingress external | internal. Without a scale rule the default is an HTTP rule at 10 concurrent requests, min 0, max 10."
    },
    {
      "d": "compute",
      "t": "appservice",
      "task": "Plan, web app, scale up vs out",
      "cli": "az appservice plan create -g rg-web -n asp-prod --sku S1 --is-linux\naz webapp create -g rg-web -n contoso-web --plan asp-prod --runtime \"DOTNETCORE:8.0\"\naz appservice plan update -g rg-web -n asp-prod --sku P1V3            # scale UP\naz appservice plan update -g rg-web -n asp-prod --number-of-workers 3 # scale OUT",
      "ps": "New-AzAppServicePlan -ResourceGroupName rg-web -Name asp-prod -Location westeurope -Tier Standard -WorkerSize Small -Linux\nNew-AzWebApp -ResourceGroupName rg-web -Name contoso-web -AppServicePlan asp-prod\nSet-AzAppServicePlan -ResourceGroupName rg-web -Name asp-prod -Tier PremiumV3          # up\nSet-AzAppServicePlan -ResourceGroupName rg-web -Name asp-prod -NumberofWorkers 3        # out",
      "bicep": "resource plan 'Microsoft.Web/serverfarms@2023-12-01' = {\n  name: 'asp-prod'\n  location: location\n  sku: { name: 'S1', capacity: 2 }\n  kind: 'linux'\n  properties: { reserved: true }      // reserved: true = Linux\n}\nresource app 'Microsoft.Web/sites@2023-12-01' = {\n  name: 'contoso-web'\n  location: location\n  properties: {\n    serverFarmId: plan.id\n    httpsOnly: true\n    siteConfig: { linuxFxVersion: 'DOTNETCORE|8.0', minTlsVersion: '1.2' }\n  }\n}",
      "note": "In Bicep, a Linux plan = kind 'linux' + reserved: true. The app links to the plan via serverFarmId."
    },
    {
      "d": "compute",
      "t": "appservice",
      "task": "Slots: create, sticky setting, swap, route traffic",
      "cli": "az webapp deployment slot create -g rg-web -n contoso-web --slot staging\naz webapp config appsettings set -g rg-web -n contoso-web --slot staging \\\n  --slot-settings DB_CONN=\"<staging-conn>\"          # sticky\naz webapp deployment slot swap -g rg-web -n contoso-web --slot staging --target-slot production\naz webapp traffic-routing set -g rg-web -n contoso-web --distribution staging=20",
      "ps": "New-AzWebAppSlot -ResourceGroupName rg-web -Name contoso-web -Slot staging\nSwitch-AzWebAppSlot -ResourceGroupName rg-web -Name contoso-web -SourceSlotName staging -DestinationSlotName production",
      "bicep": "resource slot 'Microsoft.Web/sites/slots@2023-12-01' = {\n  parent: app\n  name: 'staging'\n  location: location\n  properties: { serverFarmId: plan.id }\n}\nresource sticky 'Microsoft.Web/sites/config@2023-12-01' = {\n  parent: app\n  name: 'slotConfigNames'\n  properties: { appSettingNames: [ 'DB_CONN' ] }\n}",
      "note": "--settings = swappable, --slot-settings = sticky. In Bicep, stickiness is the slotConfigNames config."
    },
    {
      "d": "compute",
      "t": "appservice",
      "task": "Custom domain, TLS, HTTPS only, backup, networking",
      "cli": "az webapp config hostname add -g rg-web --webapp-name contoso-web --hostname www.contoso.com\naz webapp config ssl create -g rg-web -n contoso-web --hostname www.contoso.com   # free managed cert\naz webapp config ssl bind -g rg-web -n contoso-web --certificate-thumbprint <tp> --ssl-type SNI\naz webapp update -g rg-web -n contoso-web --https-only true\naz webapp config backup create -g rg-web --webapp-name contoso-web \\\n  --container-url \"<container SAS URL>\" --backup-name bk1\naz webapp vnet-integration add -g rg-web -n contoso-web --vnet vnet1 --subnet snet-int\naz webapp config access-restriction add -g rg-web -n contoso-web --rule-name fd \\\n  --priority 100 --service-tag AzureFrontDoor.Backend --http-header x-azure-fdid=<id>",
      "note": "Add the CNAME/A + TXT asuid records before 'hostname add'. VNet integration = outbound (delegated subnet)."
    },
    {
      "d": "network",
      "t": "vnet",
      "task": "VNet, subnets, extra address space",
      "cli": "az network vnet create -g rg-net -n vnet1 --address-prefixes 10.0.0.0/16 \\\n  --subnet-name snet-web --subnet-prefixes 10.0.1.0/24\naz network vnet subnet create -g rg-net --vnet-name vnet1 -n snet-db --address-prefixes 10.0.2.0/24\naz network vnet update -g rg-net -n vnet1 --address-prefixes 10.0.0.0/16 10.1.0.0/16",
      "ps": "$web = New-AzVirtualNetworkSubnetConfig -Name snet-web -AddressPrefix 10.0.1.0/24\nNew-AzVirtualNetwork -ResourceGroupName rg-net -Name vnet1 -Location westeurope `\n  -AddressPrefix 10.0.0.0/16 -Subnet $web\n$vnet = Get-AzVirtualNetwork -ResourceGroupName rg-net -Name vnet1\nAdd-AzVirtualNetworkSubnetConfig -Name snet-db -VirtualNetwork $vnet -AddressPrefix 10.0.2.0/24\n$vnet | Set-AzVirtualNetwork          # nothing is saved until Set-",
      "bicep": "resource vnet 'Microsoft.Network/virtualNetworks@2024-01-01' = {\n  name: 'vnet1'\n  location: location\n  properties: {\n    addressSpace: { addressPrefixes: [ '10.0.0.0/16' ] }\n    subnets: [\n      { name: 'snet-web', properties: { addressPrefix: '10.0.1.0/24', networkSecurityGroup: { id: nsg.id } } }\n      { name: 'AzureBastionSubnet', properties: { addressPrefix: '10.0.255.0/26' } }\n    ]\n  }\n}",
      "note": "Classic PowerShell trap: Add-AzVirtualNetworkSubnetConfig without | Set-AzVirtualNetwork does nothing in Azure."
    },
    {
      "d": "network",
      "t": "vnet",
      "task": "Peering (both directions) + gateway transit",
      "cli": "az network vnet peering create -g rg-net -n hub-to-spoke --vnet-name vnet-hub \\\n  --remote-vnet <spokeVnetId> --allow-vnet-access --allow-forwarded-traffic --allow-gateway-transit\naz network vnet peering create -g rg-net -n spoke-to-hub --vnet-name vnet-spoke \\\n  --remote-vnet <hubVnetId> --allow-vnet-access --allow-forwarded-traffic --use-remote-gateways\naz network vnet peering sync -g rg-net -n hub-to-spoke --vnet-name vnet-hub   # after address change",
      "ps": "Add-AzVirtualNetworkPeering -Name hub-to-spoke -VirtualNetwork $hub -RemoteVirtualNetworkId $spoke.Id -AllowGatewayTransit\nAdd-AzVirtualNetworkPeering -Name spoke-to-hub -VirtualNetwork $spoke -RemoteVirtualNetworkId $hub.Id -UseRemoteGateways",
      "bicep": "resource peer 'Microsoft.Network/virtualNetworks/virtualNetworkPeerings@2024-01-01' = {\n  parent: hub\n  name: 'hub-to-spoke'\n  properties: {\n    remoteVirtualNetwork: { id: spoke.id }\n    allowVirtualNetworkAccess: true\n    allowForwardedTraffic: true\n    allowGatewayTransit: true\n  }\n}",
      "note": "One command = one direction. You must create the peering on both VNets. --use-remote-gateways goes on the spoke."
    },
    {
      "d": "network",
      "t": "vnet",
      "task": "Public IP, NAT gateway",
      "cli": "az network public-ip create -g rg-net -n pip-nat --sku Standard --allocation-method Static --zone 1 2 3\naz network nat gateway create -g rg-net -n natgw --public-ip-addresses pip-nat\naz network vnet subnet update -g rg-net --vnet-name vnet1 -n snet-web --nat-gateway natgw",
      "ps": "New-AzPublicIpAddress -ResourceGroupName rg-net -Name pip-nat -Location westeurope `\n  -Sku Standard -AllocationMethod Static -Zone 1,2,3",
      "note": "Standard SKU = static only. NAT gateway is the preferred explicit outbound for private subnets."
    },
    {
      "d": "network",
      "t": "vnet",
      "task": "UDR to an NVA (+ IP forwarding)",
      "cli": "az network route-table create -g rg-net -n rt-spoke\naz network route-table route create -g rg-net --route-table-name rt-spoke -n default \\\n  --address-prefix 0.0.0.0/0 --next-hop-type VirtualAppliance --next-hop-ip-address 10.0.0.4\naz network vnet subnet update -g rg-net --vnet-name vnet-spoke -n snet-app --route-table rt-spoke\naz network nic update -g rg-net -n nva-nic --ip-forwarding true",
      "ps": "$rt = New-AzRouteTable -ResourceGroupName rg-net -Name rt-spoke -Location westeurope\nAdd-AzRouteConfig -RouteTable $rt -Name default -AddressPrefix 0.0.0.0/0 `\n  -NextHopType VirtualAppliance -NextHopIpAddress 10.0.0.4 | Set-AzRouteTable",
      "note": "next-hop-type values: VirtualAppliance, VirtualNetworkGateway, VnetLocal, Internet, None. Only VirtualAppliance takes an IP."
    },
    {
      "d": "network",
      "t": "nsg",
      "task": "NSG rule with ASG, associate, view effective rules",
      "cli": "az network asg create -g rg-net -n asg-web\naz network nsg create -g rg-net -n nsg-web\naz network nsg rule create -g rg-net --nsg-name nsg-web -n allow-https --priority 100 \\\n  --direction Inbound --access Allow --protocol Tcp \\\n  --source-address-prefixes Internet --destination-asgs asg-web --destination-port-ranges 443\naz network vnet subnet update -g rg-net --vnet-name vnet1 -n snet-web --network-security-group nsg-web\naz network nic list-effective-nsg -g rg-app -n vm-web1-nic",
      "ps": "$rule = New-AzNetworkSecurityRuleConfig -Name allow-https -Priority 100 -Direction Inbound `\n  -Access Allow -Protocol Tcp -SourceAddressPrefix Internet -SourcePortRange * `\n  -DestinationAddressPrefix * -DestinationPortRange 443\nNew-AzNetworkSecurityGroup -ResourceGroupName rg-net -Name nsg-web -Location westeurope -SecurityRules $rule\nGet-AzEffectiveNetworkSecurityGroup -NetworkInterfaceName vm-web1-nic -ResourceGroupName rg-app",
      "bicep": "resource nsg 'Microsoft.Network/networkSecurityGroups@2024-01-01' = {\n  name: 'nsg-web'\n  location: location\n  properties: {\n    securityRules: [ {\n      name: 'allow-https'\n      properties: {\n        priority: 100, direction: 'Inbound', access: 'Allow', protocol: 'Tcp'\n        sourceAddressPrefix: 'Internet', sourcePortRange: '*'\n        destinationAddressPrefix: '*', destinationPortRange: '443'\n      } } ]\n  }\n}",
      "note": "Priority 100–4096. Effective rules need the VM running."
    },
    {
      "d": "network",
      "t": "nsg",
      "task": "Bastion + native client",
      "cli": "az network bastion create -g rg-net -n bas-hub --vnet-name vnet-hub \\\n  --public-ip-address pip-bastion --sku Standard --location westeurope\naz network bastion ssh -g rg-net -n bas-hub --target-resource-id <vmId> \\\n  --auth-type ssh-key --username azureuser --ssh-key ~/.ssh/id_rsa\naz network bastion rdp -g rg-net -n bas-hub --target-resource-id <vmId>",
      "note": "az network bastion ssh/rdp (native client) needs Standard or Premium. The subnet must be AzureBastionSubnet, /26+."
    },
    {
      "d": "network",
      "t": "nsg",
      "task": "Private endpoint + private DNS zone",
      "cli": "az network private-endpoint create -g rg-net -n pe-blob --vnet-name vnet1 --subnet snet-pe \\\n  --private-connection-resource-id <storageId> --group-id blob --connection-name pe-blob-conn\naz network private-dns zone create -g rg-net -n privatelink.blob.core.windows.net\naz network private-dns link vnet create -g rg-net -z privatelink.blob.core.windows.net \\\n  -n link-vnet1 --virtual-network vnet1 --registration-enabled false\naz network private-endpoint dns-zone-group create -g rg-net --endpoint-name pe-blob \\\n  -n default --private-dns-zone privatelink.blob.core.windows.net --zone-name blob\naz storage account update -g rg-data -n stcontoso01 --public-network-access Disabled",
      "note": "--group-id = sub-resource (blob, file, queue, table, dfs, web; 'sites' for App Service; 'vault' for Key Vault)."
    },
    {
      "d": "network",
      "t": "dnslb",
      "task": "DNS: public zone records, private zone auto-registration",
      "cli": "az network dns zone create -g rg-dns -n contoso.com\naz network dns record-set a add-record -g rg-dns -z contoso.com -n www --ipv4-address 20.50.1.10\naz network dns record-set cname set-record -g rg-dns -z contoso.com -n shop --cname contoso-web.azurewebsites.net\naz network dns record-set txt add-record -g rg-dns -z contoso.com -n asuid.shop --value <verificationId>\naz network private-dns zone create -g rg-dns -n corp.contoso.com\naz network private-dns link vnet create -g rg-dns -z corp.contoso.com -n link1 \\\n  --virtual-network vnet1 --registration-enabled true",
      "ps": "New-AzDnsZone -Name contoso.com -ResourceGroupName rg-dns\nNew-AzDnsRecordSet -Name www -RecordType A -ZoneName contoso.com -ResourceGroupName rg-dns -Ttl 3600 `\n  -DnsRecords (New-AzDnsRecordConfig -IPv4Address 20.50.1.10)",
      "note": "Delegation still needs the zone's NS records set at the registrar."
    },
    {
      "d": "network",
      "t": "dnslb",
      "task": "Standard load balancer: probe, rule, NAT, outbound",
      "cli": "az network lb create -g rg-net -n lb-web --sku Standard --public-ip-address pip-lb \\\n  --frontend-ip-name fe --backend-pool-name bep\naz network lb probe create -g rg-net --lb-name lb-web -n hp80 --protocol Http --port 80 --path /health\naz network lb rule create -g rg-net --lb-name lb-web -n http --protocol Tcp \\\n  --frontend-port 80 --backend-port 80 --frontend-ip-name fe --backend-pool-name bep \\\n  --probe-name hp80 --load-distribution SourceIP --disable-outbound-snat true\naz network lb inbound-nat-rule create -g rg-net --lb-name lb-web -n rdp-vm2 --protocol Tcp \\\n  --frontend-port 50002 --backend-port 3389 --frontend-ip-name fe\naz network lb outbound-rule create -g rg-net --lb-name lb-web -n out --frontend-ip-configs fe \\\n  --protocol All --address-pool bep",
      "note": "--load-distribution: Default (5-tuple), SourceIP (2-tuple), SourceIPProtocol (3-tuple). Internal LB: --vnet-name/--subnet instead of --public-ip-address."
    },
    {
      "d": "network",
      "t": "vnet",
      "task": "Network Watcher troubleshooting",
      "cli": "az network watcher test-ip-flow -g rg-app --vm vm-web1 --direction Inbound \\\n  --protocol TCP --local 10.0.1.4:443 --remote 203.0.113.10:50000\naz network watcher show-next-hop -g rg-app --vm vm-web1 --source-ip 10.0.1.4 --dest-ip 10.2.0.5\naz network watcher test-connectivity -g rg-app --source-resource vm-web1 \\\n  --dest-address sql1.contoso.com --dest-port 1433",
      "ps": "Test-AzNetworkWatcherIPFlow -NetworkWatcher $nw -TargetVirtualMachineId $vm.Id -Direction Inbound `\n  -Protocol TCP -LocalIPAddress 10.0.1.4 -LocalPort 443 -RemoteIPAddress 203.0.113.10 -RemotePort 50000\nGet-AzNetworkWatcherNextHop -NetworkWatcher $nw -TargetVirtualMachineId $vm.Id -SourceIPAddress 10.0.1.4 -DestinationIPAddress 10.2.0.5\nTest-AzNetworkWatcherConnectivity -NetworkWatcher $nw -SourceId $vm.Id -DestinationAddress sql1.contoso.com -DestinationPort 1433"
    },
    {
      "d": "monitor",
      "t": "monitor",
      "task": "Diagnostic setting to Log Analytics",
      "cli": "az monitor diagnostic-settings create -n to-law --resource <storageBlobServiceId> \\\n  --workspace <lawId> \\\n  --logs '[{\"categoryGroup\":\"allLogs\",\"enabled\":true}]' \\\n  --metrics '[{\"category\":\"Transaction\",\"enabled\":true}]'",
      "ps": "$log = New-AzDiagnosticSettingLogSettingsObject -Enabled $true -CategoryGroup allLogs\nNew-AzDiagnosticSetting -Name to-law -ResourceId <resourceId> -WorkspaceId <lawId> -Log $log",
      "bicep": "resource diag 'Microsoft.Insights/diagnosticSettings@2021-05-01-preview' = {\n  name: 'to-law'\n  scope: blobService          // extension resource\n  properties: {\n    workspaceId: law.id\n    logs: [ { categoryGroup: 'allLogs', enabled: true } ]\n  }\n}",
      "note": "For storage, logs are on the service sub-resource (…/blobServices/default), not the account."
    },
    {
      "d": "monitor",
      "t": "monitor",
      "task": "Action group, metric alert, activity log alert, processing rule",
      "cli": "az monitor action-group create -g rg-ops -n ag-oncall --short-name oncall \\\n  --action email ops ops@contoso.com --action sms oncall 32 470000000\naz monitor metrics alert create -g rg-ops -n cpu-high --scopes <vmId> \\\n  --condition \"avg Percentage CPU > 80\" --window-size 5m --evaluation-frequency 1m \\\n  --action ag-oncall --severity 2\naz monitor activity-log alert create -g rg-ops -n vm-deleted --scope /subscriptions/<sub> \\\n  --condition category=Administrative and operationName=Microsoft.Compute/virtualMachines/delete \\\n  --action-group ag-oncall\naz monitor alert-processing-rule create -g rg-ops -n mute-maint --rule-type RemoveAllActionGroups \\\n  --scopes /subscriptions/<sub>/resourceGroups/rg-prod \\\n  --schedule-recurrence-type Weekly --schedule-recurrence Saturday \\\n  --schedule-recurrence-start-time 22:00:00 --schedule-recurrence-end-time 23:59:59",
      "note": "Processing rule types: AddActionGroups or RemoveAllActionGroups (suppress)."
    },
    {
      "d": "monitor",
      "t": "monitor",
      "task": "Run KQL from the command line",
      "cli": "az monitor log-analytics query -w <workspaceGuid> --analytics-query \"\nHeartbeat | summarize LastSeen = max(TimeGenerated) by Computer | where LastSeen < ago(15m)\"",
      "ps": "Invoke-AzOperationalInsightsQuery -WorkspaceId <workspaceGuid> `\n  -Query \"Perf | where CounterName == '% Processor Time' | summarize avg(CounterValue) by Computer\""
    },
    {
      "d": "monitor",
      "t": "backup",
      "task": "Vault, redundancy, protect a VM, backup now",
      "cli": "az backup vault create -g rg-bkp -n rsv-we -l westeurope\naz backup vault backup-properties set -g rg-bkp -n rsv-we \\\n  --backup-storage-redundancy LocallyRedundant     # before protecting anything\naz backup protection enable-for-vm -g rg-bkp --vault-name rsv-we --vm <vmId> --policy-name DefaultPolicy\naz backup protection backup-now -g rg-bkp --vault-name rsv-we \\\n  --container-name vm-web1 --item-name vm-web1 --retain-until 30-11-2026",
      "ps": "$v = New-AzRecoveryServicesVault -ResourceGroupName rg-bkp -Name rsv-we -Location westeurope\nSet-AzRecoveryServicesBackupProperty -Vault $v -BackupStorageRedundancy LocallyRedundant\n$pol = Get-AzRecoveryServicesBackupProtectionPolicy -Name DefaultPolicy -VaultId $v.ID\nEnable-AzRecoveryServicesBackupProtection -Policy $pol -Name vm-web1 -ResourceGroupName rg-app -VaultId $v.ID",
      "bicep": "resource rsv 'Microsoft.RecoveryServices/vaults@2024-04-01' = {\n  name: 'rsv-we'\n  location: location        // same region as the VMs\n  sku: { name: 'RS0', tier: 'Standard' }\n  properties: { publicNetworkAccess: 'Disabled' }\n}",
      "note": "Same region as the VM. Redundancy only before the first protected item. CLI --retain-until uses dd-mm-yyyy."
    },
    {
      "d": "monitor",
      "t": "backup",
      "task": "Backup vault for disks/blobs",
      "cli": "az dataprotection backup-vault create -g rg-bkp --vault-name bv-we -l westeurope \\\n  --type SystemAssigned --storage-settings datastore-type=\"VaultStore\" type=\"LocallyRedundant\"",
      "ps": "New-AzDataProtectionBackupVault -ResourceGroupName rg-bkp -VaultName bv-we -Location westeurope `\n  -StorageSetting (New-AzDataProtectionBackupVaultStorageSettingObject -Type LocallyRedundant -DataStoreType VaultStore)",
      "note": "Backup vault = az dataprotection / *-AzDataProtection*. Recovery Services vault = az backup / *-AzRecoveryServices*."
    }
  ],
  "codeExtra": [
    "c06",
    "c08",
    "c09",
    "c10",
    "c56",
    "c57",
    "c58",
    "c59",
    "c60",
    "c61",
    "c62",
    "c63",
    "c65",
    "i17",
    "s12",
    "s32",
    "s36",
    "m09",
    "m10",
    "m39",
    "m40",
    "x03",
    "c03",
    "c04",
    "c02"
  ],
  "outline": [
    {
      "d": "identity",
      "sub": "Manage Microsoft Entra users and groups",
      "bullets": [
        {
          "id": "I1",
          "text": "Create users and groups",
          "qs": [
            "i01",
            "i03",
            "i07",
            "i10"
          ]
        },
        {
          "id": "I2",
          "text": "Manage user and group properties",
          "qs": [
            "i09",
            "i11"
          ]
        },
        {
          "id": "I3",
          "text": "Manage licenses in Microsoft Entra ID",
          "qs": [
            "i02"
          ]
        },
        {
          "id": "I4",
          "text": "Manage external users",
          "qs": [
            "i08",
            "i10",
            "i12"
          ]
        },
        {
          "id": "I5",
          "text": "Configure self-service password reset (SSPR)",
          "qs": [
            "i04",
            "i05",
            "i06",
            "i42"
          ]
        }
      ]
    },
    {
      "d": "identity",
      "sub": "Manage access to Azure resources",
      "bullets": [
        {
          "id": "I6",
          "text": "Manage built-in Azure roles",
          "qs": [
            "i13",
            "i14",
            "i16",
            "i18",
            "i19",
            "i20",
            "sI2_1",
            "sI2_2",
            "sI2_3"
          ]
        },
        {
          "id": "I7",
          "text": "Assign roles at different scopes",
          "qs": [
            "k4_3",
            "i15",
            "i22",
            "i23",
            "i31",
            "i41",
            "k1_4"
          ]
        },
        {
          "id": "I8",
          "text": "Interpret access assignments",
          "qs": [
            "i17",
            "i21",
            "i41",
            "i45"
          ]
        }
      ]
    },
    {
      "d": "identity",
      "sub": "Manage Azure subscriptions and governance",
      "bullets": [
        {
          "id": "I9",
          "text": "Implement and manage Azure Policy",
          "qs": [
            "k4_6",
            "i25",
            "i26",
            "i27",
            "i37",
            "i38",
            "i39",
            "i40",
            "sI1_1",
            "sI1_2",
            "sI1_3"
          ]
        },
        {
          "id": "I10",
          "text": "Configure resource locks",
          "qs": [
            "i28",
            "i29",
            "i30",
            "i43"
          ]
        },
        {
          "id": "I11",
          "text": "Apply and manage tags on resources",
          "qs": [
            "i24",
            "sI1_3",
            "k1_5"
          ]
        },
        {
          "id": "I12",
          "text": "Manage resource groups",
          "qs": [
            "i33"
          ]
        },
        {
          "id": "I13",
          "text": "Manage subscriptions",
          "qs": [
            "i36",
            "i44"
          ]
        },
        {
          "id": "I14",
          "text": "Manage costs by using alerts, budgets, and Azure Advisor recommendations",
          "qs": [
            "i34",
            "i35"
          ]
        },
        {
          "id": "I15",
          "text": "Configure management groups",
          "qs": [
            "i31",
            "i32",
            "i44"
          ]
        }
      ]
    },
    {
      "d": "storage",
      "sub": "Configure access to storage",
      "bullets": [
        {
          "id": "S1",
          "text": "Configure Azure Storage firewalls and virtual networks",
          "qs": [
            "k4_4",
            "s06",
            "s07",
            "s08",
            "s39",
            "k1_2"
          ]
        },
        {
          "id": "S2",
          "text": "Create and use shared access signature (SAS) tokens",
          "qs": [
            "s01",
            "s02",
            "s03",
            "s12",
            "s38"
          ]
        },
        {
          "id": "S3",
          "text": "Configure stored access policies",
          "qs": [
            "s01",
            "s04"
          ]
        },
        {
          "id": "S4",
          "text": "Manage access keys",
          "qs": [
            "s03",
            "s05"
          ]
        },
        {
          "id": "S5",
          "text": "Configure identity-based access for Azure Files",
          "qs": [
            "s09",
            "s10",
            "s11",
            "k3_2",
            "k3_3"
          ]
        }
      ]
    },
    {
      "d": "storage",
      "sub": "Configure and manage storage accounts",
      "bullets": [
        {
          "id": "S6",
          "text": "Create and configure storage accounts",
          "qs": [
            "s15"
          ]
        },
        {
          "id": "S7",
          "text": "Configure Azure Storage redundancy",
          "qs": [
            "k4_5",
            "s13",
            "s14",
            "s21",
            "s22",
            "s37",
            "k1_3"
          ]
        },
        {
          "id": "S8",
          "text": "Configure object replication",
          "qs": [
            "s16",
            "s17"
          ]
        },
        {
          "id": "S9",
          "text": "Configure storage account encryption",
          "qs": [
            "s18",
            "s19"
          ]
        },
        {
          "id": "S10",
          "text": "Manage data by using Azure Storage Explorer and AzCopy",
          "qs": [
            "s20",
            "s40"
          ]
        }
      ]
    },
    {
      "d": "storage",
      "sub": "Configure Azure Files and Azure Blob Storage",
      "bullets": [
        {
          "id": "S11",
          "text": "Create and configure a file share in Azure Files",
          "qs": [
            "s10",
            "s15"
          ]
        },
        {
          "id": "S12",
          "text": "Create and configure a container in Azure Blob Storage",
          "qs": [
            "s29"
          ]
        },
        {
          "id": "S13",
          "text": "Configure storage tiers",
          "qs": [
            "s24",
            "s25",
            "s35"
          ]
        },
        {
          "id": "S14",
          "text": "Configure soft delete for blobs and containers",
          "qs": [
            "s26",
            "sS1_1",
            "sS1_2",
            "sS1_3"
          ]
        },
        {
          "id": "S15",
          "text": "Configure snapshots and soft delete for Azure Files",
          "qs": [
            "s30",
            "s31"
          ]
        },
        {
          "id": "S16",
          "text": "Configure blob lifecycle management",
          "qs": [
            "s23",
            "s32",
            "s33",
            "s34",
            "s36"
          ]
        },
        {
          "id": "S17",
          "text": "Configure blob versioning",
          "qs": [
            "s27",
            "s28"
          ]
        }
      ]
    },
    {
      "d": "compute",
      "sub": "Automate deployment of resources by using ARM templates or Bicep files",
      "bullets": [
        {
          "id": "C1",
          "text": "Interpret an Azure Resource Manager template or a Bicep file",
          "qs": [
            "c06",
            "c08",
            "c09"
          ]
        },
        {
          "id": "C2",
          "text": "Modify an existing Azure Resource Manager template",
          "qs": []
        },
        {
          "id": "C3",
          "text": "Modify an existing Bicep file",
          "qs": [
            "c10"
          ]
        },
        {
          "id": "C4",
          "text": "Deploy resources by using an ARM template or a Bicep file",
          "qs": [
            "c01",
            "c02",
            "c04",
            "c05"
          ]
        },
        {
          "id": "C5",
          "text": "Export a deployment as an ARM template or convert an ARM template to a Bicep file",
          "qs": [
            "c03",
            "c07"
          ]
        }
      ]
    },
    {
      "d": "compute",
      "sub": "Create and configure virtual machines",
      "bullets": [
        {
          "id": "C6",
          "text": "Create a virtual machine",
          "qs": [
            "c15",
            "c23",
            "c24"
          ]
        },
        {
          "id": "C7",
          "text": "Configure encryption at host for Azure virtual machines",
          "qs": [
            "c19",
            "c20"
          ]
        },
        {
          "id": "C8",
          "text": "Move a virtual machine to another resource group, subscription, or region",
          "qs": [
            "c21",
            "c22",
            "sC2_1",
            "sC2_2",
            "sC2_3"
          ]
        },
        {
          "id": "C9",
          "text": "Manage virtual machine sizes",
          "qs": [
            "c14"
          ]
        },
        {
          "id": "C10",
          "text": "Manage virtual machine disks",
          "qs": [
            "c16",
            "c17",
            "c18",
            "c25"
          ]
        },
        {
          "id": "C11",
          "text": "Deploy virtual machines to availability zones and availability sets",
          "qs": [
            "c11",
            "c12",
            "c13",
            "c26"
          ]
        },
        {
          "id": "C12",
          "text": "Deploy and configure an Azure Virtual Machine Scale Sets",
          "qs": [
            "c27",
            "c28",
            "c29",
            "c30",
            "c31",
            "c32"
          ]
        }
      ]
    },
    {
      "d": "compute",
      "sub": "Provision and manage containers in the Azure portal",
      "bullets": [
        {
          "id": "C13",
          "text": "Create and manage an Azure Container Registry",
          "qs": [
            "c33",
            "c34",
            "c42",
            "k2_3"
          ]
        },
        {
          "id": "C14",
          "text": "Provision a container by using Azure Container Instances",
          "qs": [
            "c35",
            "c41",
            "k2_4"
          ]
        },
        {
          "id": "C15",
          "text": "Provision a container by using Azure Container Apps",
          "qs": [
            "c37",
            "c40",
            "k2_5"
          ]
        },
        {
          "id": "C16",
          "text": "Manage sizing and scaling for containers, including ACI and Container Apps",
          "qs": [
            "c36",
            "c37",
            "c38",
            "c39"
          ]
        }
      ]
    },
    {
      "d": "compute",
      "sub": "Create and configure Azure App Service",
      "bullets": [
        {
          "id": "C17",
          "text": "Provision an App Service plan",
          "qs": [
            "k4_2",
            "c43",
            "k2_1"
          ]
        },
        {
          "id": "C18",
          "text": "Configure scaling for an App Service plan",
          "qs": [
            "c53",
            "sC1_1",
            "sC1_2",
            "sC1_3"
          ]
        },
        {
          "id": "C19",
          "text": "Create an App Service",
          "qs": []
        },
        {
          "id": "C20",
          "text": "Configure certificates and TLS for an App Service",
          "qs": [
            "c44",
            "c47"
          ]
        },
        {
          "id": "C21",
          "text": "Map an existing custom DNS name to an App Service",
          "qs": [
            "c45",
            "c46"
          ]
        },
        {
          "id": "C22",
          "text": "Configure backup for an App Service",
          "qs": [
            "c52"
          ]
        },
        {
          "id": "C23",
          "text": "Configure networking settings for an App Service",
          "qs": [
            "c50",
            "c51"
          ]
        },
        {
          "id": "C24",
          "text": "Configure deployment slots for an App Service",
          "qs": [
            "c48",
            "c49",
            "c54",
            "c55",
            "k2_2"
          ]
        }
      ]
    },
    {
      "d": "network",
      "sub": "Configure and manage virtual networks in Azure",
      "bullets": [
        {
          "id": "N1",
          "text": "Create and configure virtual networks and subnets",
          "qs": [
            "n01",
            "n02",
            "n12"
          ]
        },
        {
          "id": "N2",
          "text": "Create and configure virtual network peering",
          "qs": [
            "k4_1",
            "n03",
            "n04",
            "n05",
            "n06",
            "n43",
            "n45"
          ]
        },
        {
          "id": "N3",
          "text": "Configure public IP addresses",
          "qs": [
            "n10",
            "n11"
          ]
        },
        {
          "id": "N4",
          "text": "Configure user-defined routes",
          "qs": [
            "n07",
            "n08",
            "n09",
            "n16"
          ]
        },
        {
          "id": "N5",
          "text": "Troubleshoot network connectivity",
          "qs": [
            "n13",
            "n14",
            "n15"
          ]
        }
      ]
    },
    {
      "d": "network",
      "sub": "Configure secure access to virtual networks",
      "bullets": [
        {
          "id": "N6",
          "text": "Create and configure NSGs and application security groups",
          "qs": [
            "n18",
            "n19",
            "n20",
            "n21",
            "n22",
            "n23",
            "sN1_1",
            "sN1_3"
          ]
        },
        {
          "id": "N7",
          "text": "Evaluate effective security rules in NSGs",
          "qs": [
            "n17",
            "sN1_2"
          ]
        },
        {
          "id": "N8",
          "text": "Implement Azure Bastion",
          "qs": [
            "n24",
            "n25",
            "n26",
            "n27",
            "n28",
            "k1_1"
          ]
        },
        {
          "id": "N9",
          "text": "Configure service endpoints for Azure PaaS",
          "qs": [
            "n29",
            "n30"
          ]
        },
        {
          "id": "N10",
          "text": "Configure private endpoints for Azure PaaS",
          "qs": [
            "n44",
            "s07",
            "s39"
          ]
        }
      ]
    },
    {
      "d": "network",
      "sub": "Configure name resolution and load balancing",
      "bullets": [
        {
          "id": "N11",
          "text": "Configure Azure DNS",
          "qs": [
            "n31",
            "n32",
            "n33",
            "n34",
            "n35"
          ]
        },
        {
          "id": "N12",
          "text": "Configure an internal or public load balancer",
          "qs": [
            "n36",
            "n37",
            "n38",
            "n40",
            "n41",
            "k1_6"
          ]
        },
        {
          "id": "N13",
          "text": "Troubleshoot load balancing",
          "qs": [
            "n39",
            "n42"
          ]
        }
      ]
    },
    {
      "d": "monitor",
      "sub": "Monitor resources in Azure",
      "bullets": [
        {
          "id": "M1",
          "text": "Interpret metrics in Azure Monitor",
          "qs": [
            "m08",
            "m14"
          ]
        },
        {
          "id": "M2",
          "text": "Configure log settings in Azure Monitor",
          "qs": [
            "k5_4",
            "m01",
            "m02",
            "m03",
            "m04",
            "m15"
          ]
        },
        {
          "id": "M3",
          "text": "Query and analyze logs in Azure Monitor",
          "qs": [
            "m09",
            "m10"
          ]
        },
        {
          "id": "M4",
          "text": "Set up alert rules, action groups, and alert processing rules",
          "qs": [
            "k5_3",
            "m05",
            "m06",
            "m07",
            "m16",
            "m34",
            "k3_4",
            "k3_5"
          ]
        },
        {
          "id": "M5",
          "text": "Configure and interpret monitoring of VMs, storage accounts, and networks by using Insights",
          "qs": [
            "m11",
            "m17"
          ]
        },
        {
          "id": "M6",
          "text": "Use Azure Network Watcher and Connection monitor",
          "qs": [
            "m12",
            "m13",
            "n13",
            "n14",
            "n15"
          ]
        }
      ]
    },
    {
      "d": "monitor",
      "sub": "Implement backup and recovery",
      "bullets": [
        {
          "id": "M7",
          "text": "Create a Recovery Services vault",
          "qs": [
            "k5_2",
            "m18",
            "m20",
            "m26",
            "m32"
          ]
        },
        {
          "id": "M8",
          "text": "Create an Azure Backup vault",
          "qs": [
            "m19"
          ]
        },
        {
          "id": "M9",
          "text": "Create and configure a backup policy",
          "qs": [
            "k5_1",
            "k5_6",
            "m24"
          ]
        },
        {
          "id": "M10",
          "text": "Perform backup and restore operations by using Azure Backup",
          "qs": [
            "m21",
            "m22",
            "m23",
            "m25",
            "m31",
            "sM1_1",
            "sM1_2",
            "sM1_3"
          ]
        },
        {
          "id": "M11",
          "text": "Configure Azure Site Recovery for Azure resources",
          "qs": [
            "m27",
            "m33",
            "k3_1"
          ]
        },
        {
          "id": "M12",
          "text": "Perform a failover to a secondary region by using Site Recovery",
          "qs": [
            "m28",
            "m29"
          ]
        },
        {
          "id": "M13",
          "text": "Configure and interpret reports and alerts for backups",
          "qs": [
            "k5_5",
            "m30",
            "k3_6"
          ]
        }
      ]
    }
  ],
  "hooks": [
    {
      "t": "exam",
      "bait": "Two answers both work, so pick the one you'd use at a client.",
      "truth": "The qualifier decides: 'least privilege', 'minimize cost', 'least administrative effort', 'minimize downtime'. Re-read it and eliminate the option that over-delivers.",
      "cue": "Last sentence of the question.",
      "qs": [
        "i14",
        "c43",
        "i46",
        "s23"
      ]
    },
    {
      "t": "exam",
      "bait": "The answer that uses the feature I know from real projects (Basic LB, MMA agent, NSG flow logs).",
      "truth": "Retired or retiring features are almost always distractors in 2026: Basic LB and Basic public IP (Sept 2025), Log Analytics agent (Aug 2024), new NSG flow logs (blocked; retire Sept 2027).",
      "cue": "Words 'Basic SKU', 'Log Analytics agent', 'NSG flow logs'.",
      "qs": [
        "n10",
        "m04",
        "m13",
        "n56"
      ]
    },
    {
      "t": "exam",
      "bait": "In a Yes/No series, only one solution can meet the goal.",
      "truth": "Each item is judged independently. Zero, one, or several can be 'Yes'. You can't go back, so decide on each item alone.",
      "cue": "'This question is part of a series…'",
      "qs": [
        "sC2_2",
        "sC2_3",
        "sN1_1",
        "sN1_3"
      ]
    },
    {
      "t": "exam",
      "bait": "Pick the most powerful option (Owner, Premium, AKS) to be safe.",
      "truth": "Microsoft rewards the minimum that satisfies every requirement. Overkill is wrong when the question asks for least privilege or lowest cost.",
      "cue": "'least', 'minimum', 'lowest'.",
      "qs": [
        "i13",
        "k2_1",
        "c33",
        "c37"
      ]
    },
    {
      "t": "exam",
      "bait": "'Requires the existing resources to be fixed' and 'prevent new ones' are the same thing.",
      "truth": "Preventing (Deny) and fixing (Modify/DINE plus remediation) are different. Many questions need both, or only the fixing part.",
      "cue": "'existing resources', 'already deployed'.",
      "qs": [
        "i25",
        "i26",
        "sI1_1",
        "sI1_2"
      ]
    },
    {
      "t": "entra",
      "bait": "Dynamic groups work on Entra ID Free.",
      "truth": "Dynamic membership needs Entra ID P1 (or P2).",
      "cue": "'automatically', 'based on department/attribute'.",
      "qs": [
        "i01",
        "i03"
      ]
    },
    {
      "t": "entra",
      "bait": "A Microsoft 365 group can hold devices dynamically.",
      "truth": "Dynamic device rules only work with Security groups.",
      "cue": "'devices', 'device.deviceOSType'.",
      "qs": [
        "i03"
      ]
    },
    {
      "t": "entra",
      "bait": "You can add one extra person manually to a dynamic group.",
      "truth": "Dynamic groups reject manual members. Change the rule or switch to Assigned.",
      "cue": "'add manually', 'one exception'.",
      "qs": [
        "i48"
      ]
    },
    {
      "t": "entra",
      "bait": "License assignment failed because the user isn't in a group.",
      "truth": "The classic cause is a missing Usage location. It's required before any license is assigned.",
      "cue": "'assignment fails for one user'.",
      "qs": [
        "i02"
      ]
    },
    {
      "t": "entra",
      "bait": "Group-based licensing is free.",
      "truth": "It needs P1 (or a qualifying M365/O365 plan). If there aren't enough licenses, the group's Licenses blade shows errors for the remaining users.",
      "cue": "'assign automatically via group'.",
      "qs": [
        "i51",
        "i53"
      ]
    },
    {
      "t": "entra",
      "bait": "To remove one app from a license you need a different SKU.",
      "truth": "Disable the individual service plan in the license assignment.",
      "cue": "'without service X'.",
      "qs": [
        "i52"
      ]
    },
    {
      "t": "entra",
      "bait": "SSPR (reset) is included in Entra ID Free.",
      "truth": "Cloud-only reset needs M365 Business Standard+ or P1/P2. On-prem writeback needs P1/P2 or M365 Business Premium. Business Standard is NOT enough for writeback.",
      "cue": "'synced users', 'writeback', 'Free tenant'.",
      "qs": [
        "i05",
        "i06",
        "i42"
      ]
    },
    {
      "t": "entra",
      "bait": "SSPR 'Selected' lets you pick several groups, or nested groups don't count.",
      "truth": "The admin center takes one group, and nested members are included. Admins are always enabled for SSPR and must use two methods.",
      "cue": "'pilot group'.",
      "qs": [
        "i04"
      ]
    },
    {
      "t": "entra",
      "bait": "Every deleted security group must be recreated.",
      "truth": "Deleted users, Microsoft 365 groups and eligible cloud security groups in public-cloud tenants can be restored for 30 days.",
      "cue": "'deleted group by mistake'.",
      "qs": [
        "i07",
        "i50"
      ]
    },
    {
      "t": "entra",
      "bait": "Edit a synced user's name in the Entra portal.",
      "truth": "For synced users, on-prem AD is the source of authority. Change it there.",
      "cue": "'synchronized from on-premises'.",
      "qs": [
        "i09"
      ]
    },
    {
      "t": "entra",
      "bait": "Bulk create is for guests.",
      "truth": "Bulk create = member users. Bulk invite = B2B guests.",
      "cue": "'CSV', 'external', '500 users'.",
      "qs": [
        "i10",
        "i46"
      ]
    },
    {
      "t": "entra",
      "bait": "Use a management group or Azure RBAC to scope helpdesk password resets to one office.",
      "truth": "Administrative units scope Entra directory roles. Management groups and RBAC are for Azure resources.",
      "cue": "'only users in office X', 'helpdesk'.",
      "qs": [
        "i11"
      ]
    },
    {
      "t": "entra",
      "bait": "By default only admins can invite guests.",
      "truth": "Default: anyone in the org, including guests, can invite. Restrict it, or set allowed/denied domains, in External collaboration settings.",
      "cue": "'only partners from domain X'.",
      "qs": [
        "i12",
        "i54"
      ]
    },
    {
      "t": "entra",
      "bait": "A guest who changed email must be deleted and re-invited.",
      "truth": "Reset redemption status. It keeps the object ID, groups, and role assignments.",
      "cue": "'lost access to email', 'keep permissions'.",
      "qs": [
        "i55"
      ]
    },
    {
      "t": "entra",
      "bait": "Global Administrator automatically has Azure subscription access.",
      "truth": "Entra roles ≠ Azure RBAC. A GA must elevate access (User Access Administrator at root '/') first.",
      "cue": "'Global Admin can't see subscriptions'.",
      "qs": [
        "i22"
      ]
    },
    {
      "t": "entra",
      "bait": "Need shared mailbox/Teams → Security group.",
      "truth": "Collaboration resources (mailbox, SharePoint, Teams) come with Microsoft 365 groups.",
      "cue": "'mailbox', 'Teams', 'SharePoint'.",
      "qs": [
        "i47"
      ]
    },
    {
      "t": "rbac",
      "bait": "Contributor can grant Reader to a colleague.",
      "truth": "Contributor excludes Microsoft.Authorization write. Assigning roles needs Owner, User Access Administrator, or Role Based Access Control Administrator.",
      "cue": "'grant access', 'assign a role'.",
      "qs": [
        "i13",
        "x02"
      ]
    },
    {
      "t": "rbac",
      "bait": "User Access Administrator is least privilege for delegating one role.",
      "truth": "RBAC Administrator with a condition (only role X, only principal type Y) is the least-privilege answer. UAA could assign Owner.",
      "cue": "'only assign role X', 'nothing else'.",
      "qs": [
        "i14"
      ]
    },
    {
      "t": "rbac",
      "bait": "The most restrictive role wins when roles overlap.",
      "truth": "RBAC is additive: the union of all assignments, including inherited ones. Only deny assignments subtract.",
      "cue": "'Reader at subscription and Contributor at RG'.",
      "qs": [
        "i15",
        "i41"
      ]
    },
    {
      "t": "rbac",
      "bait": "NotActions is a deny.",
      "truth": "NotActions only subtracts from that role's own Actions. Another role can still grant the action.",
      "cue": "JSON with NotActions plus a second role.",
      "qs": [
        "i17"
      ]
    },
    {
      "t": "rbac",
      "bait": "Owner of a storage account can read blobs with Entra auth.",
      "truth": "Data plane needs DataActions roles (Storage Blob Data Reader/Contributor/Owner). Owner only gets data access indirectly via keys.",
      "cue": "'Microsoft Entra user account' auth, 'AzCopy login 403'.",
      "qs": [
        "i16",
        "s52"
      ]
    },
    {
      "t": "rbac",
      "bait": "Virtual Machine Contributor lets users sign in to the VM.",
      "truth": "VM Contributor manages the VM resource only. OS sign-in needs Virtual Machine Administrator Login (sudo/admin) or User Login.",
      "cue": "'sign in with Entra credentials', 'sudo'.",
      "qs": [
        "i20"
      ]
    },
    {
      "t": "rbac",
      "bait": "VM Contributor can create VMs and also grant access.",
      "truth": "It can't assign roles. That's exactly why it's the answer when 'must not grant access'.",
      "cue": "'must not be able to grant access'.",
      "qs": [
        "sI2_2",
        "sI2_1",
        "sI2_3"
      ]
    },
    {
      "t": "rbac",
      "bait": "Custom role scope is set at assignment time only.",
      "truth": "AssignableScopes in the definition limits where it can be assigned. Only one management group is allowed, and no DataActions at MG scope.",
      "cue": "'usable in two subscriptions'.",
      "qs": [
        "i23"
      ]
    },
    {
      "t": "rbac",
      "bait": "System-assigned identity can be shared by several VMs.",
      "truth": "System-assigned = one resource, deleted with it. User-assigned = standalone, shareable, one role assignment for many resources.",
      "cue": "'deleted with the app' vs 'five VMs same identity'.",
      "qs": [
        "i18",
        "i19"
      ]
    },
    {
      "t": "rbac",
      "bait": "Use Entra 'Assigned roles' to see Azure permissions.",
      "truth": "Use IAM → Check access at the scope. It shows direct, group, and inherited Azure role assignments.",
      "cue": "'including inherited'.",
      "qs": [
        "i21"
      ]
    },
    {
      "t": "rbac",
      "bait": "Restricting by blob tags needs a custom role.",
      "truth": "Use an ABAC condition on the role assignment (for example blob index tag Project = Alpha).",
      "cue": "'only blobs tagged…'.",
      "qs": [
        "i45"
      ]
    },
    {
      "t": "governance",
      "bait": "Tags on a resource group flow down to its resources.",
      "truth": "Tags are never inherited. Use the policy 'Inherit a tag from the resource group' (Modify) plus a remediation task.",
      "cue": "'resources should get the RG's tag'.",
      "qs": [
        "i24",
        "sI1_3",
        "k1_5"
      ]
    },
    {
      "t": "governance",
      "bait": "A Deny policy deletes or fixes existing non-compliant resources.",
      "truth": "Deny only blocks create/update. Existing resources just show as non-compliant.",
      "cue": "'already has 10 VMs in…'.",
      "qs": [
        "i25",
        "sI1_1"
      ]
    },
    {
      "t": "governance",
      "bait": "DeployIfNotExists fixes old resources automatically within 24h.",
      "truth": "Existing resources need a remediation task. Modify/DINE assignments need a managed identity.",
      "cue": "'existing resources still missing…'.",
      "qs": [
        "i26",
        "x01"
      ]
    },
    {
      "t": "governance",
      "bait": "'Allowed locations' also controls where resource groups go.",
      "truth": "'Allowed locations for resource groups' is a separate built-in policy.",
      "cue": "'resource groups must be in…'.",
      "qs": [
        "i27"
      ]
    },
    {
      "t": "governance",
      "bait": "A ReadOnly lock only blocks deletes and edits of properties.",
      "truth": "ReadOnly blocks every POST/action too: storage listKeys (portal key auth breaks), VM start/stop, App Service plan scaling, adding resources to the RG.",
      "cue": "'ReadOnly lock' + 'can't open container' / 'can't start VM'.",
      "qs": [
        "i28",
        "i30"
      ]
    },
    {
      "t": "governance",
      "bait": "Owners bypass locks.",
      "truth": "Locks apply to everyone. Remove the lock (needs Microsoft.Authorization/locks/*), act, then reapply.",
      "cue": "'Owner can't delete'.",
      "qs": [
        "i29"
      ]
    },
    {
      "t": "governance",
      "bait": "Never delete, but allow modify → ReadOnly.",
      "truth": "CanNotDelete allows modify and blocks delete.",
      "cue": "'must remain modifiable'.",
      "qs": [
        "i43"
      ]
    },
    {
      "t": "governance",
      "bait": "A ReadOnly lock stops data writes made with a SAS.",
      "truth": "Locks act on the control plane only. Data plane operations with SAS/keys still work. Use immutability (WORM) for data.",
      "cue": "'nobody can delete blobs'.",
      "qs": [
        "i30",
        "sS1_3"
      ]
    },
    {
      "t": "governance",
      "bait": "Management groups can be nested without limit.",
      "truth": "6 levels below the root. Each subscription or MG has exactly one parent. MGs don't contain resource groups.",
      "cue": "'how many levels', 'two MGs'.",
      "qs": [
        "i32",
        "i66"
      ]
    },
    {
      "t": "governance",
      "bait": "New subscriptions can't be placed automatically.",
      "truth": "Hierarchy settings → default management group for new subscriptions.",
      "cue": "'new subscriptions must land in…'.",
      "qs": [
        "i65"
      ]
    },
    {
      "t": "governance",
      "bait": "Moving a resource to an RG in another region moves the resource.",
      "truth": "Resources keep their region. The resource ID changes, and source and target RGs are locked for writes during the move.",
      "cue": "'move to RG located in North Europe'.",
      "qs": [
        "i33",
        "i60",
        "sC2_1"
      ]
    },
    {
      "t": "governance",
      "bait": "Resource groups can be renamed, or deleting one keeps out-of-region resources.",
      "truth": "RG names are immutable. Deleting an RG deletes everything in it, regardless of region.",
      "cue": "'rename RG', 'delete RG with resources in other regions'.",
      "qs": [
        "i58",
        "i59"
      ]
    },
    {
      "t": "governance",
      "bait": "Budgets stop resources when exceeded.",
      "truth": "Budgets only alert (actual or forecast). An action group can trigger automation that stops resources.",
      "cue": "'shut down VMs at 100%'.",
      "qs": [
        "i34"
      ]
    },
    {
      "t": "governance",
      "bait": "Changing a subscription's tenant keeps role assignments.",
      "truth": "All RBAC assignments (and managed identity links) are deleted and must be recreated.",
      "cue": "'transfer to another directory'.",
      "qs": [
        "i36"
      ]
    },
    {
      "t": "governance",
      "bait": "MissingSubscriptionRegistration = quota problem.",
      "truth": "Register the resource provider. A quota problem shows as a vCPU/family limit and needs a quota increase.",
      "cue": "Error text in the question.",
      "qs": [
        "i61",
        "i62"
      ]
    },
    {
      "t": "governance",
      "bait": "Excluding resources for a temporary waiver = delete the assignment or set it to Disabled.",
      "truth": "Use a policy exemption (Waiver or Mitigated) with an expiry date.",
      "cue": "'temporary', 'approved waiver'.",
      "qs": [
        "i37"
      ]
    },
    {
      "t": "governance",
      "bait": "Contributor is needed to manage tags.",
      "truth": "Tag Contributor manages tags without access to the resources.",
      "cue": "'only tags'.",
      "qs": [
        "i56"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Rotating the key is the clean way to revoke one auditor's SAS.",
      "truth": "Rotation breaks every app using that key. Tie a service SAS to a stored access policy, and delete or modify the policy.",
      "cue": "'without affecting other applications'.",
      "qs": [
        "s01"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Stored access policies work with account SAS or user delegation SAS.",
      "truth": "Only service SAS. Max 5 per container/share/queue/table. Changes apply within about 30 seconds. A field can't be set both in the SAS and in the policy.",
      "cue": "'account SAS + policy'.",
      "qs": [
        "s04",
        "s41",
        "s42"
      ]
    },
    {
      "t": "stg-access",
      "bait": "A user delegation key can authorize a SAS for 30 days.",
      "truth": "User delegation keys are valid for up to seven days. REST version 2025-07-05 added support for Files, Queues and Tables alongside Blob and Data Lake.",
      "cue": "'not signed with account keys', 'most secure SAS'.",
      "qs": [
        "s02",
        "s38"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Disabling shared key access breaks all SAS tokens.",
      "truth": "It breaks key-signed SAS (service/account). User delegation SAS and Entra auth keep working.",
      "cue": "'Allow storage account key access = disabled'.",
      "qs": [
        "s03"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Reader can see the storage keys.",
      "truth": "Listing keys is an action (listKeys). Reader and Data Access or Contributor can. Anyone with keys has full data access.",
      "cue": "'read-only but list keys'.",
      "qs": [
        "s43"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Storage firewall IP rules accept your on-prem 10.x range.",
      "truth": "IP rules accept public IPs only. For private connectivity from on-prem, use a private endpoint.",
      "cue": "'add 10.20.0.0/16 to firewall'.",
      "qs": [
        "s08"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Adding the subnet to the storage firewall is enough.",
      "truth": "The subnet needs the Microsoft.Storage service endpoint, otherwise the traffic arrives from a public IP and gets a 403.",
      "cue": "'still get 403 from Subnet1'.",
      "qs": [
        "s06"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Service endpoints let on-premises reach storage privately.",
      "truth": "Service endpoints only work from the subnet. On-prem over VPN/ER needs a private endpoint plus DNS forwarding to the privatelink zone.",
      "cue": "'from on-premises', 'private IP only'.",
      "qs": [
        "s07",
        "k1_2"
      ]
    },
    {
      "t": "stg-access",
      "bait": "After creating a private endpoint, connections just work.",
      "truth": "Without the privatelink.blob.core.windows.net zone linked to the VNet, names resolve to the public IP and public access 'Disabled' rejects them.",
      "cue": "'still resolves to public IP'.",
      "qs": [
        "s39"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Azure Files RBAC alone controls folder permissions.",
      "truth": "Share level = RBAC (SMB Share Reader / Contributor / Elevated Contributor). Folder/file level = NTFS ACLs. You need both. Changing ACLs needs Elevated Contributor.",
      "cue": "'only group X can modify files'.",
      "qs": [
        "s09",
        "k3_3"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Entra-joined laptops need a line of sight to domain controllers for Azure Files.",
      "truth": "Microsoft Entra Kerberos serves hybrid identities without a DC line of sight. Only one identity source per account.",
      "cue": "'Entra-joined', 'no DC connectivity'.",
      "qs": [
        "s11",
        "k3_2"
      ]
    },
    {
      "t": "stg-access",
      "bait": "SMB failing from home = wrong permissions.",
      "truth": "TCP 445 outbound is commonly blocked by ISPs. Use P2S VPN or another path.",
      "cue": "'works in office, not from home'.",
      "qs": [
        "s10"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "GZRS supports the Archive tier.",
      "truth": "Archive works only on LRS, GRS, and RA-GRS. Zone-redundant options (ZRS, GZRS, RA-GZRS) have no archive.",
      "cue": "'archive' + 'zone'.",
      "qs": [
        "s14",
        "x10",
        "k1_3"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "GRS lets apps read the secondary any time.",
      "truth": "Only RA-GRS / RA-GZRS give read access to the -secondary endpoint. Plain GRS secondary is readable only after failover.",
      "cue": "'read from secondary at any time'.",
      "qs": [
        "s13",
        "s37"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "Premium accounts can be geo-redundant.",
      "truth": "Premium supports LRS/ZRS only. NFS file shares need FileStorage. Low-latency blobs need BlockBlobStorage.",
      "cue": "'premium' + 'region outage'.",
      "qs": [
        "s15",
        "s46"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "After failover the account stays GRS.",
      "truth": "After an unplanned customer-managed failover, the account is LRS in the new primary. Check Last Sync Time for possible data loss.",
      "cue": "'after failover', 'how much data lost'.",
      "qs": [
        "s21",
        "s22"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "Object replication needs versioning on the source only, or change feed on both.",
      "truth": "Versioning on BOTH, change feed on the SOURCE only. Block blobs only. No archive, no hierarchical namespace. Max 2 destination accounts per source.",
      "cue": "'object replication prerequisites'.",
      "qs": [
        "s16",
        "s49"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "You can write to the destination container of object replication.",
      "truth": "The destination is read-only (writes return 409) while the policy exists. Existing blobs replicate only if the rule says so.",
      "cue": "'upload to destination fails'.",
      "qs": [
        "s17",
        "s48"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "Object replication = GRS.",
      "truth": "GRS replicates the whole account to the paired region automatically. Object replication is rule-based, per container, to any account/region.",
      "cue": "'selected containers to another account'.",
      "qs": [
        "s16"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "CMK just needs a key in Key Vault.",
      "truth": "The vault needs soft delete AND purge protection, and the storage account's managed identity needs key permissions.",
      "cue": "'customer-managed keys'.",
      "qs": [
        "s18"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "Double encryption can be turned on later.",
      "truth": "Infrastructure encryption only at account creation. Encryption at rest (Microsoft-managed keys) is always on. Encryption scopes give per-container keys.",
      "cue": "'double encryption', 'different key per department'.",
      "qs": [
        "s19",
        "s50",
        "s51"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "AzCopy with azcopy login works for any Owner.",
      "truth": "Entra auth needs a data role (Storage Blob Data Contributor). Use azcopy sync --delete-destination to mirror deletions.",
      "cue": "'403 after azcopy login', 'mirror'.",
      "qs": [
        "s52",
        "s53",
        "s20"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Lifecycle management can bring archived blobs back to hot.",
      "truth": "Lifecycle can't rehydrate. Use Set Blob Tier or Copy Blob. High priority is usually under 1 h for blobs under 10 GB, standard is up to 15 h.",
      "cue": "'archive' + 'readable within 1 hour'.",
      "qs": [
        "s24"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Moving data out of Cool after 10 days is free.",
      "truth": "Minimums: Cool 30 d, Cold 90 d, Archive 180 d. Early moves or deletes are charged pro-rata for the remainder.",
      "cue": "'after N days'.",
      "qs": [
        "s25"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Account default tier can be Archive.",
      "truth": "The default is Hot, Cool, or Cold only. Archive is set per blob.",
      "cue": "'default access tier'.",
      "qs": [
        "s35"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Blob soft delete covers a deleted container.",
      "truth": "Container deletion needs container soft delete enabled beforehand.",
      "cue": "'deleted the whole container'.",
      "qs": [
        "s26",
        "s59"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Soft delete protects overwrites best.",
      "truth": "Overwrite protection with automatic history = versioning. Undelete = soft delete. Point-in-time restore needs versioning + change feed + soft delete.",
      "cue": "'overwrite frequently', 'state 3 days ago'.",
      "qs": [
        "s27",
        "s28",
        "s62"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Soft delete or a CanNotDelete lock gives WORM protection.",
      "truth": "Only a (locked) time-based immutability policy prevents modify/delete for everyone.",
      "cue": "'nobody, including administrators'.",
      "qs": [
        "sS1_1",
        "sS1_2",
        "sS1_3"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Setting the container to 'Blob' access makes it public.",
      "truth": "Only if the account-level 'Allow Blob anonymous access' is enabled (it's off by default). 'Container' level = list + read, 'Blob' = read only.",
      "cue": "'anonymous requests still fail'.",
      "qs": [
        "s29",
        "s57"
      ]
    },
    {
      "t": "stg-data",
      "bait": "prefixMatch 'logs/' matches a logs folder in every container.",
      "truth": "prefixMatch starts with the container name. 'logs/' = the container named logs.",
      "cue": "Lifecycle JSON with prefixMatch.",
      "qs": [
        "s32",
        "s36"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Lifecycle rules act immediately.",
      "truth": "A changed policy can take up to 24 h to take effect, then runs about daily. 'Last accessed' conditions need access time tracking enabled.",
      "cue": "'how soon', 'last read'.",
      "qs": [
        "s33",
        "s34"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Azure Files soft delete recovers individual deleted files.",
      "truth": "Files soft delete works at the share level. Single files come back from share snapshots (or Azure Backup). Max 200 snapshots per share.",
      "cue": "'deleted a file' vs 'deleted the share'.",
      "qs": [
        "s30",
        "s31",
        "s60"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Scheduled share snapshots need a Logic App.",
      "truth": "Azure Backup for Azure Files (Recovery Services vault) schedules and retains snapshots.",
      "cue": "'daily snapshots, minimal effort'.",
      "qs": [
        "s61"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Versioning costs nothing extra.",
      "truth": "Every version is billed. Use lifecycle rules to delete or tier old versions.",
      "cue": "'costs rising with versioning'.",
      "qs": [
        "s63"
      ]
    },
    {
      "t": "arm",
      "bait": "Incremental mode removes resources not in the template.",
      "truth": "Incremental (default) leaves them. Complete deletes them, and exists only at RG scope.",
      "cue": "'remove resources not in template'.",
      "qs": [
        "c01"
      ]
    },
    {
      "t": "arm",
      "bait": "Create resource groups with az deployment group create.",
      "truth": "RGs are subscription-level: az deployment sub create (targetScope = 'subscription'), which needs --location.",
      "cue": "'template creates resource groups'.",
      "qs": [
        "c02",
        "c63"
      ]
    },
    {
      "t": "arm",
      "bait": "build and decompile are interchangeable.",
      "truth": "decompile: JSON → Bicep. build: Bicep → JSON.",
      "cue": "'maintain in Bicep' vs 'tool accepts only JSON'.",
      "qs": [
        "c03",
        "c65"
      ]
    },
    {
      "t": "arm",
      "bait": "validate shows what will change.",
      "truth": "what-if previews create/modify/delete. validate only checks the template is accepted.",
      "cue": "'preview changes'.",
      "qs": [
        "c04"
      ]
    },
    {
      "t": "arm",
      "bait": "Owner is enough to use Key Vault secrets in a parameter file.",
      "truth": "The vault must enable 'Azure Resource Manager for template deployment' (enabledForTemplateDeployment).",
      "cue": "'Key Vault reference fails'.",
      "qs": [
        "c05"
      ]
    },
    {
      "t": "arm",
      "bait": "Exported RG templates are reusable as-is.",
      "truth": "They're hard-coded and may skip types. Deployment history holds the exact template and parameters used.",
      "cue": "'exact template used last week'.",
      "qs": [
        "c07",
        "c64"
      ]
    },
    {
      "t": "arm",
      "bait": "uniqueString() is random each deployment.",
      "truth": "It's deterministic (a hash of its inputs). newGuid() is only allowed as a parameter default.",
      "cue": "'unique per resource group'.",
      "qs": [
        "c08"
      ]
    },
    {
      "t": "arm",
      "bait": "Bicep always needs dependsOn.",
      "truth": "A symbolic reference (subnet.id) creates an implicit dependency. ARM JSON needs dependsOn with resourceId() (or reference()).",
      "cue": "'VM created before NIC'.",
      "qs": [
        "c09",
        "c58"
      ]
    },
    {
      "t": "arm",
      "bait": "To allow a new SKU, change the defaultValue.",
      "truth": "Add it to allowedValues. Values outside the list fail validation.",
      "cue": "'deployers must also be able to choose…'.",
      "qs": [
        "c06",
        "c56"
      ]
    },
    {
      "t": "arm",
      "bait": "Loops in ARM use 'count' under properties.",
      "truth": "ARM JSON uses copy {name, count} with copyIndex(). Bicep uses [for x in list: {…}]. Conditions: Bicep 'if (…)', ARM 'condition'.",
      "cue": "'deploy three accounts'.",
      "qs": [
        "c57",
        "c60",
        "c61"
      ]
    },
    {
      "t": "arm",
      "bait": "To reference an existing VNet in Bicep, redeclare it.",
      "truth": "Use the existing keyword. It references without redeploying.",
      "cue": "'not managed by this file'.",
      "qs": [
        "c62"
      ]
    },
    {
      "t": "vm",
      "bait": "An availability set gives 99.99%.",
      "truth": "Zones: 99.99%. Availability set: 99.95%. A single VM with premium disks on ALL disks: 99.9%.",
      "cue": "SLA numbers.",
      "qs": [
        "c11",
        "c16",
        "x04"
      ]
    },
    {
      "t": "vm",
      "bait": "You can add an existing VM to an availability set.",
      "truth": "Only at creation. Recreate the VM from its disks. Sets and zones are mutually exclusive.",
      "cue": "'existing VM' + 'availability set'.",
      "qs": [
        "c12",
        "c26"
      ]
    },
    {
      "t": "vm",
      "bait": "With 5 update domains, 12 VMs means 12/5 down… or all of them.",
      "truth": "VMs spread across UDs (3,3,2,2,2), and one UD reboots at a time, so the max down is 3.",
      "cue": "FD/UD arithmetic.",
      "qs": [
        "c13"
      ]
    },
    {
      "t": "vm",
      "bait": "A size missing from the list means it's unsupported.",
      "truth": "Deallocate (in an availability set: deallocate ALL VMs) to see sizes on other clusters. A quota error needs a regional family vCPU increase.",
      "cue": "'size not available'.",
      "qs": [
        "c14",
        "c70",
        "i62"
      ]
    },
    {
      "t": "vm",
      "bait": "The D: drive survives maintenance.",
      "truth": "The temp disk is lost on deallocate, redeploy, host move, or failure.",
      "cue": "'D: drive', 'files gone'.",
      "qs": [
        "c15"
      ]
    },
    {
      "t": "vm",
      "bait": "Managed disks can shrink. Premium SSD v2/Ultra can be OS disks.",
      "truth": "Disks only grow. Ultra and Premium SSD v2 are data disks only.",
      "cue": "'reduce disk size', 'OS disk on Ultra'.",
      "qs": [
        "c17",
        "c18"
      ]
    },
    {
      "t": "vm",
      "bait": "ReadWrite caching is best for SQL logs.",
      "truth": "Logs: None. Data files: ReadOnly. ReadWrite is typically for the OS disk.",
      "cue": "'write-heavy', 'transaction logs'.",
      "qs": [
        "c25"
      ]
    },
    {
      "t": "vm",
      "bait": "Encryption at host can be enabled on a running VM, or on top of ADE.",
      "truth": "Register the EncryptionAtHost feature, check the size supports it, deallocate the VM. Never on VMs that ever had ADE.",
      "cue": "'enable encryption at host'.",
      "qs": [
        "c19",
        "c68",
        "c69"
      ]
    },
    {
      "t": "vm",
      "bait": "SSE with CMK encrypts the temp disk and cache.",
      "truth": "Only encryption at host covers the temp disk and caches end-to-end without guest CPU. ADE runs inside the guest.",
      "cue": "'temporary disk and caches'.",
      "qs": [
        "c20"
      ]
    },
    {
      "t": "vm",
      "bait": "A VM can move subscriptions without its VNet.",
      "truth": "Dependent resources (NIC↔VNet) must move together. The region never changes with an RG/subscription move.",
      "cue": "'VNet stays in Sub1'.",
      "qs": [
        "c21"
      ]
    },
    {
      "t": "vm",
      "bait": "Move to another region = move to an RG in that region.",
      "truth": "Use Azure Resource Mover or ASR replication + failover.",
      "cue": "'West Europe to North Europe'.",
      "qs": [
        "c22",
        "sC2_1",
        "sC2_2",
        "sC2_3"
      ]
    },
    {
      "t": "vm",
      "bait": "Shut down from inside the OS = no compute cost.",
      "truth": "Only 'Stopped (deallocated)' stops compute billing.",
      "cue": "'Stopped' vs 'Stopped (deallocated)'.",
      "qs": [
        "c23"
      ]
    },
    {
      "t": "vm",
      "bait": "Use cloud-init for Windows scripts.",
      "truth": "Custom Script Extension for post-deployment scripts. cloud-init is Linux first boot.",
      "cue": "'PowerShell on 20 Windows VMs'.",
      "qs": [
        "c24"
      ]
    },
    {
      "t": "vm",
      "bait": "Interruptible work on reserved instances is cheapest.",
      "truth": "Spot VMs for interruptible work. Azure Hybrid Benefit for existing licenses. B-series for low average CPU. E-series for memory-heavy.",
      "cue": "'can be interrupted', 'existing licenses', 'memory ratio'.",
      "qs": [
        "c66",
        "c67",
        "c71",
        "c72"
      ]
    },
    {
      "t": "vmss",
      "bait": "A scale-out rule alone scales back in automatically.",
      "truth": "Without a scale-in rule it stays high. Always pair the rules.",
      "cue": "'only a scale-out rule'.",
      "qs": [
        "c27"
      ]
    },
    {
      "t": "vmss",
      "bait": "Any scale-in rule match triggers scale-in.",
      "truth": "Scale out on ANY rule. Scale in only when ALL scale-in rules match.",
      "cue": "'two scale-in rules'.",
      "qs": [
        "c28"
      ]
    },
    {
      "t": "vmss",
      "bait": "Instance protection decides which VM is removed.",
      "truth": "Scale-in policy (Default/NewestVM/OldestVM) chooses the instance. Instance protection exempts specific instances.",
      "cue": "'oldest first' vs 'this instance must stay'.",
      "qs": [
        "c29",
        "c30"
      ]
    },
    {
      "t": "vmss",
      "bait": "Automatic upgrade policy updates in batches.",
      "truth": "Rolling mode upgrades batches and evaluates their health between batches. Automatic mode provides no ordering guarantee and can take all instances down together. Manual mode requires an explicit instance upgrade.",
      "cue": "'in batches while staying healthy'.",
      "qs": [
        "c31"
      ]
    },
    {
      "t": "vmss",
      "bait": "Uniform mode mixes sizes and Spot.",
      "truth": "Flexible mode supports mixed sizes and Spot/regular VMs.",
      "cue": "'mix VM sizes'.",
      "qs": [
        "c32"
      ]
    },
    {
      "t": "containers",
      "bait": "Standard ACR supports geo-replication or private endpoints.",
      "truth": "Premium only (also CMK). SKU changes have no downtime.",
      "cue": "'multiple regions', 'private endpoint'.",
      "qs": [
        "c33",
        "k2_3"
      ]
    },
    {
      "t": "containers",
      "bait": "Enable the ACR admin user for ACI pulls.",
      "truth": "For managed identity image pulls, use AcrPull in registry RBAC mode or Container Registry Repository Reader in repository ABAC mode.",
      "cue": "'without storing credentials'.",
      "qs": [
        "c34"
      ]
    },
    {
      "t": "containers",
      "bait": "ACI restart policy Always is fine for a nightly job.",
      "truth": "Always (the default) restarts forever. Use OnFailure or Never for run-once jobs.",
      "cue": "'runs once', 'not restart on success'.",
      "qs": [
        "c35",
        "k2_4"
      ]
    },
    {
      "t": "containers",
      "bait": "ACI autoscales, or its resources can be resized live.",
      "truth": "No autoscale. CPU/memory are fixed at creation, so recreate the group to resize.",
      "cue": "'needs more memory', 'scale on load'.",
      "qs": [
        "c36"
      ]
    },
    {
      "t": "containers",
      "bait": "Scale to zero on queue length → ACI or App Service.",
      "truth": "Container Apps (KEDA rule, minReplicas 0).",
      "cue": "'cost nothing when idle', 'queue length'.",
      "qs": [
        "c37",
        "k2_5"
      ]
    },
    {
      "t": "containers",
      "bait": "Default Container Apps max is unlimited.",
      "truth": "Defaults: min 0, max 10, HTTP 10 concurrent requests per replica. ceil(load/10). Set minReplicas ≥ 1 to avoid cold starts.",
      "cue": "Replica math, 'first request slow'.",
      "qs": [
        "c38",
        "c39"
      ]
    },
    {
      "t": "containers",
      "bait": "Traffic splitting needs two apps.",
      "truth": "Multiple revision mode with weighted traffic. Internal ingress keeps the app inside the environment.",
      "cue": "'20% to new version', 'only reachable by other apps'.",
      "qs": [
        "c40",
        "c73"
      ]
    },
    {
      "t": "containers",
      "bait": "Windows supports multi-container ACI groups.",
      "truth": "Multi-container groups are Linux only.",
      "cue": "'sidecar on Windows'.",
      "qs": [
        "c41"
      ]
    },
    {
      "t": "containers",
      "bait": "You need Docker locally to build images for ACR.",
      "truth": "az acr build builds in the cloud (ACR Tasks).",
      "cue": "'machine without Docker'.",
      "qs": [
        "c42"
      ]
    },
    {
      "t": "appservice",
      "bait": "Basic supports slots or autoscale.",
      "truth": "Slots and autoscale start at Standard (5 slots). Premium has 20. Basic = manual scale out to 3.",
      "cue": "'staging slot', 'automatically add instances'.",
      "qs": [
        "c43",
        "k2_1",
        "sC1_1",
        "sC1_2",
        "sC1_3"
      ]
    },
    {
      "t": "appservice",
      "bait": "Free tier can bind a custom domain with TLS.",
      "truth": "Free: no custom domains. Shared: domain without TLS binding. Basic+: TLS bindings and managed certificates.",
      "cue": "'F1' + 'custom domain SSL'.",
      "qs": [
        "c44"
      ]
    },
    {
      "t": "appservice",
      "bait": "The free managed certificate covers *.contoso.com.",
      "truth": "No wildcard and not exportable. Use an App Service certificate, your own certificate, or Key Vault import.",
      "cue": "'wildcard'.",
      "qs": [
        "c47",
        "c81"
      ]
    },
    {
      "t": "appservice",
      "bait": "Root domain → CNAME.",
      "truth": "Use CNAME for a subdomain and A for the apex. Publish the verification ID in TXT asuid.www for www, or asuid for the apex. The TXT record also helps prevent subdomain takeover.",
      "cue": "'contoso.com' vs 'www', 'validation fails'.",
      "qs": [
        "c45",
        "c46",
        "c82"
      ]
    },
    {
      "t": "appservice",
      "bait": "Connection strings never swap.",
      "truth": "Non-sticky app settings and connection strings DO swap. Mark them 'Deployment slot setting' to keep them with the slot.",
      "cue": "'staging uses test DB'.",
      "qs": [
        "c48",
        "k2_2"
      ]
    },
    {
      "t": "appservice",
      "bait": "Custom domains, scale, and identities move during swap.",
      "truth": "Not swapped: domains, TLS bindings, scale, managed identities, IP restrictions, Always On, VNet integration. Swapped: non-sticky settings, handler mappings.",
      "cue": "'which settings swap'.",
      "qs": [
        "c49",
        "x05"
      ]
    },
    {
      "t": "appservice",
      "bait": "Auto swap works everywhere.",
      "truth": "Not on Linux or Web App for Containers.",
      "cue": "'auto swap unavailable'.",
      "qs": [
        "c54"
      ]
    },
    {
      "t": "appservice",
      "bait": "VNet integration makes the app private.",
      "truth": "VNet integration = OUTBOUND. Private endpoint = INBOUND private access (plus disable public access).",
      "cue": "'app must call VM' vs 'reachable only privately'.",
      "qs": [
        "c50",
        "c51"
      ]
    },
    {
      "t": "appservice",
      "bait": "Any subnet works for VNet integration.",
      "truth": "An empty, dedicated subnet delegated to Microsoft.Web/serverFarms.",
      "cue": "'subnet requirements'.",
      "qs": [
        "c85"
      ]
    },
    {
      "t": "appservice",
      "bait": "Restrict to Front Door with an IP list.",
      "truth": "Access restrictions with service tag AzureFrontDoor.Backend plus the X-Azure-FDID header.",
      "cue": "'only via Front Door'.",
      "qs": [
        "c86"
      ]
    },
    {
      "t": "appservice",
      "bait": "Backups need a storage account in every case.",
      "truth": "Automatic App Service backups cover app files and configuration. Custom backups target your storage account and can be downloaded. For a new backup configuration, use the database service’s own backup and restore capabilities for linked databases.",
      "cue": "'include database', 'downloadable', 'test restore'.",
      "qs": [
        "c52",
        "c83",
        "c84"
      ]
    },
    {
      "t": "appservice",
      "bait": "Scale out fixes per-instance memory pressure.",
      "truth": "Scale up = bigger instances. Scale out = more instances. All apps in a plan run on all instances.",
      "cue": "'runs out of memory on each instance'.",
      "qs": [
        "c53",
        "c76"
      ]
    },
    {
      "t": "appservice",
      "bait": "Linux apps can share a Windows plan, or apps can move to any plan.",
      "truth": "Plan OS is fixed. Move an app only to a plan in the same RG, region, and OS.",
      "cue": "'deploy Linux app into Windows plan'.",
      "qs": [
        "c74",
        "c75"
      ]
    },
    {
      "t": "vnet",
      "bait": "A /28 gives 14 usable hosts (classic networking).",
      "truth": "Azure reserves 5 per subnet: /28 = 11, /29 = 3, /26 = 59, /25 = 123.",
      "cue": "Subnet math.",
      "qs": [
        "n01",
        "n02"
      ]
    },
    {
      "t": "vnet",
      "bait": "Hub peering makes spokes talk to each other.",
      "truth": "Peering is non-transitive. Use hub NVA/Firewall + UDRs + 'allow forwarded traffic', or direct peering.",
      "cue": "'Spoke A can't reach Spoke B'.",
      "qs": [
        "n03"
      ]
    },
    {
      "t": "vnet",
      "bait": "Overlapping VNets can peer if subnets differ.",
      "truth": "No overlap allowed in address spaces. After changing an address space, sync the peering.",
      "cue": "'10.0.0.0/16 with 10.0.128.0/17'.",
      "qs": [
        "n04",
        "n06"
      ]
    },
    {
      "t": "vnet",
      "bait": "Gateway transit is set on the spoke.",
      "truth": "Hub = 'Allow gateway transit'. Spoke = 'Use remote gateways'.",
      "cue": "'spokes use hub VPN gateway'.",
      "qs": [
        "n05",
        "n43"
      ]
    },
    {
      "t": "vnet",
      "bait": "A UDR to the NVA is enough.",
      "truth": "The NVA NIC also needs IP forwarding (and forwarding in its OS).",
      "cue": "'packets dropped at NVA'.",
      "qs": [
        "n07",
        "n08"
      ]
    },
    {
      "t": "vnet",
      "bait": "The /16 virtual appliance route wins for 10.2.1.5.",
      "truth": "Longest prefix wins (/24 → None = drop). Equal prefix: UDR > BGP > system.",
      "cue": "Two overlapping routes.",
      "qs": [
        "n09"
      ]
    },
    {
      "t": "vnet",
      "bait": "A route table can serve a VNet in another region.",
      "truth": "Same region and subscription as the VNet.",
      "cue": "'West Europe table, North Europe VNet'.",
      "qs": [
        "n16"
      ]
    },
    {
      "t": "vnet",
      "bait": "A Standard public IP is reachable without an NSG.",
      "truth": "Standard is secure by default (inbound blocked) and always static. Basic is retired.",
      "cue": "'no NSG' + 'RDP from internet'.",
      "qs": [
        "n10",
        "n11",
        "n48"
      ]
    },
    {
      "t": "vnet",
      "bait": "VMs in a new VNet get internet by default.",
      "truth": "Associate a NAT gateway with a public IP or public IP prefix. The subnet lacks default outbound access. Its configuration and the network API version used at creation determine the default.",
      "cue": "Private subnet and no configured internet egress.",
      "qs": [
        "n12"
      ]
    },
    {
      "t": "vnet",
      "bait": "Need more IPs → recreate the VNet.",
      "truth": "Add another address space and a new subnet.",
      "cue": "'all subnets full'.",
      "qs": [
        "n46"
      ]
    },
    {
      "t": "vnet",
      "bait": "Azure-provided DNS resolves names across peered VNets.",
      "truth": "Only within one VNet. Use a private DNS zone linked to both VNets.",
      "cue": "'ping by IP works, by name doesn't'.",
      "qs": [
        "n49"
      ]
    },
    {
      "t": "vnet",
      "bait": "Mixing up the Network Watcher tools.",
      "truth": "IP flow verify = which NSG rule allows/denies. Next hop = which route. Connection troubleshoot = one-off end-to-end. Connection monitor = continuous over time.",
      "cue": "'which rule', 'where does it go', 'continuously'.",
      "qs": [
        "n13",
        "n14",
        "n15",
        "m12"
      ]
    },
    {
      "t": "vnet",
      "bait": "Contiguous IPs for partner allow-lists = several public IPs.",
      "truth": "Use a public IP prefix.",
      "cue": "'predictable contiguous range'.",
      "qs": [
        "n47"
      ]
    },
    {
      "t": "nsg",
      "bait": "Allowing on the subnet NSG is enough.",
      "truth": "With NSGs on subnet AND NIC, both must allow. Inbound: subnet → NIC. Outbound: NIC → subnet.",
      "cue": "'NIC NSG has no custom rules'.",
      "qs": [
        "n17",
        "n21"
      ]
    },
    {
      "t": "nsg",
      "bait": "Rules are processed in creation order, or the allow at 200 wins.",
      "truth": "Lowest priority number first (100–4096), and processing stops at the first match.",
      "cue": "Two conflicting rules.",
      "qs": [
        "n18"
      ]
    },
    {
      "t": "nsg",
      "bait": "Default rules allow RDP from the internet.",
      "truth": "Default inbound allows only VirtualNetwork and AzureLoadBalancer. Everything else is denied (65500).",
      "cue": "'default rules'.",
      "qs": [
        "n23"
      ]
    },
    {
      "t": "nsg",
      "bait": "ASGs can span VNets.",
      "truth": "All NICs in an ASG must be in the same VNet. ASG/service tag/CIDR can be a rule source. Route tables can't.",
      "cue": "'NIC in VNet2 to ASG with VNet1 NICs'.",
      "qs": [
        "n19",
        "n20",
        "x06"
      ]
    },
    {
      "t": "nsg",
      "bait": "Effective security rules are on the NSG blade, available any time.",
      "truth": "They're on the NIC, and the VM must be running.",
      "cue": "'combined rules', 'option unavailable'.",
      "qs": [
        "n50",
        "n51"
      ]
    },
    {
      "t": "nsg",
      "bait": "The Bastion subnet can have any name, /27 is fine.",
      "truth": "Exactly AzureBastionSubnet, /26 or larger, plus a Standard static public IP (except Developer and Premium private-only).",
      "cue": "Bastion deployment fails.",
      "qs": [
        "n25",
        "x07"
      ]
    },
    {
      "t": "nsg",
      "bait": "Developer SKU reaches peered spoke VMs, or Basic supports native client.",
      "truth": "Peered VNets: Basic+. Native client, shareable link, IP connect, scaling: Standard+. Session recording and private-only: Premium.",
      "cue": "Bastion feature + 'minimum SKU'.",
      "qs": [
        "n26",
        "n27",
        "n28",
        "k1_1"
      ]
    },
    {
      "t": "nsg",
      "bait": "Enabling a service endpoint restricts access by itself.",
      "truth": "It changes the route and source identity only. The PaaS firewall must allow the subnet. Service endpoint policies limit which storage accounts are reachable.",
      "cue": "'no firewall rules yet', 'only one storage account'.",
      "qs": [
        "n29",
        "n30",
        "n52",
        "n53"
      ]
    },
    {
      "t": "nsg",
      "bait": "NSGs/UDRs always apply to private endpoints.",
      "truth": "Only when private endpoint network policies are enabled on the subnet.",
      "cue": "'NSG doesn't affect private endpoint traffic'.",
      "qs": [
        "n54"
      ]
    },
    {
      "t": "nsg",
      "bait": "Block one VM from another by dropping its route in the subnet.",
      "truth": "Use an NSG deny (NIC inbound on the target, or subnet outbound from the source). A 'None' route affects every VM in the subnet.",
      "cue": "'VM2 can't be reached by VM1 only'.",
      "qs": [
        "sN1_1",
        "sN1_2",
        "sN1_3"
      ]
    },
    {
      "t": "dnslb",
      "bait": "Creating the Azure DNS zone makes it live.",
      "truth": "Delegate: change the NS records at the registrar to Azure's name servers.",
      "cue": "'internet still resolves old records'.",
      "qs": [
        "n31"
      ]
    },
    {
      "t": "dnslb",
      "bait": "CNAME at the apex to Front Door.",
      "truth": "Apex = alias record (A/AAAA alias to Front Door, Traffic Manager, or public IP).",
      "cue": "'contoso.com → Azure resource'.",
      "qs": [
        "n32"
      ]
    },
    {
      "t": "dnslb",
      "bait": "A VNet can auto-register in several private zones.",
      "truth": "One registration-enabled zone link per VNet. Resolution-only links are unlimited (up to the zone limits).",
      "cue": "'enable auto-registration for second zone'.",
      "qs": [
        "n33",
        "n34"
      ]
    },
    {
      "t": "dnslb",
      "bait": "169.254.169.254 is Azure DNS.",
      "truth": "168.63.129.16 = DNS, probes, platform. 169.254.169.254 = Instance Metadata Service.",
      "cue": "IP addresses.",
      "qs": [
        "n35"
      ]
    },
    {
      "t": "dnslb",
      "bait": "Path-based routing/WAF on Azure Load Balancer.",
      "truth": "L7 features (paths, TLS offload, WAF, cookie affinity) = Application Gateway / Front Door. LB = L4 any TCP/UDP.",
      "cue": "'/images/*', 'WAF'.",
      "qs": [
        "n36",
        "n37"
      ]
    },
    {
      "t": "dnslb",
      "bait": "Session persistence default keeps users on one VM.",
      "truth": "Default None (5-tuple). Use Client IP (2-tuple) or Client IP and protocol (3-tuple).",
      "cue": "'same backend VM'.",
      "qs": [
        "n38"
      ]
    },
    {
      "t": "dnslb",
      "bait": "All backends unhealthy = app bug.",
      "truth": "Check probe traffic from 168.63.129.16 (AzureLoadBalancer tag): a custom deny at higher priority blocks it.",
      "cue": "'app works locally'.",
      "qs": [
        "n39"
      ]
    },
    {
      "t": "dnslb",
      "bait": "An LB rule gives RDP to one specific VM.",
      "truth": "Inbound NAT rule maps a frontend port to one VM:port. HA ports (internal Standard) = all ports for NVAs.",
      "cue": "'port 50002 → VM2', 'all ports and protocols'.",
      "qs": [
        "n40",
        "n41"
      ]
    },
    {
      "t": "dnslb",
      "bait": "Standard LB backends get internet automatically.",
      "truth": "Secure by default: add an outbound rule or NAT gateway. A backend can't hairpin to its own ILB frontend.",
      "cue": "'after migrating from Basic', 'calls ILB from backend'.",
      "qs": [
        "n55",
        "n56"
      ]
    },
    {
      "t": "dnslb",
      "bait": "Health probe status shows frontend health.",
      "truth": "Data path availability = frontend/data path. Health probe status = backends.",
      "cue": "LB metrics.",
      "qs": [
        "n42"
      ]
    },
    {
      "t": "monitor",
      "bait": "Resource logs flow to Log Analytics automatically.",
      "truth": "Platform metrics are automatic. Resource logs need a diagnostic setting (up to 5 per resource, several destinations each).",
      "cue": "'nothing in Log Analytics'.",
      "qs": [
        "m01",
        "m15",
        "m38"
      ]
    },
    {
      "t": "monitor",
      "bait": "The activity log keeps a year or more.",
      "truth": "90 days. Route it to Log Analytics/storage for longer retention and KQL.",
      "cue": "'2 years'.",
      "qs": [
        "m02",
        "m03"
      ]
    },
    {
      "t": "monitor",
      "bait": "Diagnostic settings give guest memory and event logs.",
      "truth": "Azure Monitor Agent and a data collection rule collect guest data. Dependency Agent supported the legacy VM insights Map.",
      "cue": "'memory', 'event logs', 'map'.",
      "qs": [
        "m04",
        "m11",
        "m41"
      ]
    },
    {
      "t": "monitor",
      "bait": "Use a metric alert to detect a deletion.",
      "truth": "Control-plane events (delete VM, NSG changed) = activity log alert. Outages = Service Health alert.",
      "cue": "'someone deletes', 'Azure outage'.",
      "qs": [
        "m05",
        "m16",
        "k3_5"
      ]
    },
    {
      "t": "monitor",
      "bait": "An action group suppresses alerts during maintenance.",
      "truth": "Action group = what happens (SMS, email, runbook, webhook). Alert processing rule = suppress or add actions at scale or on a schedule.",
      "cue": "'maintenance window', 'SMS and runbook'.",
      "qs": [
        "m06",
        "m07",
        "m34",
        "x08"
      ]
    },
    {
      "t": "monitor",
      "bait": "Metrics are kept as long as logs.",
      "truth": "Platform metrics: 93 days, max 30 days per chart. Multi-resource charts need the same type and region. Use splitting by dimension for breakdowns.",
      "cue": "'retention', 'by API name', 'two regions one chart'.",
      "qs": [
        "m08",
        "m35",
        "m37"
      ]
    },
    {
      "t": "monitor",
      "bait": "Use Average to count requests per interval.",
      "truth": "Counts = Sum. Utilization = Average. Peaks = Max.",
      "cue": "'total number of requests'.",
      "qs": [
        "m36"
      ]
    },
    {
      "t": "monitor",
      "bait": "project adds columns.",
      "truth": "extend adds, project selects, summarize aggregates, where filters. Read 'summarize max(TimeGenerated) by Computer | where < ago()' as 'stale machines'.",
      "cue": "KQL snippet.",
      "qs": [
        "m09",
        "m10",
        "m39",
        "m40"
      ]
    },
    {
      "t": "monitor",
      "bait": "Heartbeat monitoring = metric alert on CPU.",
      "truth": "Log search alert on the Heartbeat table (needs AMA sending to the workspace).",
      "cue": "'stops sending heartbeats'.",
      "qs": [
        "k3_4",
        "m09"
      ]
    },
    {
      "t": "backup",
      "bait": "One vault type backs up everything.",
      "truth": "Recovery Services vault: VMs, Files, SQL/HANA in VM, MARS, ASR. Backup vault: Disks, Blobs, PostgreSQL, AKS.",
      "cue": "Workload names.",
      "qs": [
        "m19",
        "m32",
        "m44",
        "x09"
      ]
    },
    {
      "t": "backup",
      "bait": "The vault can be in any region for VM backup.",
      "truth": "VM backup uses a vault in the VM region. During regional disaster recovery, a target-region vault keeps failover independent of a third region.",
      "cue": "'where must the vault be'.",
      "qs": [
        "m18",
        "m27"
      ]
    },
    {
      "t": "backup",
      "bait": "Change vault redundancy any time.",
      "truth": "Only before protecting any item. Cross Region Restore needs a GRS vault with CRR enabled.",
      "cue": "'change GRS to LRS', 'restore in paired region'.",
      "qs": [
        "m20",
        "m21"
      ]
    },
    {
      "t": "backup",
      "bait": "Restore the whole VM to get three files back.",
      "truth": "File recovery mounts a recovery point via script.",
      "cue": "'a few files'.",
      "qs": [
        "m22",
        "sM1_3"
      ]
    },
    {
      "t": "backup",
      "bait": "'Create new VM' keeps the same VM identity.",
      "truth": "Replace existing keeps the VM (name, NIC, IP). Restore disks lets you customize. Create new needs a new name.",
      "cue": "'keep the same VM', 'change size before creating'.",
      "qs": [
        "m23",
        "sM1_1",
        "sM1_2"
      ]
    },
    {
      "t": "backup",
      "bait": "A Standard policy can take VM backup snapshots every four hours.",
      "truth": "Enhanced policy supports snapshots as often as every four hours. The backup interval determines the choice. Standard policy also supports Trusted Launch through supported CLI, PowerShell, and REST versions.",
      "cue": "'Trusted Launch', 'every 4 hours'.",
      "qs": [
        "m24"
      ]
    },
    {
      "t": "backup",
      "bait": "Shortening retention only affects new recovery points.",
      "truth": "It applies to existing points too.",
      "cue": "'change retention 30 → 14'.",
      "qs": [
        "m45",
        "m46"
      ]
    },
    {
      "t": "backup",
      "bait": "Deleted backup data is gone at once, and the vault deletes fine.",
      "truth": "Soft delete keeps it 14 days. A vault with protected or soft-deleted items can't be deleted.",
      "cue": "'malicious delete', 'vault delete fails'.",
      "qs": [
        "m25",
        "m26"
      ]
    },
    {
      "t": "backup",
      "bait": "Backup vault works without extra permissions.",
      "truth": "Its managed identity needs roles (for example Disk Backup Reader on the disk, Disk Snapshot Contributor on the snapshot RG).",
      "cue": "'permission errors on disk backup'.",
      "qs": [
        "m43"
      ]
    },
    {
      "t": "backup",
      "bait": "Test DR with a real failover.",
      "truth": "Test failover to an isolated VNet, then clean up. Real sequence: failover → commit → re-protect → failback.",
      "cue": "'without affecting production'.",
      "qs": [
        "m28",
        "m29"
      ]
    },
    {
      "t": "backup",
      "bait": "Latest recovery point = fastest failover.",
      "truth": "Latest processed = lowest RTO. Latest = lowest RPO (slower). App-consistent = consistency.",
      "cue": "'fastest failover'.",
      "qs": [
        "m47"
      ]
    },
    {
      "t": "backup",
      "bait": "Backup (daily) meets a 15-minute RPO.",
      "truth": "Minutes of RPO/hours of RTO across regions = Site Recovery, not backup.",
      "cue": "'RPO 15 minutes'.",
      "qs": [
        "k3_1"
      ]
    },
    {
      "t": "backup",
      "bait": "Backup reports work right after creating a workspace.",
      "truth": "Vault diagnostic settings → Log Analytics. Data can take up to 24 h. Built-in Azure Monitor alerts + alert processing rules handle job failures.",
      "cue": "'reports empty', 'email on failure'.",
      "qs": [
        "m30",
        "m48",
        "m49",
        "k3_6"
      ]
    },
    {
      "t": "entra",
      "bait": "Give a partner a new member account in your tenant.",
      "truth": "Invite as a B2B guest. They use their own identity and can get Azure RBAC roles.",
      "cue": "'their own corporate account'.",
      "qs": [
        "i08"
      ]
    },
    {
      "t": "entra",
      "bait": "Delete the account to stop sign-in temporarily.",
      "truth": "Block sign-in (Account enabled = No) keeps the object, groups, and licenses. Deleted users are only restorable for 30 days.",
      "cue": "'on leave', 'keep memberships'.",
      "qs": [
        "i49"
      ]
    },
    {
      "t": "governance",
      "bait": "Assign policies per subscription for a business unit.",
      "truth": "Assign at a management group so current and future subscriptions inherit. Moving a subscription needs write on the source and target MGs plus Owner on the subscription.",
      "cue": "'12 subscriptions and future ones'.",
      "qs": [
        "i31",
        "i44"
      ]
    },
    {
      "t": "governance",
      "bait": "Group policies with a management group.",
      "truth": "Group policy definitions into an initiative (policy set). Use 'az policy state trigger-scan' for compliance now. Read a hot area by matching each requirement to its effect.",
      "cue": "'15 definitions as one unit', 'results immediately'.",
      "qs": [
        "i38",
        "i39",
        "i40"
      ]
    },
    {
      "t": "governance",
      "bait": "Tag names are case-sensitive.",
      "truth": "Names are case-insensitive, values are case-sensitive, 50 tags per resource.",
      "cue": "'Env' vs 'env'.",
      "qs": [
        "i57"
      ]
    },
    {
      "t": "governance",
      "bait": "Cost reports by tag need a custom script, and right-sizing advice comes from Policy.",
      "truth": "Cost analysis groups by tag. Scheduled exports write CSVs to storage. Advisor (Cost) gives right-size and shut-down recommendations.",
      "cue": "'monthly CSV', 'grouped by CostCenter', 'underutilized VMs'.",
      "qs": [
        "i35",
        "i63",
        "i64"
      ]
    },
    {
      "t": "rbac",
      "bait": "VM Contributor is fine for 'restart only'.",
      "truth": "VM Contributor can also change configuration. A custom role with read + restart/action is least privilege.",
      "cue": "'restart but not delete or change'.",
      "qs": [
        "k1_4"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Rotate key1 while apps still use it.",
      "truth": "Switch apps to key2, regenerate key1, switch back, regenerate key2. Key expiration policy gives rotation reminders.",
      "cue": "'no downtime', 'rotation reminder'.",
      "qs": [
        "s05",
        "s44"
      ]
    },
    {
      "t": "stg-access",
      "bait": "sr=c means a single blob, and srt is a service SAS field.",
      "truth": "sp = permissions (r,l,w,d…), sr = resource (b blob, c container), se/st = expiry/start, sip = IP, spr = protocol. srt (service, container, object) belongs to account SAS.",
      "cue": "Decoding a SAS URL.",
      "qs": [
        "s12",
        "x03"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "Storage account names allow hyphens and capitals.",
      "truth": "3–24 lowercase letters and numbers, globally unique. Harden with secure transfer, TLS 1.2, and anonymous access disabled.",
      "cue": "Name validity, 'reject HTTP'.",
      "qs": [
        "s45",
        "s47"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "AzCopy is the GUI.",
      "truth": "Storage Explorer = desktop GUI (uses AzCopy). AzCopy = CLI.",
      "cue": "'GUI to browse'.",
      "qs": [
        "s40"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Transaction optimized is the default for team shares.",
      "truth": "Hot is for general-purpose team shares. Transaction optimized is for transaction-heavy apps. Cool is online archive. Mount from Windows with the portal's Connect script (SMB 445).",
      "cue": "File share tier, 'mount at boot'.",
      "qs": [
        "s54",
        "s55"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Container names follow storage account rules.",
      "truth": "3–63 characters: lowercase, numbers, hyphens (no consecutive hyphens). Recover a soft-deleted blob with 'Show deleted blobs' → Undelete.",
      "cue": "Name validity, 'deleted 5 days ago'.",
      "qs": [
        "s56",
        "s58"
      ]
    },
    {
      "t": "arm",
      "bait": "In Bicep and ARM, location/name/output use the same syntax.",
      "truth": "ARM: \"[resourceGroup().location]\", \"[parameters('x')]\", \"[reference(...)]\". Bicep: resourceGroup().location, uniqueString(...), sa.id.",
      "cue": "Hot-area template completion.",
      "qs": [
        "c10",
        "c59"
      ]
    },
    {
      "t": "appservice",
      "bait": "Deploy straight to production and roll back by redeploying.",
      "truth": "Deploy to staging → validate → swap → monitor (swap back to roll back).",
      "cue": "'zero downtime release'.",
      "qs": [
        "c55"
      ]
    },
    {
      "t": "appservice",
      "bait": "Create Web App only asks for a name.",
      "truth": "Choose Publish (code/container), runtime stack, OS, region, and plan. CI from GitHub = Deployment Center (GitHub Actions). Config = app settings (environment variables). HTTPS Only redirects HTTP.",
      "cue": "Create/deploy/config questions.",
      "qs": [
        "c77",
        "c78",
        "c79",
        "c80"
      ]
    },
    {
      "t": "nsg",
      "bait": "Use the Internet tag or IP lists for Azure Storage destinations.",
      "truth": "Use regional service tags (Storage.WestEurope). Bastion = RDP/SSH over 443 in the browser, no VM public IP.",
      "cue": "'without maintaining IP lists', 'browser-only RDP'.",
      "qs": [
        "n22",
        "n24"
      ]
    },
    {
      "t": "nsg",
      "bait": "Private endpoint alone = private storage.",
      "truth": "Private endpoint → privatelink DNS zone linked → public access Disabled → test from the VNet.",
      "cue": "Build-list for private storage.",
      "qs": [
        "n44"
      ]
    },
    {
      "t": "vnet",
      "bait": "Global peering needs a VPN gateway.",
      "truth": "Global peering uses the Microsoft backbone across regions, with no gateway. Still non-transitive.",
      "cue": "'different regions'.",
      "qs": [
        "n45"
      ]
    },
    {
      "t": "dnslb",
      "bait": "A zone-redundant web tier works with an availability set + Basic LB.",
      "truth": "Datacenter loss = availability zones plus a zone-redundant Standard LB/App Gateway. VMs are redeployed into zones.",
      "cue": "'survive loss of a datacenter'.",
      "qs": [
        "k1_6"
      ]
    },
    {
      "t": "monitor",
      "bait": "A threshold on Percentage CPU is a log alert.",
      "truth": "Platform metric threshold = metric alert. Storage insights = all accounts' capacity/transactions/availability. Network insights = no-agent topology and health.",
      "cue": "Alert type, which Insights view.",
      "qs": [
        "m14",
        "m17",
        "m42"
      ]
    },
    {
      "t": "backup",
      "bait": "On-prem file backup needs MABS.",
      "truth": "MARS agent backs up files/folders/system state directly to the vault. MABS/DPM are for app workloads via a backup server. App-consistent snapshot frequency controls app-consistent recovery points in ASR.",
      "cue": "'without a backup server', 'app-consistent frequency'.",
      "qs": [
        "m31",
        "m33"
      ]
    },
    {
      "code": 1,
      "t": "vm",
      "bait": "'az vm stop' and 'Stop-AzVM' behave the same.",
      "truth": "Opposite defaults. az vm stop = still allocated (billed). az vm deallocate stops billing. Stop-AzVM deallocates unless -StayProvisioned.",
      "cue": "Stop/billing + a specific command.",
      "qs": [
        "k02"
      ]
    },
    {
      "code": 1,
      "t": "vm",
      "bait": "Resize with Set-AzVMSize or Resize-AzVM.",
      "truth": "Get-AzVM → change $vm.HardwareProfile.VmSize → Update-AzVM. CLI: az vm resize --size.",
      "cue": "PowerShell resize options.",
      "qs": [
        "k01"
      ]
    },
    {
      "code": 1,
      "t": "vm",
      "bait": "Add-AzVMDataDisk / Add-AzVirtualNetworkSubnetConfig change Azure immediately.",
      "truth": "*-Config and Add-AzVM* cmdlets edit a local object. Nothing happens until Update-AzVM / Set-AzVirtualNetwork / Set-AzNetworkSecurityGroup.",
      "cue": "'doesn't appear in the portal'.",
      "qs": [
        "k23",
        "k33"
      ]
    },
    {
      "code": 1,
      "t": "vm",
      "bait": "az vm encryption enable turns on encryption at host.",
      "truth": "That's Azure Disk Encryption. Encryption at host = az vm update --set securityProfile.encryptionAtHost=true (deallocated) or --encryption-at-host true at create.",
      "cue": "'encryption at host' + a command.",
      "qs": [
        "k22"
      ]
    },
    {
      "code": 1,
      "t": "rbac",
      "bait": "Use -SignInName for a group in New-AzRoleAssignment.",
      "truth": "-SignInName = user UPN. -ObjectId = group/SP/managed identity. CLI --assignee takes a UPN, object ID, or appId.",
      "cue": "Assigning to a group or identity.",
      "qs": [
        "k03",
        "k04"
      ]
    },
    {
      "code": 1,
      "t": "rbac",
      "bait": "Name a Bicep role assignment anything readable.",
      "truth": "name must be a GUID: guid(scope.id, principalId, roleId). It's an extension resource, so use scope: for a narrower target.",
      "cue": "roleAssignments in Bicep.",
      "qs": [
        "k08"
      ]
    },
    {
      "code": 1,
      "t": "entra",
      "bait": "Use AzureAD / MSOnline cmdlets (New-AzureADUser, Set-MsolUserLicense).",
      "truth": "Retired. Microsoft Graph PowerShell: New-MgUser, Update-MgUser -UsageLocation, Set-MgUserLicense (-AddLicenses and -RemoveLicenses). CLI: az ad user/group.",
      "cue": "Cmdlet names with AzureAD/Msol.",
      "qs": [
        "k09"
      ]
    },
    {
      "code": 1,
      "t": "governance",
      "bait": "Update-AzTag -Operation Replace adds a tag.",
      "truth": "Replace (and New-AzTag) overwrite the whole set. Merge adds or updates. Delete removes the listed tags.",
      "cue": "Tags before/after a command.",
      "qs": [
        "k05"
      ]
    },
    {
      "code": 1,
      "t": "governance",
      "bait": "--mi-system-assigned alone is enough for a Modify/DINE assignment.",
      "truth": "Add --location (identity needs a region) and a role (--role / --identity-scope). Then az policy remediation create for existing resources.",
      "cue": "Policy assignment command fails.",
      "qs": [
        "k06"
      ]
    },
    {
      "code": 1,
      "t": "governance",
      "bait": "Bicep locks use parent: or a 'Delete' level.",
      "truth": "Locks/diagnostic settings/role assignments are extension resources: scope: <resource>. Level values: CanNotDelete, ReadOnly.",
      "cue": "Bicep blanks for locks.",
      "qs": [
        "k07",
        "k41"
      ]
    },
    {
      "code": 1,
      "t": "stg-access",
      "bait": "Any generate-sas command gives a user delegation SAS.",
      "truth": "Needs --auth-mode login --as-user (CLI) or a -UseConnectedAccount context (PS). With --account-key it's a key-signed SAS.",
      "cue": "'user delegation' + options.",
      "qs": [
        "k10"
      ]
    },
    {
      "code": 1,
      "t": "stg-access",
      "bait": "Renew the key your apps use first.",
      "truth": "Renew the unused key first (--key key2 / secondary). Accepted values: key1, key2, primary, secondary.",
      "cue": "Key rotation command.",
      "qs": [
        "k11"
      ]
    },
    {
      "code": 1,
      "t": "stg-access",
      "bait": "Set --default-action Deny first, then add rules.",
      "truth": "Add the service endpoint and network rules first, then Deny, so you don't cut off access mid-change.",
      "cue": "Ordering storage firewall commands.",
      "qs": [
        "k12"
      ]
    },
    {
      "code": 1,
      "t": "stg-accounts",
      "bait": "CLI SKU/TLS values look like 'RA-GZRS' and '1.2'.",
      "truth": "Standard_RAGZRS, Standard_GZRS, Premium_LRS…; --min-tls-version TLS1_2. In Bicep/ARM: minimumTlsVersion: 'TLS1_2'.",
      "cue": "Value formats in blanks.",
      "qs": [
        "k13"
      ]
    },
    {
      "code": 1,
      "t": "stg-data",
      "bait": "Versioning and change feed are storage account update flags.",
      "truth": "They're blob service properties: az storage account blob-service-properties update --enable-versioning --enable-change-feed (PS: Update-AzStorageBlobServiceProperty).",
      "cue": "Prerequisite commands.",
      "qs": [
        "k14"
      ]
    },
    {
      "code": 1,
      "t": "stg-data",
      "bait": "'az storage share create' is the RBAC-friendly way.",
      "truth": "az storage share-rm (PS New-AzRmStorageShare) uses the management plane. 'az storage share' is data plane with keys/SAS.",
      "cue": "'no account key'.",
      "qs": [
        "k15"
      ]
    },
    {
      "code": 1,
      "t": "arm",
      "bait": "Deploy subscription-scope Bicep with az deployment group.",
      "truth": "targetScope 'subscription' → az deployment sub create --location (New-AzSubscriptionDeployment). Complete mode: --mode Complete (RG only). Preview: what-if / -WhatIf.",
      "cue": "targetScope + deploy command.",
      "qs": [
        "k16",
        "k17"
      ]
    },
    {
      "code": 1,
      "t": "arm",
      "bait": "Bicep loops need a count property.",
      "truth": "[for x in array: {…}] creates one per element. Ternaries pick values per parameter. Count the elements to answer 'how many'.",
      "cue": "Bicep with for/if.",
      "qs": [
        "k18"
      ]
    },
    {
      "code": 1,
      "t": "arm",
      "bait": "Child resource with parent still uses 'vnet1/snet'.",
      "truth": "With parent: use the short name. The full 'parent/child' name only applies without parent.",
      "cue": "Bicep child resources.",
      "qs": [
        "k19"
      ]
    },
    {
      "code": 1,
      "t": "arm",
      "bait": "Bicep has a securestring type.",
      "truth": "Bicep: @secure() param x string. ARM JSON: \"type\": \"securestring\".",
      "cue": "Password parameters.",
      "qs": [
        "k20"
      ]
    },
    {
      "code": 1,
      "t": "arm",
      "bait": "az bicep build exports existing resources.",
      "truth": "Export: az group export / Export-AzResourceGroup. Used template: az deployment group export / Save-AzResourceGroupDeploymentTemplate. build/decompile only convert formats.",
      "cue": "Export commands.",
      "qs": [
        "k21"
      ]
    },
    {
      "code": 1,
      "t": "vmss",
      "bait": "--scale out 2 sets the count to 2.",
      "truth": "It adds 2 instances. The count is bounded by --min-count/--max-count in az monitor autoscale create. Manual: az vmss scale --new-capacity.",
      "cue": "Autoscale rule syntax.",
      "qs": [
        "k24"
      ]
    },
    {
      "code": 1,
      "t": "containers",
      "bait": "ACI --memory is in MB, and the default restart policy is OnFailure.",
      "truth": "--memory is in GB. Default restart policy is Always. Batch jobs use OnFailure/Never.",
      "cue": "az container create blanks.",
      "qs": [
        "k25"
      ]
    },
    {
      "code": 1,
      "t": "containers",
      "bait": "Container Apps queue rule: one replica per message.",
      "truth": "replicas = ceil(queue length / queueLength metadata), within min/max replicas.",
      "cue": "--scale-rule-metadata queueLength=N.",
      "qs": [
        "k26"
      ]
    },
    {
      "code": 1,
      "t": "containers",
      "bait": "ACR replication fails because of the region.",
      "truth": "Replication and private endpoints are Premium-only. Run az acr update --sku Premium first.",
      "cue": "az acr replication create error.",
      "qs": [
        "k27"
      ]
    },
    {
      "code": 1,
      "t": "appservice",
      "bait": "Scale out with --sku, or scale the web app itself.",
      "truth": "Plan-level: az appservice plan update --sku (up) / --number-of-workers (out). PS Set-AzAppServicePlan -Tier / -NumberofWorkers.",
      "cue": "Plan update commands.",
      "qs": [
        "k28"
      ]
    },
    {
      "code": 1,
      "t": "appservice",
      "bait": "--settings on the staging slot keeps the value there.",
      "truth": "--slot-settings makes it sticky. Bicep: Microsoft.Web/sites/config 'slotConfigNames'. Traffic split: az webapp traffic-routing set --distribution staging=20.",
      "cue": "Slot commands.",
      "qs": [
        "k29",
        "k30"
      ]
    },
    {
      "code": 1,
      "t": "appservice",
      "bait": "Linux plans use isLinux: true in Bicep.",
      "truth": "kind: 'linux' + properties.reserved: true. Apps link via serverFarmId.",
      "cue": "serverfarms Bicep.",
      "qs": [
        "k31"
      ]
    },
    {
      "code": 1,
      "t": "vnet",
      "bait": "One az network vnet peering create connects both VNets.",
      "truth": "One command = one direction (state Initiated). Run it on both VNets to reach Connected. Spoke uses --use-remote-gateways, hub uses --allow-gateway-transit.",
      "cue": "A single peering command.",
      "qs": [
        "k32"
      ]
    },
    {
      "code": 1,
      "t": "vnet",
      "bait": "next-hop-type Internet or a firewall name for an NVA route.",
      "truth": "--address-prefix 0.0.0.0/0 --next-hop-type VirtualAppliance --next-hop-ip-address <NVA IP>. Other types: VirtualNetworkGateway, VnetLocal, Internet, None.",
      "cue": "Route command blanks.",
      "qs": [
        "k34"
      ]
    },
    {
      "code": 1,
      "t": "vnet",
      "bait": "show-next-hop tells which NSG rule blocks traffic.",
      "truth": "az network watcher test-ip-flow = NSG verdict and rule. show-next-hop = routing. test-connectivity = end-to-end check.",
      "cue": "Network Watcher commands.",
      "qs": [
        "k40"
      ]
    },
    {
      "code": 1,
      "t": "nsg",
      "bait": "ASGs go in --destination-address-prefixes.",
      "truth": "Use --source-asgs / --destination-asgs. Priority 100 = first custom rule. Service tags (Internet, VirtualNetwork) go in the address-prefix flags.",
      "cue": "az network nsg rule create blanks.",
      "qs": [
        "k35"
      ]
    },
    {
      "code": 1,
      "t": "nsg",
      "bait": "Native client works on any Bastion SKU.",
      "truth": "az network bastion ssh/rdp require Standard or Premium.",
      "cue": "Bastion CLI error.",
      "qs": [
        "k36"
      ]
    },
    {
      "code": 1,
      "t": "nsg",
      "bait": "--group-id for Azure Files is 'smb' or 'share'.",
      "truth": "Sub-resource names: blob, file, queue, table, dfs, web (sites for App Service, vault for Key Vault).",
      "cue": "private-endpoint create --group-id.",
      "qs": [
        "k37"
      ]
    },
    {
      "code": 1,
      "t": "dnslb",
      "bait": "Auto-registration is a zone property.",
      "truth": "It's on the VNet link: az network private-dns link vnet create --registration-enabled true.",
      "cue": "Private DNS commands.",
      "qs": [
        "k38"
      ]
    },
    {
      "code": 1,
      "t": "dnslb",
      "bait": "--load-distribution Default keeps clients on one VM.",
      "truth": "Default = 5-tuple. SourceIP = client IP affinity. SourceIPProtocol = 3-tuple.",
      "cue": "az network lb rule create.",
      "qs": [
        "k39"
      ]
    },
    {
      "code": 1,
      "t": "monitor",
      "bait": "Alert processing rules have a 'Suppress' type.",
      "truth": "--rule-type RemoveAllActionGroups (suppress) or AddActionGroups. Metric alerts: --condition \"avg <metric> > N\" --window-size --evaluation-frequency.",
      "cue": "Alert CLI blanks.",
      "qs": [
        "k42",
        "k43"
      ]
    },
    {
      "code": 1,
      "t": "backup",
      "bait": "Set vault redundancy any time, or use az backup for Backup vaults.",
      "truth": "az backup vault backup-properties set before protecting items. Backup vault commands are az dataprotection (PS *-AzDataProtection*).",
      "cue": "Vault command ordering/family.",
      "qs": [
        "k44",
        "k45"
      ]
    },
    {
      "t": "exam",
      "bait": "Read the whole table first, then the statements.",
      "truth": "Read the statements first, then scan only the columns they need. Grade each statement on its own. Hot areas give partial credit, so never leave one blank.",
      "cue": "Any exhibit with 3 Yes/No statements.",
      "qs": [
        "e01",
        "e02",
        "e27",
        "e28"
      ]
    },
    {
      "t": "exam",
      "bait": "'Minimum number' = count every component in the story.",
      "truth": "Count only what can't be shared: VNets are per region, Bastion and gateways need dedicated subnets, one private endpoint serves peered VNets, and zone math needs n+1 to keep n.",
      "cue": "'What is the minimum number of…'.",
      "qs": [
        "e19",
        "e20",
        "e21",
        "e33",
        "e34"
      ]
    },
    {
      "t": "entra",
      "bait": "Dynamic rules are case-sensitive, or guests are excluded automatically.",
      "truth": "-eq string comparison is case-insensitive. Guests match unless the rule filters userType.",
      "cue": "User table + membership rule.",
      "qs": [
        "e01"
      ]
    },
    {
      "t": "entra",
      "bait": "A blocked user can't be licensed, or usage location is optional.",
      "truth": "Usage location is mandatory. Blocked sign-in doesn't stop license assignment. Nested group members count for SSPR 'Selected', and admins are always enabled.",
      "cue": "User tables with license/SSPR columns.",
      "qs": [
        "e07",
        "e08"
      ]
    },
    {
      "t": "governance",
      "bait": "Owners bypass a ReadOnly lock to tag or restart.",
      "truth": "An inherited ReadOnly lock blocks tags, restarts, and all writes for everyone. SAS data access still works.",
      "cue": "Lock table + 'can the user…'.",
      "qs": [
        "e03"
      ]
    },
    {
      "t": "governance",
      "bait": "Policy deletes non-compliant resources, or exclusions are still evaluated.",
      "truth": "Deny blocks new deployments only. Excluded scopes are skipped. 'If missing' never overwrites an existing tag value. Existing resources need remediation.",
      "cue": "Policy + resource table.",
      "qs": [
        "e04",
        "e05",
        "e06"
      ]
    },
    {
      "t": "governance",
      "bait": "Moving to an RG in another region relocates the VM.",
      "truth": "The region never changes. The resource ID changes. Both RGs are write-locked during the move. Within one subscription the VNet can stay. Across subscriptions it must move with the VM.",
      "cue": "Move scenario with regions.",
      "qs": [
        "e09",
        "e22"
      ]
    },
    {
      "t": "rbac",
      "bait": "Contributor can grant access, or UAA can deploy VMs.",
      "truth": "Read each role literally: Contributor = no role assignments, UAA = access only, roles add up across scopes.",
      "cue": "Role assignment table.",
      "qs": [
        "e02"
      ]
    },
    {
      "t": "stg-data",
      "bait": "Archive works on any standard or premium account.",
      "truth": "Archive = Standard + LRS/GRS/RA-GRS only. Classic SSD NFS shares use FileStorage. Lifecycle prefix starts with the container name.",
      "cue": "Storage account table.",
      "qs": [
        "e10",
        "e11",
        "e13"
      ]
    },
    {
      "t": "stg-access",
      "bait": "Allowing a VNet allows every subnet in it, or the most permissive layer wins.",
      "truth": "Storage firewall VNet rules are per subnet. Azure Files effective access = the more restrictive of share role and NTFS. SAS: check permissions, time, IP, and protocol separately.",
      "cue": "Firewall/SAS/Files permission tables.",
      "qs": [
        "e12",
        "e14",
        "e17"
      ]
    },
    {
      "t": "stg-accounts",
      "bait": "Pick AzCopy for every bulk copy.",
      "truth": "Do the math: TB × 8 ÷ link speed. When the network can't make the deadline, use Data Box. Object replication destinations need versioning and no HNS.",
      "cue": "Data size + bandwidth + deadline.",
      "qs": [
        "e15",
        "e16"
      ]
    },
    {
      "t": "appservice",
      "bait": "Apps can move to any plan in the same RG.",
      "truth": "Same RG, same region, same OS. Non-sticky settings travel with the code. Custom domains stay with the production slot.",
      "cue": "Plan table / slot settings table.",
      "qs": [
        "e18",
        "e24"
      ]
    },
    {
      "t": "vmss",
      "bait": "Autoscale keeps adding beyond the maximum.",
      "truth": "Instance count is always clamped to min/max. Cooldown spaces actions. Scale in only when all scale-in rules are true.",
      "cue": "Autoscale profile numbers.",
      "qs": [
        "e25"
      ]
    },
    {
      "t": "arm",
      "bait": "Complete mode also skips updating defined resources.",
      "truth": "Both modes create/update what's defined. Complete also deletes what isn't defined.",
      "cue": "Before/after RG contents.",
      "qs": [
        "e26"
      ]
    },
    {
      "t": "containers",
      "bait": "One container service fits all workloads.",
      "truth": "ACI for run-once/simple jobs, Container Apps for scale-to-zero microservices with revisions, AKS when the Kubernetes API is required.",
      "cue": "Workload table.",
      "qs": [
        "e23"
      ]
    },
    {
      "t": "vnet",
      "bait": "A hub peering connects all spokes, or a /17 inside a /16 can peer.",
      "truth": "Check peering pairs directly (non-transitive) and check CIDR containment for overlaps. UDR: longest prefix, None = drop.",
      "cue": "VNet/route tables.",
      "qs": [
        "e27",
        "e29"
      ]
    },
    {
      "t": "nsg",
      "bait": "An allow in the subnet NSG is enough, or default rules block intra-VNet traffic.",
      "truth": "Both NSGs must allow. Lowest priority wins in each. AllowVNetInBound (65000) permits VNet traffic unless a custom deny overrides it. Bastion Basic covers peered VNets, the native client needs Standard.",
      "cue": "Two NSG rule tables.",
      "qs": [
        "e28",
        "e32"
      ]
    },
    {
      "t": "dnslb",
      "bait": "Peering shares private DNS zones, or any VM can join an LB backend.",
      "truth": "Private zone resolution needs a VNet link, registration needs auto-registration on that link. LB backend pool = one VNet.",
      "cue": "Zone link / VM tables.",
      "qs": [
        "e30",
        "e31"
      ]
    },
    {
      "t": "monitor",
      "bait": "Diagnostic destinations can be in any region, or suppressed alerts don't exist.",
      "truth": "Log Analytics: any region. Storage/Event Hubs: the resource's region. Processing rules suppress notifications, but the alert still fires. Max aggregation = highest sample in the grain.",
      "cue": "Destination/alert component tables.",
      "qs": [
        "e36",
        "e37",
        "e40"
      ]
    },
    {
      "t": "backup",
      "bait": "Any vault in the subscription can back up any VM, and the ASR cache lives in the target.",
      "truth": "VM backup uses a vault in the VM region. With Site Recovery, place cache storage in the source region. A target-region vault keeps failover independent of a third region.",
      "cue": "Vault/VM region tables.",
      "qs": [
        "e35",
        "e38",
        "e39"
      ]
    },
    {
      "t": "exam",
      "bait": "Case study answers come from general best practice.",
      "truth": "Answer only from the stated requirements and existing environment. Reread the Requirements tab for each question. Words like 'minimum cost', 'blocked', and 'privately' decide it.",
      "cue": "Long case studies.",
      "qs": [
        "k4_1",
        "k4_2",
        "k4_3",
        "k4_4",
        "k4_5",
        "k4_6",
        "k5_1",
        "k5_2",
        "k5_3",
        "k5_4",
        "k5_5",
        "k5_6"
      ]
    },
    {
      "lim": 1,
      "t": "stg-accounts",
      "bait": "You can switch a storage account from Standard to Premium, or move it to another region.",
      "truth": "Neither is possible. Account type (performance/kind) and region are fixed. Create a new account and copy the data (AzCopy). The only in-place upgrade is GPv1 → GPv2, and it's one-way.",
      "cue": "'change to premium', 'move storage account to region'.",
      "qs": [
        "z01",
        "z02",
        "z03"
      ]
    },
    {
      "lim": 1,
      "t": "stg-data",
      "bait": "New storage accounts have no protection for deleted file shares.",
      "truth": "File share soft delete is ON by default for new accounts: 7 days (1–365).",
      "cue": "'new account', 'share deleted'.",
      "qs": [
        "z04"
      ]
    },
    {
      "lim": 1,
      "t": "vnet",
      "bait": "You must empty a VM subnet before expanding it.",
      "truth": "Update the subnet prefix to /25. It contains every existing IP and does not overlap another subnet. A resize that excludes an assigned IP fails.",
      "cue": "'subnet is full', 'change to /25'.",
      "qs": [
        "z05"
      ]
    },
    {
      "lim": 1,
      "t": "vm",
      "bait": "Add a NIC from another VNet to a running VM.",
      "truth": "All NICs of a VM must be in the same VNet (different subnets are fine). Add or remove NICs only when the VM is stopped (deallocated). To change VNet, recreate the VM from its disks.",
      "cue": "'second NIC', 'move VM to VNet2'.",
      "qs": [
        "z06",
        "z07"
      ]
    },
    {
      "lim": 1,
      "t": "vm",
      "bait": "Ephemeral OS disks behave like normal managed disks.",
      "truth": "They live on the host's local storage: no stop-deallocate, no Azure Backup, no Site Recovery, no snapshots/image capture, no ADE. Data is lost on redeploy/healing.",
      "cue": "'ephemeral OS disk'.",
      "qs": [
        "z08"
      ]
    },
    {
      "lim": 1,
      "t": "vm",
      "bait": "Restart fixes a VM stuck on a bad host.",
      "truth": "Redeploy moves the VM to a new host (keeps config, loses temp disk). Serial Console needs boot diagnostics, a password-based local account, and VM Contributor.",
      "cue": "'move to new node', 'serial console'.",
      "qs": [
        "z09",
        "z10"
      ]
    },
    {
      "lim": 1,
      "t": "vm",
      "bait": "A VM's availability zone can be edited later.",
      "truth": "A VM can belong to an availability set or a zone. To move a supported regional VM into a zone, use a regional-to-zonal migration workflow.",
      "cue": "'created without a zone'.",
      "qs": [
        "z21"
      ]
    },
    {
      "lim": 1,
      "t": "containers",
      "bait": "Container Apps fits in any small subnet.",
      "truth": "Dedicated subnet: workload profiles /27 minimum. Legacy consumption-only /23.",
      "cue": "'Container Apps environment in own VNet'.",
      "qs": [
        "z11"
      ]
    },
    {
      "lim": 1,
      "t": "rbac",
      "bait": "A role assignment that doesn't work immediately is broken.",
      "truth": "It can take up to 10 minutes. Sign out and in to refresh. Managed identity group changes can take hours.",
      "cue": "'assigned two minutes ago'.",
      "qs": [
        "z12"
      ]
    },
    {
      "lim": 1,
      "t": "governance",
      "bait": "Deny blocks deletions.",
      "truth": "Deny evaluates create/update. To block deletes, use DenyAction (delete is the only supported action) or a CanNotDelete lock. Policy definitions live at an MG or subscription and can be assigned there or below.",
      "cue": "'prevent deletion but allow updates'.",
      "qs": [
        "z13",
        "z14"
      ]
    },
    {
      "lim": 1,
      "t": "governance",
      "bait": "The root management group has its own GUID or name.",
      "truth": "The tenant root group's ID = the tenant ID.",
      "cue": "'root management group ID'.",
      "qs": [
        "z22"
      ]
    },
    {
      "lim": 1,
      "t": "monitor",
      "bait": "Log Analytics keeps data for a year by default.",
      "truth": "30 days by default, analytics up to 2 years per table, total (long-term) retention up to 12 years.",
      "cue": "'searchable for N months, archived N years'.",
      "qs": [
        "z15"
      ]
    },
    {
      "lim": 1,
      "t": "monitor",
      "bait": "Attach as many action groups as you like.",
      "truth": "Max 5 action groups per alert rule. SMS, voice, push, and email are rate-limited per recipient.",
      "cue": "'how many action groups'.",
      "qs": [
        "z16"
      ]
    },
    {
      "lim": 1,
      "t": "backup",
      "bait": "Restore disks needs nothing extra.",
      "truth": "Provide a staging storage account (same region) and a target RG. Then build the VM from the disks and template.",
      "cue": "'restore disks'.",
      "qs": [
        "z17"
      ]
    },
    {
      "lim": 1,
      "t": "vnet",
      "bait": "Peering only works in one tenant or one region.",
      "truth": "Peering works across subscriptions, tenants (with permissions on both), and regions (global).",
      "cue": "'different tenant'.",
      "qs": [
        "z18"
      ]
    },
    {
      "lim": 1,
      "t": "appservice",
      "bait": "Move a plan to another region.",
      "truth": "Plan region and OS are fixed. Create a new plan and redeploy or clone the apps.",
      "cue": "'plan must be in North Europe'.",
      "qs": [
        "z19"
      ]
    },
    {
      "lim": 1,
      "t": "vnet",
      "bait": "Change a public IP's SKU while it's attached.",
      "truth": "Disassociate it first (and make it static), then upgrade Basic → Standard.",
      "cue": "'Basic public IP to Standard'.",
      "qs": [
        "z20"
      ]
    },
    {
      "t": "groups",
      "bait": "Microsoft 365 groups can contain devices or other groups.",
      "truth": "Microsoft 365 groups contain users only (guests allowed). Devices, service principals, and nested groups need a security group.",
      "cue": "'add group to M365 group', 'devices'.",
      "qs": [
        "g01",
        "g03"
      ]
    },
    {
      "t": "groups",
      "bait": "Use a security group for a team workspace.",
      "truth": "Mailbox, SharePoint, Teams, and Planner come from a Microsoft 365 group. Azure access, apps, and devices use a security group.",
      "cue": "'shared mailbox / Teams' vs 'access to resources'.",
      "qs": [
        "g02"
      ]
    },
    {
      "t": "groups",
      "bait": "Dynamic groups are free, or device groups need P1.",
      "truth": "P1 for each unique USER in dynamic groups (own enough licenses). Dynamic DEVICE groups need no license.",
      "cue": "'how many licenses' with dynamic groups.",
      "qs": [
        "g07"
      ]
    },
    {
      "t": "groups",
      "bait": "Switching a group to dynamic keeps its current members.",
      "truth": "Members that don't match the rule are removed, and matching users are added. Access can blip during processing.",
      "cue": "'change membership type to dynamic'.",
      "qs": [
        "g05"
      ]
    },
    {
      "t": "groups",
      "bait": "Group-based licensing reaches users in nested groups.",
      "truth": "Only direct members get group licenses. Azure RBAC, by contrast, does follow nesting.",
      "cue": "Group contains another group + license.",
      "qs": [
        "g04",
        "g13"
      ]
    },
    {
      "t": "groups",
      "bait": "Group licensing fails for users without usage location.",
      "truth": "With group-based licensing, users without a usage location inherit the tenant's location. Direct assignment still requires one.",
      "cue": "'usage location empty' + group license.",
      "qs": [
        "g04"
      ]
    },
    {
      "t": "groups",
      "bait": "Make an existing (or dynamic) group role-assignable.",
      "truth": "Role-assignable is set only at creation, assigned membership only, no nesting, P1, max 500, created by a Privileged Role Administrator.",
      "cue": "'assign Entra role to a group'.",
      "qs": [
        "g06",
        "g17"
      ]
    },
    {
      "t": "groups",
      "bait": "'All users' rule = members only.",
      "truth": "user.objectId -ne null includes guests. Add userType -eq \"Member\". Rules are case-insensitive. Direct Reports rule stands alone.",
      "cue": "Rule syntax options.",
      "qs": [
        "g08",
        "g14",
        "g15"
      ]
    },
    {
      "t": "groups",
      "bait": "Deleted groups can all be restored, and every group can expire.",
      "truth": "Deleted users, Microsoft 365 groups and eligible cloud security groups in public-cloud tenants can be restored for 30 days. Expiration policies apply to Microsoft 365 groups.",
      "cue": "'restore deleted group', 'expire inactive groups'.",
      "qs": [
        "g09",
        "g10"
      ]
    },
    {
      "t": "groups",
      "bait": "Manage every group in the Entra admin center.",
      "truth": "Mail-enabled security groups and distribution lists = Exchange/M365 admin center. Synced groups = on-prem AD.",
      "cue": "'option is read-only'.",
      "qs": [
        "g11"
      ]
    },
    {
      "t": "groups",
      "bait": "Allow group creation per user in the portal setting.",
      "truth": "The 'Users can create groups' settings are all-or-nothing. Give specific people a role such as Groups Administrator. Self-service join/approve needs P1.",
      "cue": "'only IT can create groups', 'request to join'.",
      "qs": [
        "g12",
        "g16"
      ]
    },
    {
      "lim": 1,
      "t": "exam",
      "bait": "Every Azure resource has to be in the same region as the thing it relates to.",
      "truth": "Use the 4 buckets. PIPES (NIC, NSG, public IP, LB, Bastion, disks) = same region. PAPERS (RBAC, Policy, DNS, tags, action groups) = no region. LOGS FLY (workspace anywhere) but LOGS TO STORAGE STAY. BACKUP STAYS, DR LEAVES.",
      "cue": "Any question with two regions in it.",
      "qs": [
        "r01",
        "r02"
      ]
    },
    {
      "lim": 1,
      "t": "nsg",
      "bait": "A private endpoint can only reach resources in its own region.",
      "truth": "The endpoint must be in the VNet's region, but its target PaaS resource can be in any region. Private DNS zones are global and link to VNets anywhere.",
      "cue": "'private endpoint' + resource in another region.",
      "qs": [
        "r03"
      ]
    },
    {
      "lim": 1,
      "t": "governance",
      "bait": "A resource group's region limits where its resources go.",
      "truth": "The RG location only stores metadata. Resources inside can be in any region (unless an 'Allowed locations' policy says otherwise).",
      "cue": "'RG in West Europe, VM in East US'.",
      "qs": [
        "r04",
        "i58"
      ]
    },
    {
      "lim": 1,
      "t": "monitor",
      "bait": "Log Analytics and the storage account for logs follow the same rule.",
      "truth": "Workspace: any region (logs fly). Storage/Event Hub diagnostic destinations: same region as the source (logs to storage stay).",
      "cue": "Diagnostic destinations in different regions.",
      "qs": [
        "r02",
        "e36"
      ]
    },
    {
      "lim": 1,
      "t": "backup",
      "bait": "Backup vault and Site Recovery vault both go in the VM's region.",
      "truth": "Use a same-region vault for VM backup. A target-region Site Recovery vault avoids a third-region dependency. Site Recovery cache storage stays in the source region.",
      "cue": "'back up' vs 'replicate/fail over'.",
      "qs": [
        "r02",
        "r05",
        "e38",
        "m18",
        "m27"
      ]
    },
    {
      "lim": 1,
      "t": "appservice",
      "bait": "Regional VNet integration works with any VNet.",
      "truth": "The app (plan) and the VNet must be in the same region.",
      "cue": "'App in West Europe, VNet in North Europe'.",
      "qs": [
        "r03"
      ]
    },
    {
      "lim": 1,
      "t": "nsg",
      "bait": "Service endpoints only work in the same region for every service.",
      "truth": "Azure SQL requires the subnet and logical server to be in the same region. Microsoft.Storage.Global supports storage accounts in other regions.",
      "cue": "Service endpoint + SQL vs Storage.",
      "qs": [
        "r06"
      ]
    }
  ],
  "practiceForms": [
    [
      "k1_1",
      "k1_2",
      "k1_3",
      "k1_4",
      "k1_5",
      "k1_6",
      "sI1_1",
      "sI1_2",
      "sI1_3",
      "sM1_1",
      "sM1_2",
      "sM1_3",
      "companion1",
      "companion2",
      "companion3",
      "i45",
      "s01",
      "c34",
      "s38",
      "i14",
      "c05",
      "s18",
      "i36",
      "i42",
      "s13",
      "s20",
      "s27",
      "s35",
      "c01",
      "c07",
      "c13",
      "c18",
      "c23",
      "c28",
      "c35",
      "c42",
      "c49",
      "c55",
      "n05",
      "n10",
      "n14",
      "n20",
      "n25",
      "n31",
      "n40",
      "m06",
      "m11",
      "m17",
      "m25",
      "m31",
      "i49",
      "i56",
      "i61",
      "s42",
      "s49",
      "s55",
      "s62",
      "c60",
      "c66",
      "c72",
      "c78",
      "c84",
      "n47",
      "n53",
      "m36",
      "m43",
      "m48",
      "x01",
      "x07",
      "k08",
      "k14",
      "k19",
      "k25",
      "k31",
      "k36",
      "k41",
      "k45",
      "e06",
      "e14",
      "e22",
      "e29",
      "e39",
      "z01",
      "z05",
      "z09",
      "z14",
      "z19",
      "g03",
      "g09",
      "g15"
    ],
    [
      "k2_1",
      "k2_2",
      "k2_3",
      "k2_4",
      "k2_5",
      "sI2_1",
      "sI2_2",
      "sI2_3",
      "companion4",
      "companion5",
      "companion6",
      "s30",
      "m07",
      "i28",
      "s60",
      "m22",
      "i53",
      "m21",
      "i24",
      "i30",
      "i35",
      "i41",
      "s04",
      "s07",
      "s10",
      "s14",
      "s21",
      "s29",
      "s36",
      "c12",
      "c17",
      "c22",
      "c27",
      "c33",
      "c41",
      "c47",
      "c54",
      "n01",
      "n03",
      "n07",
      "n11",
      "n15",
      "n21",
      "n26",
      "n32",
      "n41",
      "m12",
      "m18",
      "m26",
      "m32",
      "i50",
      "i57",
      "i62",
      "s43",
      "s51",
      "s56",
      "s63",
      "c61",
      "c67",
      "c73",
      "c79",
      "c86",
      "n48",
      "n54",
      "m37",
      "m44",
      "m49",
      "x02",
      "k06",
      "k12",
      "k17",
      "k23",
      "k29",
      "k32",
      "k37",
      "k42",
      "e03",
      "e09",
      "e15",
      "e23",
      "e30",
      "e35",
      "z02",
      "z06",
      "z11",
      "z15",
      "z20",
      "g04",
      "g10",
      "g16"
    ],
    [
      "k3_1",
      "k3_2",
      "k3_3",
      "k3_4",
      "k3_5",
      "k3_6",
      "sS1_1",
      "sS1_2",
      "sS1_3",
      "companion7",
      "companion8",
      "companion9",
      "n17",
      "n06",
      "c48",
      "n34",
      "c40",
      "n08",
      "s26",
      "i02",
      "i05",
      "i09",
      "i13",
      "i18",
      "i22",
      "i27",
      "i33",
      "i39",
      "s19",
      "s25",
      "s34",
      "s40",
      "c04",
      "c10",
      "c15",
      "c20",
      "c25",
      "c31",
      "c38",
      "c45",
      "c53",
      "n28",
      "n35",
      "n44",
      "m14",
      "m19",
      "m27",
      "m33",
      "i46",
      "i52",
      "i59",
      "i65",
      "s46",
      "s54",
      "s61",
      "c59",
      "c65",
      "c71",
      "c76",
      "c82",
      "n50",
      "n56",
      "m39",
      "m45",
      "x08",
      "k01",
      "k05",
      "k11",
      "k21",
      "k27",
      "k35",
      "k44",
      "e02",
      "e07",
      "e11",
      "e16",
      "e19",
      "e25",
      "e27",
      "e33",
      "e38",
      "z10",
      "z22",
      "g06",
      "g12",
      "r02",
      "r04",
      "r06"
    ],
    [
      "k4_1",
      "k4_2",
      "k4_3",
      "k4_4",
      "k4_5",
      "k4_6",
      "sC1_1",
      "sC1_2",
      "sC1_3",
      "companion10",
      "companion11",
      "companion12",
      "c03",
      "k16",
      "n39",
      "n42",
      "m09",
      "c09",
      "n36",
      "i07",
      "i11",
      "i16",
      "i20",
      "i25",
      "i31",
      "i37",
      "i43",
      "s02",
      "s05",
      "s08",
      "s11",
      "s15",
      "s22",
      "s31",
      "s37",
      "c29",
      "c36",
      "c43",
      "c50",
      "n19",
      "n24",
      "n30",
      "n38",
      "m03",
      "m05",
      "m10",
      "m16",
      "m24",
      "m29",
      "i48",
      "i55",
      "i60",
      "i66",
      "s44",
      "s52",
      "s57",
      "c56",
      "c62",
      "c68",
      "c74",
      "c80",
      "n46",
      "n52",
      "m35",
      "m42",
      "m47",
      "x03",
      "x04",
      "k07",
      "k13",
      "k18",
      "k24",
      "k30",
      "k33",
      "k38",
      "k43",
      "e04",
      "e12",
      "e21",
      "e28",
      "e34",
      "e36",
      "z03",
      "z07",
      "z12",
      "z16",
      "z21",
      "g05",
      "g11",
      "g17"
    ],
    [
      "k5_1",
      "k5_2",
      "k5_3",
      "k5_4",
      "k5_5",
      "k5_6",
      "sC2_1",
      "sC2_2",
      "sC2_3",
      "companion13",
      "companion14",
      "companion15",
      "m13",
      "m41",
      "s50",
      "m38",
      "m30",
      "m23",
      "i01",
      "i04",
      "i08",
      "i12",
      "i17",
      "i21",
      "i26",
      "i32",
      "i38",
      "i44",
      "s03",
      "s06",
      "s09",
      "s12",
      "s16",
      "s24",
      "s32",
      "s39",
      "c02",
      "c08",
      "c14",
      "c19",
      "c24",
      "c30",
      "c37",
      "c44",
      "c52",
      "n02",
      "n04",
      "n09",
      "n12",
      "n16",
      "n22",
      "n27",
      "n33",
      "n43",
      "i51",
      "i58",
      "i63",
      "s45",
      "s53",
      "s58",
      "c57",
      "c63",
      "c69",
      "c75",
      "c81",
      "n49",
      "n55",
      "x05",
      "x10",
      "k03",
      "k09",
      "k15",
      "k20",
      "k26",
      "k34",
      "k39",
      "e05",
      "e13",
      "e18",
      "e24",
      "e31",
      "e40",
      "z04",
      "z08",
      "z13",
      "z18",
      "g02",
      "g08",
      "g14",
      "r01"
    ],
    [
      "k6_1",
      "k6_2",
      "sN1_1",
      "sN1_2",
      "sN1_3",
      "companion16",
      "companion17",
      "companion18",
      "s28",
      "s48",
      "c51",
      "s33",
      "s23",
      "c85",
      "s17",
      "i03",
      "i06",
      "i10",
      "i15",
      "i19",
      "i23",
      "i29",
      "i34",
      "i40",
      "c06",
      "c11",
      "c16",
      "c21",
      "c26",
      "c32",
      "c39",
      "c46",
      "n13",
      "n18",
      "n23",
      "n29",
      "n37",
      "n45",
      "m01",
      "m02",
      "m04",
      "m08",
      "m15",
      "m20",
      "m28",
      "m34",
      "i47",
      "i54",
      "i64",
      "s41",
      "s47",
      "s59",
      "c58",
      "c64",
      "c70",
      "c77",
      "c83",
      "n51",
      "m40",
      "m46",
      "x06",
      "x09",
      "k02",
      "k04",
      "k10",
      "k22",
      "k28",
      "k40",
      "e01",
      "e08",
      "e10",
      "e17",
      "e20",
      "e26",
      "e32",
      "e37",
      "z17",
      "g01",
      "g07",
      "g13",
      "r03",
      "r05"
    ]
  ]
};
