// Separate V.A.T.S. banks. Stable answer indexes are shuffled for display only.
const patrolChallenges = [
  [
    {
      "id": "AZ104-R001",
      "t": "rbac",
      "type": "s",
      "d": "identity",
      "q": "A user has Reader at management group MG-Prod and Contributor at subscription Sub-A. A resource group RG-Web belongs to Sub-A. What can the user do in RG-Web?",
      "o": [
        "Only read resources",
        "Create and modify resources but not assign Azure RBAC roles",
        "Assign any role to any principal",
        "No access because assignments conflict"
      ],
      "a": 1,
      "x": "Azure RBAC grants are additive and inherit down scopes. Contributor permits resource management but not role assignment."
    },
    {
      "id": "AZ104-R002",
      "t": "rbac",
      "type": "s",
      "d": "identity",
      "q": "An administrator has the Microsoft Entra Global Administrator role but no Azure subscription RBAC assignment. They must modify an Azure VM. Which statement is accurate?",
      "o": [
        "Global Administrator automatically grants Owner on every subscription",
        "They need an Azure RBAC role at an appropriate scope, or must use the documented access-elevation mechanism if authorized",
        "Global Administrator is equivalent to Virtual Machine Contributor",
        "They can manage only VM disks"
      ],
      "a": 1,
      "x": "Directory roles and Azure resource RBAC are separate. Global Administrator can elevate access to manage Azure resources, but that is not automatic VM access."
    },
    {
      "id": "AZ104-R003",
      "t": "entra",
      "type": "s",
      "d": "identity",
      "q": "Six Azure VMs in separate resource groups must authenticate to one storage account using the same identity and a single data-role assignment. What should you configure?",
      "o": [
        "One system-assigned identity on each VM",
        "One user-assigned managed identity attached to all VMs",
        "One service principal password stored on every VM",
        "Reader at subscription scope"
      ],
      "a": 1,
      "x": "A user-assigned managed identity can be shared by multiple resources and granted a single appropriate storage data role."
    },
    {
      "id": "AZ104-R004",
      "t": "groups",
      "type": "s",
      "d": "identity",
      "q": "A company wants users with department equal to Finance to enter a security group automatically. Which Microsoft Graph PowerShell configuration is essential?",
      "o": [
        "SecurityEnabled true and a static members list",
        "GroupTypes DynamicMembership, a membership rule, and processing state On",
        "MailEnabled true and MailNickname only",
        "A resource group tag named Finance"
      ],
      "a": 1,
      "x": "Dynamic membership requires group type, rule, and processing state; SecurityEnabled makes it a security group."
    },
    {
      "id": "AZ104-R005",
      "t": "rbac",
      "type": "s",
      "d": "identity",
      "q": "An operator needs to assign Storage Blob Data Reader to an app for one container, without extending access to other containers. Where should the assignment be scoped?",
      "o": [
        "Management group",
        "Subscription",
        "Specific blob container",
        "Tenant root"
      ],
      "a": 2,
      "x": "Use the narrowest supported scope, here the blob container."
    },
    {
      "id": "AZ104-R006",
      "t": "stg-access",
      "type": "s",
      "d": "storage",
      "q": "A user has Reader on a storage account. They can inspect redundancy settings but cannot download a private blob using Microsoft Entra authentication. What is missing?",
      "o": [
        "Storage Blob Data Reader at a suitable scope",
        "Contributor on the resource group",
        "A resource lock",
        "Reader on the management group"
      ],
      "a": 0,
      "x": "Reader grants management-plane read; blob content needs a data-plane permission such as Storage Blob Data Reader."
    },
    {
      "id": "AZ104-R007",
      "t": "stg-access",
      "type": "s",
      "d": "storage",
      "q": "A principal has Storage Account Contributor on an account with shared key access enabled. Which security caveat matters?",
      "o": [
        "The role never exposes blob contents",
        "The principal may retrieve account keys and use Shared Key authorization to access data",
        "The role automatically grants Storage Blob Data Owner",
        "The principal can only read account tags"
      ],
      "a": 1,
      "x": "Management-plane key-list permissions can indirectly permit data access when shared key authentication is allowed."
    },
    {
      "id": "AZ104-R008",
      "t": "governance",
      "type": "s",
      "d": "identity",
      "q": "A resource group has a CanNotDelete lock. An authorized contributor tries to delete a VM in it but can still change VM settings. Why?",
      "o": [
        "CanNotDelete blocks deletes but permits permitted updates",
        "CanNotDelete grants Owner",
        "The lock applies only to disks",
        "Locks apply only to data-plane operations"
      ],
      "a": 0,
      "x": "Delete locks block deletion at the locked scope and descendants, not all changes."
    },
    {
      "id": "AZ104-R009",
      "t": "backup",
      "type": "s",
      "d": "monitor",
      "q": "A backup administrator must not be able to disable soft delete or stop protection and delete backup data without another team authorizing the operation. Which feature is designed for this?",
      "o": [
        "ReadOnly lock",
        "Resource Guard with multi-user authorization",
        "NSG flow logs",
        "Azure Policy audit"
      ],
      "a": 1,
      "x": "Azure Backup multi-user authorization uses Resource Guard to protect designated critical operations."
    },
    {
      "id": "AZ104-R010",
      "t": "governance",
      "type": "s",
      "d": "identity",
      "q": "A company wants an Azure Policy assignment to affect several subscriptions in the same management group, including newly added child subscriptions. Choose the best scope.",
      "o": [
        "Each VM separately",
        "The management group",
        "One storage account",
        "One resource group"
      ],
      "a": 1,
      "x": "Management group assignments inherit into child subscriptions and resources, subject to exclusions and applicability."
    },
    {
      "id": "AZ104-R011",
      "t": "vm",
      "type": "s",
      "d": "compute",
      "q": "A VM is moved from RG-Old to RG-New within the same subscription. Which statement is correct?",
      "o": [
        "Its resource ID remains unchanged",
        "Its resource ID changes because the resource-group segment changes",
        "Its VNet automatically changes",
        "Its region must change"
      ],
      "a": 1,
      "x": "ARM resource IDs contain the resource-group path. Moving resource groups changes that path but does not move the VM to another VNet."
    },
    {
      "id": "AZ104-R012",
      "t": "vm",
      "type": "s",
      "d": "compute",
      "q": "A workload must withstand an entire datacenter-zone failure within a region. Which placement is most appropriate?",
      "o": [
        "All VMs in one availability set",
        "VMs spread across availability zones",
        "All VMs in one update domain",
        "A ReadOnly lock"
      ],
      "a": 1,
      "x": "Availability zones provide physically separate locations within supported regions; availability sets address fault/update domains within a datacenter-scale placement model."
    },
    {
      "id": "AZ104-R013",
      "t": "vm",
      "type": "s",
      "d": "compute",
      "q": "An availability set has five update domains and ten evenly distributed VMs. During planned maintenance affecting one update domain, how many VMs could be unavailable under the stated distribution?",
      "o": [
        "1",
        "2",
        "5",
        "10"
      ],
      "a": 1,
      "x": "Ten VMs evenly spread over five update domains means two VMs per domain. This is a stipulated arithmetic scenario, not a universal VMSS default."
    },
    {
      "id": "AZ104-R014",
      "t": "vm",
      "type": "s",
      "d": "compute",
      "q": "Which Azure placement concept is primarily intended to separate VMs across underlying hardware failure boundaries?",
      "o": [
        "Update domains",
        "Fault domains",
        "Management groups",
        "Application security groups"
      ],
      "a": 1,
      "x": "Fault domains separate hardware failure domains; update domains coordinate planned maintenance."
    },
    {
      "id": "AZ104-R015",
      "t": "vm",
      "type": "s",
      "d": "compute",
      "q": "A VM is stopped from within its guest operating system but still shows Stopped, not Stopped (deallocated), in Azure. What is the main billing implication?",
      "o": [
        "Compute charges necessarily stop immediately",
        "Allocated compute capacity can continue to incur charges",
        "All managed disks are deleted",
        "Its public IP is guaranteed to be retained"
      ],
      "a": 1,
      "x": "Stopping the OS is different from Azure deallocation. Storage and other resources can still incur charges even after deallocation."
    },
    {
      "id": "AZ104-R016",
      "t": "vm",
      "type": "s",
      "d": "compute",
      "q": "A lab VM is deleted. Its managed disk remains because the disk deletion option was set to Detach. What should the administrator do to avoid unused disk charges?",
      "o": [
        "Nothing; deletion always removes disks",
        "Review and delete the orphaned disk if no longer needed",
        "Delete the VNet only",
        "Disable boot diagnostics"
      ],
      "a": 1,
      "x": "Disk deletion behavior depends on delete options. Detached disks persist and can incur storage charges."
    },
    {
      "id": "AZ104-R017",
      "t": "arm",
      "type": "s",
      "d": "compute",
      "q": "A Bicep template accepts an administrator password. Which declaration correctly marks it as sensitive?",
      "o": [
        "param adminPassword string",
        "@secure() followed by param adminPassword string",
        "@readonly() followed by param adminPassword string",
        "param adminPassword = secure()"
      ],
      "a": 1,
      "x": "Bicep uses the @secure() decorator on a string or object parameter."
    },
    {
      "id": "AZ104-R018",
      "t": "arm",
      "type": "s",
      "d": "compute",
      "q": "A Bicep array has four storage account suffixes. A resource declaration uses [for suffix in suffixes: {...}]. How many resource instances are described?",
      "o": [
        "One",
        "Two",
        "Four",
        "None unless a copy count is specified"
      ],
      "a": 2,
      "x": "A Bicep for-expression creates an instance per array element."
    },
    {
      "id": "AZ104-R019",
      "t": "appservice",
      "type": "s",
      "d": "compute",
      "q": "An Azure App Service must privately connect outbound to a database in a VNet. Users may still reach the app over its public endpoint. What feature primarily solves outbound connectivity?",
      "o": [
        "Private endpoint on the app",
        "Regional VNet integration",
        "Azure Bastion",
        "Application gateway WAF"
      ],
      "a": 1,
      "x": "App Service VNet integration is for outbound traffic from the app; a private endpoint provides private inbound access to the app."
    },
    {
      "id": "AZ104-R020",
      "t": "appservice",
      "type": "s",
      "d": "compute",
      "q": "A team wants to validate a new web app build at a separate hostname and then swap it into production with minimal interruption. Which capability fits?",
      "o": [
        "Deployment slots on a supporting App Service plan",
        "Azure Files snapshots",
        "VM availability sets",
        "A storage account failover"
      ],
      "a": 0,
      "x": "Deployment slots support staging and swap; plan support and slot-specific settings matter."
    },
    {
      "id": "AZ104-R021",
      "t": "appservice",
      "type": "s",
      "d": "compute",
      "q": "A web app must increase instance count automatically based on CPU metrics. Which approach meets this requirement?",
      "o": [
        "Manually increase instance count",
        "Configure autoscale on a supported App Service plan",
        "Use a Basic tier and assume automatic metric scaling",
        "Enable a resource lock"
      ],
      "a": 1,
      "x": "Metric-based autoscale requires a supporting plan and configured autoscale rules; manual scale-out is not autoscale."
    },
    {
      "id": "AZ104-R022",
      "t": "vnet",
      "type": "s",
      "d": "network",
      "q": "A VNet has 10.24.8.0/23. How many total IPv4 addresses does this address space contain?",
      "o": [
        "128",
        "256",
        "512",
        "1024"
      ],
      "a": 2,
      "x": "IPv4 address count is 2^(32-prefix), so /23 contains 512 addresses."
    },
    {
      "id": "AZ104-R023",
      "t": "vnet",
      "type": "s",
      "d": "network",
      "q": "VNet-A uses 10.40.0.0/16 and VNet-B uses 10.41.0.0/24. Do their address spaces overlap?",
      "o": [
        "Yes, because both begin with 10",
        "Yes, because /16 includes every 10.x address",
        "No, the /16 spans 10.40.0.0 through 10.40.255.255",
        "No, because different prefix lengths can never overlap"
      ],
      "a": 2,
      "x": "The second octet of a /16 is fixed. 10.41.0.0/24 lies outside 10.40.0.0/16."
    },
    {
      "id": "AZ104-R024",
      "t": "vnet",
      "type": "s",
      "d": "network",
      "q": "A VNet is 10.8.20.0/23 and already contains subnet 10.8.20.0/24. Which proposed subnet fits without overlap?",
      "o": [
        "10.8.20.0/23",
        "10.8.21.0/24",
        "10.8.20.128/25",
        "10.8.22.0/24"
      ],
      "a": 1,
      "x": "The /23 covers 10.8.20.0-10.8.21.255; its unused half is 10.8.21.0/24."
    },
    {
      "id": "AZ104-R025",
      "t": "vnet",
      "type": "s",
      "d": "network",
      "q": "A VNet has only 172.20.4.0/24 configured. An administrator proposes subnet 172.20.4.0/23. What happens?",
      "o": [
        "It is valid because /23 is more specific",
        "It is invalid because /23 is larger than the VNet address space",
        "Azure automatically expands the VNet",
        "It is valid if the subnet has no VMs"
      ],
      "a": 1,
      "x": "A /23 contains 512 addresses and cannot fit inside the 256-address /24 VNet space."
    },
    {
      "id": "AZ104-R026",
      "t": "vnet",
      "type": "s",
      "d": "network",
      "q": "An Azure subnet has prefix /27. How many IPv4 addresses are ordinarily available for resource assignment?",
      "o": [
        "32",
        "30",
        "27",
        "25"
      ],
      "a": 2,
      "x": "A /27 has 32 addresses; Azure reserves five per subnet, leaving 27 ordinarily usable."
    },
    {
      "id": "AZ104-R027",
      "t": "vnet",
      "type": "s",
      "d": "network",
      "q": "One VNet needs a web tier subnet, an app tier subnet, Azure Bastion, and an Azure VPN gateway. What is the minimum number of subnets under these requirements?",
      "o": [
        "2",
        "3",
        "4",
        "5"
      ],
      "a": 2,
      "x": "Web and app each require one; AzureBastionSubnet and GatewaySubnet must be dedicated, totaling four."
    },
    {
      "id": "AZ104-R028",
      "t": "dnslb",
      "type": "s",
      "d": "network",
      "q": "An Azure Load Balancer backend pool contains eligible VMs. Must all backend VMs belong to one availability set?",
      "o": [
        "Yes, always",
        "No, availability-set membership is not a universal prerequisite",
        "Yes, but only for Standard SKU",
        "Only if using an NSG"
      ],
      "a": 1,
      "x": "Availability sets are not a universal requirement for load balancer backend pools; eligibility depends on the load balancer configuration."
    },
    {
      "id": "AZ104-R029",
      "t": "dnslb",
      "type": "s",
      "d": "network",
      "q": "A storage account has a private endpoint at 10.60.1.5 and a private DNS zone linked only to VNet-A. A client in VNet-B resolves the storage hostname to a public address. What should be checked first?",
      "o": [
        "The VM resource-group name",
        "Private DNS zone linking or DNS forwarding for VNet-B",
        "Whether the blob is Hot tier",
        "Whether the VM has a resource lock"
      ],
      "a": 1,
      "x": "Private endpoint connectivity requires suitable DNS resolution from the client network; peering alone does not automatically link private DNS zones."
    },
    {
      "id": "AZ104-R030",
      "t": "vnet",
      "type": "s",
      "d": "network",
      "q": "An organization requires a storage service to be reachable at a private IP in its VNet, with public network access disabled. Which feature fits?",
      "o": [
        "Service endpoint only",
        "Private endpoint",
        "Public IP prefix",
        "Azure DNS public zone only"
      ],
      "a": 1,
      "x": "Private endpoints expose a private IP for the target service. Service endpoints do not create a private endpoint IP."
    },
    {
      "id": "AZ104-R031",
      "t": "vnet",
      "type": "s",
      "d": "network",
      "q": "Two VNets in separate Microsoft Entra tenants have nonoverlapping address spaces. The organization wants private connectivity without moving subscriptions. Which is a supported design?",
      "o": [
        "Move both VMs to one resource group",
        "Configure VNet-to-VNet VPN gateways and connections",
        "Change one VNet address space solely because tenants differ",
        "Enable a resource lock"
      ],
      "a": 1,
      "x": "VPN gateway connections can connect networks across subscriptions and tenants; nonoverlap is required for routing."
    },
    {
      "id": "AZ104-R032",
      "t": "stg-data",
      "type": "s",
      "d": "storage",
      "q": "Windows users need an SMB mapped drive for a shared departmental folder. Which Azure service is the natural choice?",
      "o": [
        "Azure Blob container",
        "Azure Files SMB share",
        "Azure Table Storage",
        "Azure Queue Storage"
      ],
      "a": 1,
      "x": "Azure Files supports SMB file shares and drive mapping; blob containers are object storage."
    },
    {
      "id": "AZ104-R033",
      "t": "stg-data",
      "type": "s",
      "d": "storage",
      "q": "A Windows user needs an Azure Files SMB drive to reconnect after signing in again. Which method is most suitable?",
      "o": [
        "AzCopy download",
        "Azure Storage Explorer",
        "A persistent net use mapping with suitable credentials and SMB connectivity",
        "An NFS mount on Windows without NFS support"
      ],
      "a": 2,
      "x": "A persistent SMB mapping, such as net use /persistent:yes with suitable authentication, is designed for reconnecting."
    },
    {
      "id": "AZ104-R034",
      "t": "stg-data",
      "type": "s",
      "d": "storage",
      "q": "An account default access tier is Hot. One block blob is explicitly set to Cool, while another inherits the default. The account default later changes to Cool. Which statement is correct?",
      "o": [
        "Both blob contents are rewritten",
        "The explicitly tiered blob retains its explicit tier; inherited tier follows the account default",
        "All blobs are archived",
        "Blob tier can only be changed at account level"
      ],
      "a": 1,
      "x": "Blob-level explicit access tiers are independent of the account default; changing tier does not alter file contents."
    },
    {
      "id": "AZ104-R035",
      "t": "stg-data",
      "type": "s",
      "d": "storage",
      "q": "A compliance file is stored as an archived block blob. An application needs to read its contents immediately. What is required first?",
      "o": [
        "Nothing; Archive is immediately online",
        "Rehydrate the blob to an online tier or use an appropriate copy rehydration workflow",
        "Convert it to an Azure file share",
        "Assign Reader on the resource group"
      ],
      "a": 1,
      "x": "Archived blob data is offline and must be rehydrated before ordinary reads."
    },
    {
      "id": "AZ104-R036",
      "t": "stg-access",
      "type": "s",
      "d": "storage",
      "q": "A storage account allows anonymous blob access at account level, but the target container is private. Can an anonymous user download its blobs solely because of the account setting?",
      "o": [
        "Yes",
        "No",
        "Only if they have Reader",
        "Only if the blob is Hot"
      ],
      "a": 1,
      "x": "Account-level permission to allow anonymous access does not itself make private containers public."
    },
    {
      "id": "AZ104-R037",
      "t": "stg-accounts",
      "type": "s",
      "d": "storage",
      "q": "An account uses locally redundant storage (LRS). Which description is correct?",
      "o": [
        "Three copies within one physical location in the primary region",
        "Six copies across two regions",
        "Three copies in three separate Azure regions",
        "One copy in each availability zone"
      ],
      "a": 0,
      "x": "LRS replicates data synchronously three times within a single physical location in the primary region."
    },
    {
      "id": "AZ104-R038",
      "t": "backup",
      "type": "s",
      "d": "monitor",
      "q": "An administrator wants Azure Backup protection for a specific Azure file share. Which target is protected?",
      "o": [
        "The entire storage account including all services",
        "The selected Azure file share",
        "Every blob in every container automatically",
        "The Azure subscription"
      ],
      "a": 1,
      "x": "Azure Files backup is configured for file shares, not as an indiscriminate whole-storage-account backup."
    },
    {
      "id": "AZ104-R039",
      "t": "stg-access",
      "type": "s",
      "d": "storage",
      "q": "A VM resolves a blob hostname to its private endpoint IP, but an HTTP request using a SAS URL returns 403 AuthenticationFailed with a signature mismatch. What should be investigated first?",
      "o": [
        "The VNet CIDR prefix",
        "SAS signature, scope, expiry, and URL target",
        "Availability zones",
        "The blob access tier"
      ],
      "a": 1,
      "x": "Successful private DNS resolution and a signature-mismatch response point toward authorization or URL signing, not a CIDR problem."
    },
    {
      "id": "AZ104-R040",
      "t": "monitor",
      "type": "s",
      "d": "monitor",
      "q": "Azure Monitor alerts must send an SMS to on-call staff and invoke an Automation runbook. Which component defines these notification/action receivers?",
      "o": [
        "Alert processing rule",
        "Action group",
        "Resource lock",
        "Data collection rule"
      ],
      "a": 1,
      "x": "Action groups contain notification and action receivers. Alert processing rules modify alert handling and can apply or suppress action groups."
    },
    {
      "id": "AZ104-R041",
      "t": "monitor",
      "type": "s",
      "d": "monitor",
      "q": "A team needs to suppress notifications for existing alerts during a planned maintenance window without deleting alert rules. What should they configure?",
      "o": [
        "Alert processing rule",
        "New resource group",
        "A VM extension",
        "A private endpoint"
      ],
      "a": 0,
      "x": "Alert processing rules can suppress notifications during defined schedules."
    },
    {
      "id": "AZ104-R042",
      "t": "monitor",
      "type": "s",
      "d": "monitor",
      "q": "A team creates a Log Analytics workspace to collect Azure Monitor logs. Must it first create a separate storage account to hold normal workspace log data?",
      "o": [
        "Yes, always",
        "No, a separate storage account is not required for ordinary workspace storage",
        "Yes, but only with LRS",
        "Only if the workspace has an NSG"
      ],
      "a": 1,
      "x": "Log Analytics uses the Azure Monitor workspace data platform; a separate customer storage account is not a baseline prerequisite."
    },
    {
      "id": "AZ104-R043",
      "t": "monitor",
      "type": "s",
      "d": "monitor",
      "q": "An administrator wants to specify which Windows event logs are collected by Azure Monitor Agent from a VM and where they are sent. What should they use?",
      "o": [
        "Data collection rule",
        "Resource Guard",
        "Azure Bastion",
        "Storage account lifecycle policy"
      ],
      "a": 0,
      "x": "A DCR defines collection sources, transformations where applicable, and destinations for Azure Monitor Agent."
    },
    {
      "id": "AZ104-R044",
      "t": "backup",
      "type": "s",
      "d": "monitor",
      "q": "A VM in East US needs Azure VM backup using a Recovery Services vault. Where should the vault normally reside?",
      "o": [
        "Any global region",
        "East US, matching the protected VM region",
        "Only the paired region",
        "Any resource group in a different tenant"
      ],
      "a": 1,
      "x": "For Azure VM backup, the Recovery Services vault and protected VM must be in the same region; cross-region restore is a separate feature."
    },
    {
      "id": "AZ104-R045",
      "t": "backup",
      "type": "s",
      "d": "monitor",
      "q": "A team wants to restore a VM backup to a new VM while retaining the existing production VM for comparison. Which approach fits?",
      "o": [
        "Replace existing disks",
        "Create a new VM from the recovery point",
        "Disable soft delete",
        "Delete the original VM first"
      ],
      "a": 1,
      "x": "Creating a new VM preserves the existing VM, unlike replacement-oriented restore options."
    },
    {
      "id": "AZ104-R046",
      "t": "backup",
      "type": "s",
      "d": "monitor",
      "q": "A vault administrator has Azure Backup Contributor but a protected critical operation requires authorization from a separate security team. Which mechanism explains this?",
      "o": [
        "Azure Monitor metrics",
        "Multi-user authorization using Resource Guard",
        "Azure Policy deny only",
        "Storage Blob Data Reader"
      ],
      "a": 1,
      "x": "Resource Guard-backed multi-user authorization introduces separation of duties for protected backup operations."
    },
    {
      "id": "AZ104-R047",
      "t": "containers",
      "type": "s",
      "d": "compute",
      "q": "An Azure Container Apps workload-profiles environment requires a dedicated infrastructure subnet. Which proposed size meets a /27 minimum while using the fewest addresses?",
      "o": [
        "/28",
        "/27",
        "/26",
        "/23"
      ],
      "a": 1,
      "x": "A /27 has 32 addresses and is the minimum for a workload-profiles environment under this stated requirement; environment type matters."
    },
    {
      "id": "AZ104-R048",
      "t": "rbac",
      "type": "s",
      "d": "identity",
      "q": "Which built-in Azure roles ordinarily permit creating Azure RBAC role assignments at their assigned scope?",
      "o": [
        "Reader and Contributor",
        "Owner and User Access Administrator",
        "Virtual Machine Contributor and Reader",
        "Storage Blob Data Reader and Contributor"
      ],
      "a": 1,
      "x": "Owner and User Access Administrator include role-assignment permissions; Role Based Access Control Administrator is another relevant role."
    },
    {
      "id": "AZ104-R049",
      "t": "nsg",
      "type": "s",
      "d": "network",
      "q": "An NSG has inbound Allow TCP 443 at priority 300 and Deny TCP 443 from the same source at priority 200. What happens to matching traffic?",
      "o": [
        "Allowed because Allow always wins",
        "Denied because lower numeric priority is evaluated first",
        "Both rules are ignored",
        "Allowed if the VM is in an availability zone"
      ],
      "a": 1,
      "x": "NSG rules process lower numeric priority values first; first matching rule wins."
    },
    {
      "id": "AZ104-R050",
      "t": "monitor",
      "type": "s",
      "d": "monitor",
      "q": "A team wants an alert when a VM CPU percentage stays above a threshold for five minutes. Which signal is the most direct?",
      "o": [
        "Azure Monitor metric alert",
        "Blob lifecycle rule",
        "Resource Guard",
        "Private DNS record"
      ],
      "a": 0,
      "x": "CPU percentage is a metric; metric alerts directly evaluate time-series metric conditions."
    }
  ],
  [
    {
      "id": "AZ104-C001",
      "t": "stg-access",
      "d": "storage",
      "type": "s",
      "q": "An account SAS contains ss=t, srt=o and sp=r. It is valid and the firewall permits access. Which operation is in scope?",
      "o": [
        "Download a blob",
        "Read an entity from a table",
        "List the tables in the account",
        "Update an entity"
      ],
      "a": 1,
      "x": "The service letter t selects Table, o selects objects such as entities, and r grants read. Listing tables needs service scope.",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/create-account-sas"
    },
    {
      "id": "AZ104-C002",
      "t": "stg-access",
      "d": "storage",
      "type": "s",
      "q": "A developer can download a known blob with an account SAS containing ss=b, srt=o and sp=rl. Listing blobs in the same container fails. What resource type must be added?",
      "o": [
        "Service (s)",
        "File (f)",
        "Container (c)",
        "Queue (q)"
      ],
      "a": 2,
      "x": "Listing the contents of a container operates on the container. The list permission alone cannot expand the resource types.",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/create-account-sas"
    },
    {
      "id": "AZ104-C003",
      "t": "stg-access",
      "d": "storage",
      "type": "s",
      "q": "A vendor gets an Azure Files SAS with read permission for report.csv. Which client action uses the token as intended?",
      "o": [
        "Send an HTTPS GET to the file URL with the SAS query string",
        "Use the SAS as the password in net use",
        "Paste the SAS into the server name for an SMB mount",
        "Use the SAS as a domain username"
      ],
      "a": 0,
      "x": "The SAS authorizes a File REST request. An SMB session needs its own supported credentials.",
      "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/authorization-for-the-azure-storage-services"
    },
    {
      "id": "AZ104-C004",
      "t": "stg-data",
      "d": "storage",
      "type": "s",
      "q": "A Windows PC can mount a share manually. You want the drive mapping to be restored at the next sign-in. Which net use option controls this?",
      "o": [
        "/savecred alone",
        "/delete",
        "/persistent:yes",
        "/persistent:no"
      ],
      "a": 2,
      "x": "Persistence tells Windows to reconnect the mapping. Remembering a credential is a separate concern.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-how-to-use-files-windows"
    },
    {
      "id": "AZ104-C005",
      "t": "stg-data",
      "d": "storage",
      "type": "s",
      "q": "A laptop downloads files over HTTPS from an Azure storage account, but its SMB mount times out on a home network. Which connectivity test is most useful first?",
      "o": [
        "Test TCP 443 to the blob endpoint",
        "Test UDP 53 to the web app",
        "Test TCP 445 to the file endpoint",
        "Test TCP 3389 to the storage account"
      ],
      "a": 2,
      "x": "Direct SMB needs TCP 445. A successful HTTPS request checks a different port and may use a different endpoint.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-how-to-use-files-windows"
    },
    {
      "id": "AZ104-C006",
      "t": "stg-access",
      "d": "storage",
      "type": "s",
      "q": "Sam is Owner of a storage account. Shared Key access is disabled. What is the narrowest additional assignment that lets Sam download blobs from just the reports container with Entra ID?",
      "o": [
        "Storage Blob Data Reader on reports",
        "Reader on the account",
        "Storage Account Contributor on the account",
        "Storage Blob Data Owner on the subscription"
      ],
      "a": 0,
      "x": "The management role does not grant blob data reads. Assign the read-only data role at the container.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access"
    },
    {
      "id": "AZ104-C007",
      "t": "stg-access",
      "d": "storage",
      "type": "s",
      "q": "Several user delegation SAS URLs were exposed. One was signed with each of two active delegation keys. What invalidates both sets before expiry?",
      "o": [
        "Rotate the primary account key",
        "Delete one stored access policy",
        "Revoke user delegation keys on the account",
        "Remove anonymous container access"
      ],
      "a": 2,
      "x": "A user delegation SAS uses a delegation key. Account key rotation targets a different signing mechanism.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-user-delegation-sas-create-cli"
    },
    {
      "id": "AZ104-C008",
      "t": "stg-accounts",
      "d": "storage",
      "type": "s",
      "q": "A new storage account must use a customer-managed key from the moment it is created. Which identity can be granted vault access before the account exists?",
      "o": [
        "The new account’s future system-assigned identity",
        "A local user of the new account",
        "A SAS generated by the vault",
        "A precreated user-assigned managed identity"
      ],
      "a": 3,
      "x": "A user-assigned identity exists independently. Grant it the required key access before creating the account.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/customer-managed-keys-configure-new-account"
    },
    {
      "id": "AZ104-C009",
      "t": "stg-accounts",
      "d": "storage",
      "type": "s",
      "q": "A general-purpose v2 account contains archived block blobs. A team wants to switch to zone redundancy. What must be addressed first?",
      "o": [
        "Rehydrate or relocate the archived data to a compatible account",
        "Change only the default access tier to Hot",
        "Enable anonymous access for archived blobs",
        "Add a second private endpoint"
      ],
      "a": 0,
      "x": "Zone-redundant options do not support Archive. Changing an account default does not rehydrate explicitly archived blobs.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy-change-faq"
    },
    {
      "id": "AZ104-C010",
      "t": "stg-accounts",
      "d": "storage",
      "type": "s",
      "q": "An application must read a secondary endpoint during a regional outage and also needs zone redundancy in the primary region. Which redundancy option meets both needs?",
      "o": [
        "GZRS",
        "RA-GZRS",
        "RA-GRS",
        "ZRS"
      ],
      "a": 1,
      "x": "GZRS supplies both zone and geographic replication. The RA variant also exposes the read-only secondary before failover.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
    },
    {
      "id": "AZ104-C011",
      "t": "stg-data",
      "d": "storage",
      "type": "s",
      "q": "The default tier changes from Hot to Cool. Blob A inherits its tier and blob B was explicitly set to Hot. What happens to their effective tiers?",
      "o": [
        "Both become Cool",
        "A stays Hot and B becomes Cool",
        "Both stay Hot",
        "A becomes Cool and B stays Hot"
      ],
      "a": 3,
      "x": "An account default affects inferred tiers. An explicit per-blob setting overrides that default.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
    },
    {
      "id": "AZ104-C012",
      "t": "stg-data",
      "d": "storage",
      "type": "s",
      "q": "A GPv2 block blob spends 18 full days in Cool and is then deleted. Assuming a 30-day minimum, how many days of early deletion charges remain?",
      "o": [
        "0",
        "18",
        "12",
        "30"
      ],
      "a": 2,
      "x": "Subtract the 18 days already billed from 30. The minimum is a billing rule, not a deletion lock.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
    },
    {
      "id": "AZ104-C013",
      "t": "stg-data",
      "d": "storage",
      "type": "s",
      "q": "A service must return a blob immediately on demand. Which tier would require a separate rehydration step before the content could be read?",
      "o": [
        "Cold",
        "Cool",
        "Archive",
        "Hot"
      ],
      "a": 2,
      "x": "Hot, Cool and Cold are online. Archived content must first return to an online tier.",
      "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview"
    },
    {
      "id": "AZ104-C014",
      "t": "stg-accounts",
      "d": "storage",
      "type": "s",
      "q": "A team wants the existing storage account to serve from another Azure region. Which approach actually places its data in a newly chosen region?",
      "o": [
        "Move the account to a resource group located there",
        "Rename its resource group",
        "Set the default tier to Hot",
        "Create a destination account there and migrate the data"
      ],
      "a": 3,
      "x": "Resource group location controls metadata. A resource group move does not relocate stored data."
    },
    {
      "id": "AZ104-C015",
      "t": "rbac",
      "d": "identity",
      "type": "s",
      "q": "A role grants blob reads. An administrator adds a condition restricting reads to blobs tagged Department=Finance. What does the condition do?",
      "o": [
        "Creates a new role assignment for every tag",
        "Narrows the existing grant using attributes",
        "Grants write access to matching blobs",
        "Changes the user’s Entra department"
      ],
      "a": 1,
      "x": "An Azure ABAC condition filters when the role assignment applies. It cannot add a missing permission.",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/conditions-overview"
    },
    {
      "id": "AZ104-C016",
      "t": "rbac",
      "d": "identity",
      "type": "s",
      "q": "A user has a conditional blob read assignment for Finance and an unconditional blob read assignment at the parent scope. No deny assignment applies. Can they read an HR blob?",
      "o": [
        "No, the narrower condition overrides all grants",
        "No, tags always take priority over inherited roles",
        "Yes, through the unconditional grant",
        "Only after removing the Finance tag"
      ],
      "a": 2,
      "x": "A condition limits its own assignment. A separate applicable grant can independently authorize the read.",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/conditions-overview"
    },
    {
      "id": "AZ104-C017",
      "t": "groups",
      "d": "identity",
      "type": "s",
      "q": "A licensed security group contains Alex directly and Team-B as a nested group. Jo is only a member of Team-B. Who receives a license from the parent group, assuming eligible users and enough licenses?",
      "o": [
        "Alex only",
        "Jo only",
        "Both users",
        "Neither user"
      ],
      "a": 0,
      "x": "Group-based licensing processes direct user members. Nesting another group does not extend the assignment to its users.",
      "learn": "https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing"
    },
    {
      "id": "AZ104-C018",
      "t": "groups",
      "d": "identity",
      "type": "s",
      "q": "An administrator tries to add a security group as a member of a Microsoft 365 group. What change keeps the Microsoft 365 group and gives its intended users membership?",
      "o": [
        "Make the security group mail-enabled first",
        "Add the users as individual members",
        "Assign a subscription role to the security group",
        "Convert the security group to a distribution list first"
      ],
      "a": 1,
      "x": "Microsoft 365 groups take users as members. Changing the nested group’s mail settings does not make it a user."
    },
    {
      "id": "AZ104-C019",
      "t": "entra",
      "d": "identity",
      "type": "s",
      "q": "Password hash synchronization already lets staff use their on-premises password in the cloud. Cloud password resets still fail to update the local directory. Which feature addresses the missing direction?",
      "o": [
        "Pass-through authentication",
        "Seamless single sign-on",
        "Dynamic membership",
        "Password writeback"
      ],
      "a": 3,
      "x": "Password hash synchronization sends hashes toward Entra ID. Writeback carries a supported cloud password change back to the local directory."
    },
    {
      "id": "AZ104-C020",
      "t": "governance",
      "d": "identity",
      "type": "s",
      "q": "Two teams need separate policies to apply to the same subscription. They propose placing it directly under two sibling management groups. Which design works?",
      "o": [
        "Give the subscription two direct parents",
        "Nest the subscription inside another subscription",
        "Keep one parent and assign the additional policy at subscription scope",
        "Put each resource group under a separate management group"
      ],
      "a": 2,
      "x": "A subscription has one direct management group parent. Additional policy assignments can be made at the subscription."
    },
    {
      "id": "AZ104-C021",
      "t": "governance",
      "d": "identity",
      "type": "s",
      "q": "An inherited CanNotDelete lock protects a storage account. A data-plane client has permission to delete a blob. What does the lock itself prevent?",
      "o": [
        "Deleting the blob through the Blob service",
        "Reading a blob with Entra ID",
        "Deleting the account through Resource Manager",
        "Changing every blob access tier"
      ],
      "a": 2,
      "x": "Resource locks apply to control-plane operations. Protect blob contents separately through data protection and data permissions.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
    },
    {
      "id": "AZ104-C022",
      "t": "governance",
      "d": "identity",
      "type": "s",
      "q": "A modify policy copies CostCenter from resource groups. New VMs get the tag but older VMs remain untagged. The assignment identity already has the necessary permissions. What should you start?",
      "o": [
        "A policy exemption",
        "A remediation task",
        "An additional compliance scan alone",
        "A role access review"
      ],
      "a": 1,
      "x": "A scan identifies noncompliance. Remediation applies the permitted modifications to existing resources."
    },
    {
      "id": "AZ104-C023",
      "t": "governance",
      "d": "identity",
      "type": "s",
      "q": "VMs can be in any supported region, but resource group metadata must reside only in two approved regions. Which built-in policy best matches the requirement?",
      "o": [
        "Allowed virtual machine size SKUs",
        "Allowed locations for resource groups",
        "Allowed resource types",
        "Require a tag on resources"
      ],
      "a": 1,
      "x": "Resource groups have their own metadata location. Use the location policy specifically targeting groups."
    },
    {
      "id": "AZ104-C024",
      "t": "rbac",
      "d": "identity",
      "type": "s",
      "q": "A team lead may grant one approved VM role in RG-East. Giving unrestricted role assignment rights is prohibited. Which solution limits both scope and the grantable role?",
      "o": [
        "Assign Contributor on RG-East",
        "Assign Role Based Access Control Administrator on RG-East with a role assignment condition",
        "Assign User Access Administrator on the entire subscription without conditions",
        "Assign Virtual Machine Contributor on the VM"
      ],
      "a": 1,
      "x": "The scope limits where delegation applies. A condition can restrict which role definitions the delegate may assign.",
      "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/conditions-overview"
    },
    {
      "id": "AZ104-C025",
      "t": "vm",
      "d": "compute",
      "type": "s",
      "q": "A parallel workload uses tightly coupled VMs. The design goal is low physical network latency between them within a region. Which feature specifically targets that goal?",
      "o": [
        "Availability set",
        "Azure Policy initiative",
        "Management group",
        "Proximity placement group"
      ],
      "a": 3,
      "x": "Proximity placement groups try to place compute resources physically close together. Fault isolation serves a different goal.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/co-location"
    },
    {
      "id": "AZ104-C026",
      "t": "vm",
      "d": "compute",
      "type": "s",
      "q": "A region has 30 unused total vCPUs. The selected VM family has only two unused vCPUs and the requested size needs four. What should you request to keep the selected family and size?",
      "o": [
        "An increase only to the total regional vCPU quota",
        "More update domains",
        "A larger OS disk",
        "A family-specific vCPU quota increase"
      ],
      "a": 3,
      "x": "Both the regional quota and family quota must allow the deployment. Here only the family limit is exhausted."
    },
    {
      "id": "AZ104-C027",
      "t": "vm",
      "d": "compute",
      "type": "s",
      "q": "A maintenance event restarts all VMs in one update domain of an availability set. Where should a second instance be placed to avoid that same planned restart?",
      "o": [
        "The same update domain with another subnet",
        "A different resource group in the same update domain",
        "A different update domain",
        "The same update domain with another managed disk"
      ],
      "a": 2,
      "x": "Planned maintenance is coordinated by update domain. Fault domains address shared hardware exposure."
    },
    {
      "id": "AZ104-C028",
      "t": "vm",
      "d": "compute",
      "type": "s",
      "q": "A stopped VM still shows Stopped (allocated). Which action ends its compute allocation while keeping the VM definition?",
      "o": [
        "Deallocate the VM",
        "Disconnect its NIC",
        "Remove the public IP",
        "Shut down the guest again"
      ],
      "a": 0,
      "x": "Deallocation releases compute capacity. Persisted disks and other separately billed resources can still incur charges."
    },
    {
      "id": "AZ104-C029",
      "t": "vm",
      "d": "compute",
      "type": "s",
      "q": "A VM must be redeployed into a different VNet. You have a backup and can schedule downtime. Which approach preserves its operating system and data?",
      "o": [
        "Change the existing NIC’s subnet directly to a different VNet",
        "Move the VM to a resource group named after the target VNet",
        "Recreate the VM with retained disks and a NIC in the target VNet",
        "Peer the VNets and delete the original subnet"
      ],
      "a": 2,
      "x": "A NIC stays in its VNet. Retaining the disks lets you recreate the compute instance on a new network."
    },
    {
      "id": "AZ104-C030",
      "t": "containers",
      "d": "compute",
      "type": "s",
      "q": "Two Linux containers in Azure Container Instances need a shared lifecycle and local communication. How can one reach the other without a public endpoint?",
      "o": [
        "Use the same image tag in separate groups",
        "Put each in a different subscription",
        "Place them in one container group and use localhost on distinct ports",
        "Assign both containers the same listening port on the shared IP"
      ],
      "a": 2,
      "x": "Containers in one group share networking. Distinct listening ports allow them to communicate locally.",
      "learn": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-container-groups"
    },
    {
      "id": "AZ104-C031",
      "t": "containers",
      "d": "compute",
      "type": "s",
      "q": "An ACI design requires a Windows container and a Linux sidecar to run together as one multi-container group. What should you change?",
      "o": [
        "Enable a second public IP on the group",
        "Put both images in the same registry",
        "Increase the Windows container CPU count",
        "Use a Linux-compatible main image or separate the workloads into groups"
      ],
      "a": 3,
      "x": "ACI multi-container groups support Linux. A shared registry cannot change host OS compatibility.",
      "learn": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-container-groups"
    },
    {
      "id": "AZ104-C032",
      "t": "appservice",
      "d": "compute",
      "type": "s",
      "q": "An app is on a Basic App Service plan. It needs a staging slot and metric-based autoscale with the lowest suitable tier among the choices. What should you do?",
      "o": [
        "Scale out Basic to three instances",
        "Add an App Service domain",
        "Scale down to Shared",
        "Scale up to Standard"
      ],
      "a": 3,
      "x": "A tier change unlocks deployment slots and autoscale. Adding instances alone leaves the tier unchanged.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "AZ104-C033",
      "t": "appservice",
      "d": "compute",
      "type": "s",
      "q": "A staging app must keep its test database connection after a slot swap. Which setting should you apply before swapping?",
      "o": [
        "Mark the connection string as a deployment slot setting",
        "Add one more production instance",
        "Configure an inbound access restriction",
        "Turn on Always On"
      ],
      "a": 0,
      "x": "A slot-specific setting stays with its slot. This keeps the test connection separate from production.",
      "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
    },
    {
      "id": "AZ104-C034",
      "t": "appservice",
      "d": "compute",
      "type": "s",
      "q": "An app can reach a private database through regional VNet integration. Clients must now connect privately to the app itself. Which additional feature provides that inbound address?",
      "o": [
        "A second outbound integration subnet",
        "An autoscale rule",
        "An App Service private endpoint with appropriate DNS",
        "A deployment slot"
      ],
      "a": 2,
      "x": "VNet integration handles outbound calls. A private endpoint supplies a private inbound path to the app."
    },
    {
      "id": "AZ104-C035",
      "t": "arm",
      "d": "compute",
      "type": "s",
      "q": "A delivery pipeline accepts ARM template JSON only. The repository contains main.bicep. Which command produces the template locally without deploying it?",
      "o": [
        "az bicep decompile --file main.json",
        "az deployment group create --template-file main.bicep",
        "az bicep version",
        "az bicep build --file main.bicep"
      ],
      "a": 3,
      "x": "Build compiles Bicep to JSON. Decompile goes the other direction, and deployment commands change resources."
    },
    {
      "id": "AZ104-C036",
      "t": "dnslb",
      "d": "network",
      "type": "s",
      "q": "A VM already has its own public IP. It must also receive private application traffic from an internal Standard Load Balancer. Which address belongs in an IP-based backend pool in the same VNet?",
      "o": [
        "The VM’s public IP",
        "The load balancer frontend IP",
        "The subnet’s default gateway",
        "The VM’s private IP"
      ],
      "a": 3,
      "x": "The backend pool targets a private address. A separate public IP on the VM does not become the internal load balancer’s backend address."
    },
    {
      "id": "AZ104-C037",
      "t": "dnslb",
      "d": "network",
      "type": "s",
      "q": "After a restrictive NSG change, every backend fails its load balancer HTTP probe. Each VM still returns HTTP 200 locally. What should you allow before the deny rule?",
      "o": [
        "Inbound traffic from AzureLoadBalancer to the probe port",
        "Outbound traffic to AzureCloud on every port",
        "Inbound Internet traffic to the management port",
        "Inbound DNS traffic from the gateway subnet"
      ],
      "a": 0,
      "x": "The probe must reach its configured port. The AzureLoadBalancer service tag identifies the platform probe source.",
      "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview"
    },
    {
      "id": "AZ104-C038",
      "t": "dnslb",
      "d": "network",
      "type": "s",
      "q": "New A records in an Azure public DNS zone answer correctly when queried directly. Internet resolvers still use the previous provider after caches expire. What should you inspect?",
      "o": [
        "The VM’s private IP assignment",
        "The VNet link registration flag",
        "The authoritative name server delegation at the registrar",
        "An outbound NSG rule on the web VM"
      ],
      "a": 2,
      "x": "Public resolvers follow the parent delegation. Correct records at an undelegated provider are invisible to normal resolution."
    },
    {
      "id": "AZ104-C039",
      "t": "dnslb",
      "d": "network",
      "type": "s",
      "q": "VNet-B is linked to a private DNS zone. Its VMs resolve existing records, but new VM names never appear automatically. No other registration zone exists for that VNet. What should you change?",
      "o": [
        "Enable auto-registration on the VNet link",
        "Create a public CNAME for every VM",
        "Enable gateway transit on a peering",
        "Change the DNS zone’s resource group"
      ],
      "a": 0,
      "x": "A resolution-only link allows lookups. Registration on the link adds records for eligible VMs."
    },
    {
      "id": "AZ104-C040",
      "t": "vnet",
      "d": "network",
      "type": "s",
      "q": "A VNet is 10.12.8.0/22. Subnets already occupy 10.12.8.0/23 and 10.12.10.0/24. Which /24 remains available?",
      "o": [
        "10.12.11.0/24",
        "10.12.9.0/24",
        "10.12.12.0/24",
        "10.12.10.0/24"
      ],
      "a": 0,
      "x": "The /22 spans third octets 8 through 11. The /23 takes 8 and 9, and the existing /24 takes 10."
    },
    {
      "id": "AZ104-C041",
      "t": "vnet",
      "d": "network",
      "type": "s",
      "q": "An ordinary Azure IPv4 subnet must fit 28 VM private IPs. Which is the smallest prefix listed that works after Azure reservations?",
      "o": [
        "/27",
        "/28",
        "/25",
        "/26"
      ],
      "a": 3,
      "x": "A /27 leaves 27 usable addresses after five reservations. A /26 leaves 59 and is smaller than a /25."
    },
    {
      "id": "AZ104-C042",
      "t": "vnet",
      "d": "network",
      "type": "s",
      "q": "An effective route table includes 0.0.0.0/0 to a firewall, 10.0.0.0/8 to the VNet, and 10.7.4.0/24 to None. Where does 10.7.4.20 go?",
      "o": [
        "It goes to the firewall",
        "It is dropped",
        "It follows the /8 route",
        "It goes directly to the internet"
      ],
      "a": 1,
      "x": "Longest prefix wins. The /24 is the most specific match, and a None next hop discards packets."
    },
    {
      "id": "AZ104-C043",
      "t": "vnet",
      "d": "network",
      "type": "s",
      "q": "A subnet needs a storage service endpoint for access to accounts across Azure regions. It currently has Microsoft.Storage enabled. Which endpoint configuration targets all Azure regions?",
      "o": [
        "Replace it with Microsoft.Storage.Global",
        "Add Microsoft.Storage.Global alongside Microsoft.Storage on that subnet",
        "Replace it with Microsoft.Sql",
        "Enable only Azure DNS auto-registration"
      ],
      "a": 0,
      "x": "The global Storage endpoint covers cross-region access. The regional and global Storage endpoint types cannot coexist on one subnet.",
      "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
    },
    {
      "id": "AZ104-C044",
      "t": "nsg",
      "d": "network",
      "type": "s",
      "q": "A subnet NSG permits TCP 443. The destination NIC’s NSG denies TCP 443. Both rules match a new inbound flow. What is the result?",
      "o": [
        "Allowed because the subnet is evaluated first",
        "Denied because both NSGs must permit it",
        "Allowed if the subnet rule has a lower priority number",
        "Allowed because the NIC has a private IP"
      ],
      "a": 1,
      "x": "Each associated NSG evaluates independently. Priority numbers do not compete across different groups."
    },
    {
      "id": "AZ104-C045",
      "t": "nsg",
      "d": "network",
      "type": "s",
      "q": "The database NSG permits a web application security group as its source. A new VM joins the same VNet and should match that rule without editing the NSG. What should be added to the group?",
      "o": [
        "The VM’s resource group",
        "The load balancer frontend",
        "The web VM’s OS disk",
        "The web VM’s NIC IP configuration"
      ],
      "a": 3,
      "x": "Application security groups represent network interface IP configurations. Membership keeps the rule stable when servers change."
    },
    {
      "id": "AZ104-C046",
      "t": "monitor",
      "d": "monitor",
      "type": "s",
      "q": "Maintenance starts every Sunday at 02:00. The team wants fired alerts retained in Azure Monitor without paging on-call staff during that hour. Which feature fits?",
      "o": [
        "A scheduled alert processing rule suppressing action groups",
        "A recurring deletion of the alert rule",
        "A data collection rule dropping all events",
        "A permanently empty action group"
      ],
      "a": 0,
      "x": "Processing rules can suppress actions on a schedule while leaving the fired alert available for review.",
      "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
    },
    {
      "id": "AZ104-C047",
      "t": "monitor",
      "d": "monitor",
      "type": "s",
      "q": "A Windows VM sends every event to a workspace, increasing ingestion costs. Only selected event IDs should be collected. Where should you filter them before ingestion with Azure Monitor Agent?",
      "o": [
        "A workbook query",
        "An action group email setting",
        "A dashboard time filter",
        "The data collection rule’s Windows event source"
      ],
      "a": 3,
      "x": "The agent follows the collection rule. Filtering a view changes what you see after ingestion."
    },
    {
      "id": "AZ104-C048",
      "t": "monitor",
      "d": "monitor",
      "type": "s",
      "q": "A VM usually sends a Heartbeat record every minute. You need a notification when it has sent none for ten minutes. Which approach directly tests that absence?",
      "o": [
        "A CPU alert above 90 percent",
        "An Activity Log alert for resource group deletion",
        "An action group with no alert rule",
        "A scheduled log search alert counting Heartbeat rows for that VM over ten minutes and firing below one"
      ],
      "a": 3,
      "x": "A count query over a fixed interval can report zero. A silent machine need not generate a CPU spike or a deletion event."
    },
    {
      "id": "AZ104-C049",
      "t": "backup",
      "d": "monitor",
      "type": "s",
      "q": "A VM’s application files were corrupted. The original managed VM still exists and is eligible for disk replacement. You want recovery-point disk contents while keeping the current VM and NIC. Which restore option fits?",
      "o": [
        "Create a new virtual machine",
        "Replace existing disks",
        "Restore disks only and take no further action",
        "Restore the resource group template only"
      ],
      "a": 1,
      "x": "Replace existing swaps the disks on the existing VM. It does not recreate the VM’s entire surrounding network or reverse unrelated settings.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
    },
    {
      "id": "AZ104-C050",
      "t": "backup",
      "d": "monitor",
      "type": "s",
      "q": "You need a recovery-point copy of a data disk for offline inspection. The production VM must keep its current disks and no new VM should be created automatically. Which Azure Backup option fits?",
      "o": [
        "Replace existing disks",
        "Create a new virtual machine",
        "Restore disks",
        "Stop protection and delete backup data"
      ],
      "a": 2,
      "x": "Restore disks makes recovered disks available separately. You can attach a recovered disk to a suitable inspection VM later.",
      "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms"
    }
  ]
];
