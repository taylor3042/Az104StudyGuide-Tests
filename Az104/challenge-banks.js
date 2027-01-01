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

patrolChallenges.push([
  {
    "id": "AZ104-C3-001",
    "t": "groups",
    "type": "s",
    "d": "identity",
    "q": "Northwind acquired a courier business with 240 employees. Both companies now share one Microsoft Entra tenant. The courier division still uses its original email domain, and its Azure subscription is billed separately. Ann manages six dispatchers. Two of those dispatchers supervise additional drivers. A security group must follow changes in the directory and include Ann’s immediate reports and Ann herself, without including indirect reports. What should you configure?",
    "o": [
      "A device rule using the registered owner",
      "A dynamic Direct Reports rule using Ann’s object ID",
      "A department rule for every employee in Dispatch",
      "An assigned group owned by Ann"
    ],
    "a": 1,
    "x": "The Direct Reports rule uses the manager relationship and includes the manager. It does not recursively include lower levels.",
    "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
  },
  {
    "id": "AZ104-C3-002",
    "t": "groups",
    "type": "s",
    "d": "identity",
    "q": "Northwind acquired a courier business with 240 employees. Both companies now share one Microsoft Entra tenant. The courier division still uses its original email domain, and its Azure subscription is billed separately. Licenses are assigned to the Dispatch security group. Karim belongs directly to Dispatch. Lee belongs only to Drivers, a security group nested inside Dispatch. Both users have a valid usage location. Which users receive the license from this assignment alone?",
    "o": [
      "Both Karim and Lee",
      "Neither user until a license is assigned directly",
      "Karim only",
      "Lee only"
    ],
    "a": 2,
    "x": "Group licensing processes direct users. Nesting Drivers does not pass the assignment to Lee.",
    "learn": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced"
  },
  {
    "id": "AZ104-C3-003",
    "t": "groups",
    "type": "s",
    "d": "identity",
    "q": "Northwind acquired a courier business with 240 employees. Both companies now share one Microsoft Entra tenant. The courier division still uses its original email domain, and its Azure subscription is billed separately. An administrator accidentally deletes a cloud security group and a Microsoft 365 group. Both are visible under Deleted groups ten days later. Applications reference the original object IDs. What is the least disruptive recovery action?",
    "o": [
      "Restore only the Microsoft 365 group and recreate the security group",
      "Create groups with the old display names",
      "Create two new groups and copy the old mail aliases",
      "Restore both objects from Deleted groups"
    ],
    "a": 3,
    "x": "Eligible deleted groups are recoverable for 30 days. Recreating a name produces a new identity.",
    "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-restore-deleted"
  },
  {
    "id": "AZ104-C3-004",
    "t": "groups",
    "type": "s",
    "d": "identity",
    "q": "Northwind acquired a courier business with 240 employees. Both companies now share one Microsoft Entra tenant. The courier division still uses its original email domain, and its Azure subscription is billed separately. The dispatchers need a shared mailbox and calendar. A Microsoft 365 group already exists. Staff change departments regularly and the department attribute is authoritative. The tenant has the necessary licenses. How should you maintain membership with the least ongoing work?",
    "o": [
      "Nest the Dispatch security group in the Microsoft 365 group",
      "Use a dynamic device group based on ownership",
      "Make the Dispatch security group the mailbox owner",
      "Use dynamic user membership based on department"
    ],
    "a": 3,
    "x": "A Microsoft 365 group accepts users as members. A dynamic user rule keeps the roster current without nesting a group.",
    "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
  },
  {
    "id": "AZ104-C3-005",
    "t": "entra",
    "type": "s",
    "d": "identity",
    "q": "Northwind acquired a courier business with 240 employees. Both companies now share one Microsoft Entra tenant. The courier division still uses its original email domain, and its Azure subscription is billed separately. Office users are synchronized from Active Directory Domain Services. They can complete cloud password reset verification, but their new password must also work on domain-joined desktops when connected to the office. Which integration feature is required?",
    "o": [
      "Password writeback",
      "Password hash synchronization alone",
      "Seamless single sign-on alone",
      "Device writeback"
    ],
    "a": 0,
    "x": "Writeback sends the new password to the on-premises directory. Hash synchronization primarily moves password hashes in the opposite direction.",
    "learn": "https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-writeback"
  },
  {
    "id": "AZ104-C3-006",
    "t": "rbac",
    "type": "m",
    "d": "identity",
    "q": "A research organization places subscriptions Lab and Reporting under management group Science. Lab contains RG-VM and RG-Data. Reporting contains a dashboard used by external reviewers. All resource groups use matching cost tags. Mina has Reader at Science and Virtual Machine Contributor at RG-VM. No deny assignments apply. She must restart a VM in RG-VM and inspect a VM in Reporting. Which two actions are authorized by these assignments? Select two.",
    "o": [
      "Restart the VM in Reporting",
      "Delete RG-Data",
      "Restart the VM in RG-VM",
      "Read the VM configuration in Reporting",
      "Assign VM Contributor in RG-VM"
    ],
    "a": [
      2,
      3
    ],
    "x": "The management group grant flows down to both subscriptions. The VM management role adds permissions only in RG-VM.",
    "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions"
  },
  {
    "id": "AZ104-C3-007",
    "t": "rbac",
    "type": "s",
    "d": "identity",
    "q": "A research organization places subscriptions Lab and Reporting under management group Science. Lab contains RG-VM and RG-Data. Reporting contains a dashboard used by external reviewers. All resource groups use matching cost tags. A team lead should grant only Virtual Machine Contributor to approved user accounts within RG-VM. The lead must be unable to grant Owner or delegate this privilege to another administrator. Which assignment best meets the requirement?",
    "o": [
      "Virtual Machine Contributor at Lab",
      "Unrestricted User Access Administrator at Science",
      "Role Based Access Control Administrator at RG-VM with an assignment condition restricting roles and principals",
      "Unrestricted Owner at RG-VM"
    ],
    "a": 2,
    "x": "A constrained delegation role can limit which role IDs and principals the lead may manage. Scope alone does not limit which roles can be assigned.",
    "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/delegate-role-assignments-overview"
  },
  {
    "id": "AZ104-C3-008",
    "t": "governance",
    "type": "s",
    "d": "identity",
    "q": "A research organization places subscriptions Lab and Reporting under management group Science. Lab contains RG-VM and RG-Data. Reporting contains a dashboard used by external reviewers. All resource groups use matching cost tags. A custom policy definition saved in Lab is needed in both subscriptions. The cloud team wants a single assignment that also covers subscriptions later placed under Science. Where should the definition and assignment reside?",
    "o": [
      "Define at Reporting and assign at Lab",
      "Create the definition at RG-Data and assign at Lab",
      "Define and assign at Science",
      "Define at Lab and assign at Science"
    ],
    "a": 2,
    "x": "A definition is available at its location and below. The common management group covers both subscriptions and future children.",
    "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/definition-structure-basics"
  },
  {
    "id": "AZ104-C3-009",
    "t": "governance",
    "type": "s",
    "d": "identity",
    "q": "A research organization places subscriptions Lab and Reporting under management group Science. Lab contains RG-VM and RG-Data. Reporting contains a dashboard used by external reviewers. All resource groups use matching cost tags. The lab records a CostCenter tag on each resource group. Researchers deploy new resources using several tools. New taggable resources missing CostCenter must receive the parent value without overwriting valid exceptions. What should you assign?",
    "o": [
      "An Audit policy checking the tag name",
      "A Deny policy requiring an explicit value",
      "A subscription budget grouped by tag",
      "A Modify policy that inherits the group tag if missing"
    ],
    "a": 3,
    "x": "Tags do not automatically propagate. A conditional Modify effect can add the missing value during deployment.",
    "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/tutorials/govern-tags"
  },
  {
    "id": "AZ104-C3-010",
    "t": "governance",
    "type": "s",
    "d": "identity",
    "q": "A research organization places subscriptions Lab and Reporting under management group Science. Lab contains RG-VM and RG-Data. Reporting contains a dashboard used by external reviewers. All resource groups use matching cost tags. Last week a policy began adding missing cost tags to new resources. Compliance now reports 320 older resources as noncompliant. The assignment already has a managed identity with the necessary role. How should you correct the existing resources without redeploying them?",
    "o": [
      "Create a remediation task against the Modify assignment",
      "Start another compliance scan only",
      "Change the policy effect to Audit",
      "Remove and reapply the resource group tags"
    ],
    "a": 0,
    "x": "Evaluation identifies drift. Remediation uses the assignment identity to change existing resources.",
    "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/tutorials/govern-tags"
  },
  {
    "id": "AZ104-C3-011",
    "t": "entra",
    "type": "s",
    "d": "identity",
    "q": "Fabrikam runs a manufacturing portal in a production subscription and a separate training subscription. The IT department uses Microsoft Entra security groups. The purchasing team reviews invoices every Friday, and branch staff occasionally work from home. SSPR is enabled for a selected pilot group. A cloud-only user is licensed, registered for the required methods and outside the pilot. An administrator confirms the user can sign in normally. How should you let this user reset a forgotten password without expanding the pilot to the whole tenant?",
    "o": [
      "Register a second device in Entra ID",
      "Add the user directly to the pilot group",
      "Enable password writeback for the entire directory",
      "Assign Password Administrator to the user"
    ],
    "a": 1,
    "x": "A registered method is useful only if the user is included in the SSPR rollout scope.",
    "learn": "https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr"
  },
  {
    "id": "AZ104-C3-012",
    "t": "groups",
    "type": "s",
    "d": "identity",
    "q": "Fabrikam runs a manufacturing portal in a production subscription and a separate training subscription. The IT department uses Microsoft Entra security groups. The purchasing team reviews invoices every Friday, and branch staff occasionally work from home. A group-based license assignment fails for several new employees with a usage-location error. All employees live in a supported market and seats are available. Their accounts were created together by a provisioning script. Which user property should you populate before reprocessing the licenses?",
    "o": [
      "Company name",
      "Usage location",
      "Office location",
      "Preferred language"
    ],
    "a": 1,
    "x": "Licensing checks the user’s usage location for service availability. Office address fields do not set that property.",
    "learn": "https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced"
  },
  {
    "id": "AZ104-C3-013",
    "t": "rbac",
    "type": "s",
    "d": "identity",
    "q": "Fabrikam runs a manufacturing portal in a production subscription and a separate training subscription. The IT department uses Microsoft Entra security groups. The purchasing team reviews invoices every Friday, and branch staff occasionally work from home. The reporting application uses a managed identity. It must download blobs from one private container with Entra authorization and must have no write access. Storage networking already permits the application. Which assignment grants the least privilege?",
    "o": [
      "Storage Blob Data Contributor on the container",
      "Storage Account Contributor on the resource group",
      "Storage Blob Data Reader on the container",
      "Reader on the storage account"
    ],
    "a": 2,
    "x": "A data role grants blob reads. The container scope limits reach, and the Reader management role lacks blob data permissions.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/assign-azure-role-data-access"
  },
  {
    "id": "AZ104-C3-014",
    "t": "governance",
    "type": "s",
    "d": "identity",
    "q": "Fabrikam runs a manufacturing portal in a production subscription and a separate training subscription. The IT department uses Microsoft Entra security groups. The purchasing team reviews invoices every Friday, and branch staff occasionally work from home. An operations team has Contributor at the production resource group. Administrators must prevent accidental deletion of the group and its resources while allowing engineers to change VM sizes. Which control satisfies both requirements with the fewest assignments?",
    "o": [
      "A ReadOnly lock on the resource group",
      "A CanNotDelete lock on the training subscription",
      "A budget alert scoped to the production group",
      "A CanNotDelete lock on the resource group"
    ],
    "a": 3,
    "x": "A deletion lock inherits to child resources and still permits updates. ReadOnly would interfere with changes.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources"
  },
  {
    "id": "AZ104-C3-015",
    "t": "governance",
    "type": "m",
    "d": "identity",
    "q": "Fabrikam runs a manufacturing portal in a production subscription and a separate training subscription. The IT department uses Microsoft Entra security groups. The purchasing team reviews invoices every Friday, and branch staff occasionally work from home. Management wants an email when actual monthly spending reaches 80 percent of a set amount. Production workloads must continue operating and nobody should run a daily query. Which two settings should you configure in Cost Management? Select two.",
    "o": [
      "An automatic shutdown schedule",
      "An Azure Policy assignment denying untagged resources",
      "A monthly budget at the production subscription",
      "An actual-cost threshold of 80 percent with notification recipients",
      "A forecast-only alert at 100 percent"
    ],
    "a": [
      2,
      3
    ],
    "x": "Budget alerts notify recipients when the configured spending condition is met. They do not stop the resources.",
    "learn": "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets"
  },
  {
    "id": "AZ104-C3-016",
    "t": "groups",
    "type": "s",
    "d": "identity",
    "q": "Contoso is consolidating a design studio into its tenant. The studio has 45 contractors, a file archive and a separate management group for client projects. The security team has already enabled multifactor authentication and the help desk uses a shared ticket queue. The directory team wants all enabled guest accounts with department Studio to enter a security group automatically. Devices are already assigned to employees through a separate process. Which membership rule is appropriate?",
    "o": [
      "Dynamic User with userType Guest AND department Studio AND accountEnabled true",
      "Dynamic Device with device ownership Company",
      "Dynamic User with userType Guest OR department Studio",
      "Assigned membership with the Studio director as owner"
    ],
    "a": 0,
    "x": "Each requirement must be true for the same user. An OR expression would admit unrelated guests and internal staff.",
    "learn": "https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership"
  },
  {
    "id": "AZ104-C3-017",
    "t": "rbac",
    "type": "s",
    "d": "identity",
    "q": "Contoso is consolidating a design studio into its tenant. The studio has 45 contractors, a file archive and a separate management group for client projects. The security team has already enabled multifactor authentication and the help desk uses a shared ticket queue. A custom role lists Microsoft.Compute/* in Actions and excludes virtual machine deletion through NotActions. A second role explicitly allows VM deletion at the same scope. No locks or deny assignments apply. What happens if the operator deletes a VM there?",
    "o": [
      "Only the management group assignment matters",
      "Deletion is permitted by the second role",
      "NotActions imposes a global deny",
      "The newest assignment always overrides the older one"
    ],
    "a": 1,
    "x": "NotActions subtracts permissions from one role. Another applicable role can still grant the operation.",
    "learn": "https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions"
  },
  {
    "id": "AZ104-C3-018",
    "t": "governance",
    "type": "s",
    "d": "identity",
    "q": "Contoso is consolidating a design studio into its tenant. The studio has 45 contractors, a file archive and a separate management group for client projects. The security team has already enabled multifactor authentication and the help desk uses a shared ticket queue. A policy must restrict the Azure regions available to new client projects. The director requires an immediate deployment failure if a template specifies an unapproved region. Existing resources must remain in place. Which policy effect should you select?",
    "o": [
      "Append",
      "DeployIfNotExists",
      "Deny",
      "Audit"
    ],
    "a": 2,
    "x": "Deny rejects a noncompliant creation request. Existing resources can be flagged without being moved or deleted.",
    "learn": "https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny"
  },
  {
    "id": "AZ104-C3-019",
    "t": "stg-access",
    "type": "s",
    "d": "storage",
    "q": "Contoso is consolidating a design studio into its tenant. The studio has 45 contractors, a file archive and a separate management group for client projects. The security team has already enabled multifactor authentication and the help desk uses a shared ticket queue. An engineer has Storage Account Contributor, no blob data roles, and network access to a storage account. Shared Key authorization is enabled. The engineer lists the account keys and reads blobs using a key. Why did this work?",
    "o": [
      "Contributor always includes Blob Data Owner",
      "The storage firewall grants read permissions",
      "All private containers allow anonymous reads from trusted networks",
      "The role can list keys and a valid account key authorizes data access"
    ],
    "a": 3,
    "x": "Management permissions can expose account keys. Shared Key access then bypasses the need for an Entra blob data role.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
  },
  {
    "id": "AZ104-C3-020",
    "t": "stg-access",
    "type": "s",
    "d": "storage",
    "q": "Contoso is consolidating a design studio into its tenant. The studio has 45 contractors, a file archive and a separate management group for client projects. The security team has already enabled multifactor authentication and the help desk uses a shared ticket queue. A vendor needs read-only access to blobs in one container for three days. Shared Key is allowed. The administrator wants to revoke this vendor’s access early without rotating keys or disrupting tokens issued to other vendors. Which mechanism should you choose?",
    "o": [
      "An account SAS with a three-day expiry",
      "An ad hoc service SAS with a three-day expiry",
      "A user delegation SAS linked to a stored access policy",
      "A service SAS linked to a dedicated stored access policy"
    ],
    "a": 3,
    "x": "A dedicated stored access policy provides a revocation point for a service SAS. Account and user delegation SAS tokens cannot reference it.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
  },
  {
    "id": "AZ104-C3-021",
    "t": "stg-accounts",
    "type": "s",
    "d": "storage",
    "q": "A media company maintains a Standard general-purpose v2 storage account in West Europe. The company operates a 24-hour editing team and a nightly indexing job. The finance department has requested that unused premium capacity be reduced. The team needs to survive a complete datacenter outage in the primary region without initiating regional failover. The company prohibits storing any copy of this footage outside the region. Which redundancy option meets both requirements?",
    "o": [
      "ZRS",
      "LRS",
      "GRS",
      "GZRS"
    ],
    "a": 0,
    "x": "ZRS keeps synchronous replicas across availability zones in one region. LRS lacks zone resilience, and geo options copy to another region.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
  },
  {
    "id": "AZ104-C3-022",
    "t": "stg-accounts",
    "type": "s",
    "d": "storage",
    "q": "A media company maintains a Standard general-purpose v2 storage account in West Europe. The company operates a 24-hour editing team and a nightly indexing job. The finance department has requested that unused premium capacity be reduced. A new workload requires zone resilience in the primary region and read access to the secondary endpoint even when no failover has occurred. The application team has already implemented endpoint selection. Which redundancy option should you enable?",
    "o": [
      "ZRS",
      "RA-GZRS",
      "GZRS",
      "RA-GRS"
    ],
    "a": 1,
    "x": "The RA prefix enables secondary reads. GZRS adds zone protection at the primary site.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-redundancy"
  },
  {
    "id": "AZ104-C3-023",
    "t": "stg-accounts",
    "type": "s",
    "d": "storage",
    "q": "A media company maintains a Standard general-purpose v2 storage account in West Europe. The company operates a 24-hour editing team and a nightly indexing job. The finance department has requested that unused premium capacity be reduced. A different account uses GRS. During an unexpected regional outage the operations lead requests an unplanned account failover. The last sync time predates the most recent uploads by 12 minutes. What should the incident report say about these uploads?",
    "o": [
      "Every blob in the account will be lost",
      "The secondary will retrieve missing writes synchronously before promotion",
      "Writes after the last sync time might be lost",
      "All acknowledged primary writes are guaranteed to survive"
    ],
    "a": 2,
    "x": "Geo-replication is asynchronous. Last sync time marks the point through which prior writes are known to have replicated.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-disaster-recovery-guidance"
  },
  {
    "id": "AZ104-C3-024",
    "t": "stg-accounts",
    "type": "s",
    "d": "storage",
    "q": "A media company maintains a Standard general-purpose v2 storage account in West Europe. The company operates a 24-hour editing team and a nightly indexing job. The finance department has requested that unused premium capacity be reduced. One editing workflow needs premium block blob performance. Other users still require the existing standard account for file shares. The workflow can tolerate a brief cutover and must preserve its blob data. What should you do?",
    "o": [
      "Enable read access to the secondary region",
      "Change the file share quota",
      "Create a premium block blob account, copy the blobs and redirect the workflow",
      "Change the standard account’s default tier to Hot"
    ],
    "a": 2,
    "x": "An access tier does not change the performance class. Migrate the relevant blobs to the appropriate premium account type.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview"
  },
  {
    "id": "AZ104-C3-025",
    "t": "stg-accounts",
    "type": "s",
    "d": "storage",
    "q": "A media company maintains a Standard general-purpose v2 storage account in West Europe. The company operates a 24-hour editing team and a nightly indexing job. The finance department has requested that unused premium capacity be reduced. A contract requires all active data to move to North Europe. The team plans to keep the same subscription and wants to minimize disruption to the current application. Which migration plan actually relocates the blobs?",
    "o": [
      "Move the account to a resource group located in North Europe",
      "Change the region of the existing resource group",
      "Change the default subscription in Azure CLI",
      "Create a destination account in North Europe, synchronize data and switch clients after validation"
    ],
    "a": 3,
    "x": "Changing administrative scope leaves the resource location unchanged. A new regional destination and data transfer relocate the workload.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-account-move"
  },
  {
    "id": "AZ104-C3-026",
    "t": "stg-accounts",
    "type": "s",
    "d": "storage",
    "q": "Alpine Ski House stores race photos in private blob containers. A seasonal uploader runs on a Windows server at a resort, and photographers use a separate web application. A site-to-site VPN is in place for the accounting system. A technician must upload a 2 TB directory tree to a container using a command-line utility. The transfer must tolerate intermittent connectivity and support resuming a failed job. Which command should start the transfer after authorization?",
    "o": [
      "azcopy copy C:\\Races https://ski.blob.core.windows.net/photos --recursive=true",
      "azcopy list https://ski.blob.core.windows.net/photos",
      "az storage account show --name ski",
      "azcopy jobs resume without a job ID"
    ],
    "a": 0,
    "x": "AzCopy copy with recursion transfers the directory tree. Retain its job ID for a later jobs resume operation.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10"
  },
  {
    "id": "AZ104-C3-027",
    "t": "stg-data",
    "type": "s",
    "d": "storage",
    "q": "Alpine Ski House stores race photos in private blob containers. A seasonal uploader runs on a Windows server at a resort, and photographers use a separate web application. A site-to-site VPN is in place for the accounting system. The provisioning script uses the event code as a container name. The original image filenames contain uppercase letters and underscores and must remain unchanged. Which value can the administrator use for the new container without transformation?",
    "o": [
      "race--2027-east",
      "race-2027-east",
      "Race-2027-East",
      "race_2027_east"
    ],
    "a": 1,
    "x": "Container names use lowercase letters, digits and single internal hyphens. Blob names have different rules.",
    "learn": "https://learn.microsoft.com/en-us/rest/api/storageservices/Naming-and-Referencing-Containers--Blobs--and-Metadata"
  },
  {
    "id": "AZ104-C3-028",
    "t": "stg-access",
    "type": "s",
    "d": "storage",
    "q": "Alpine Ski House stores race photos in private blob containers. A seasonal uploader runs on a Windows server at a resort, and photographers use a separate web application. A site-to-site VPN is in place for the accounting system. The application signs short-lived blob URLs for photographers. The company disables account key authorization and wants the application to obtain signing authority through its Entra identity. Which kind of token meets the requirement?",
    "o": [
      "Service SAS tied to a stored access policy",
      "User delegation SAS",
      "Account SAS",
      "Service SAS signed with key2"
    ],
    "a": 1,
    "x": "A user delegation key is obtained using Entra credentials. Account and service SAS tokens are signed with account keys.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
  },
  {
    "id": "AZ104-C3-029",
    "t": "stg-data",
    "type": "s",
    "d": "storage",
    "q": "Alpine Ski House stores race photos in private blob containers. A seasonal uploader runs on a Windows server at a resort, and photographers use a separate web application. A site-to-site VPN is in place for the accounting system. The archive uses a standard LRS account. Original photos older than 180 days must move automatically to the lowest storage-cost offline tier. Requests for old images are rare and a delay of several hours is acceptable. Which setting minimizes administration?",
    "o": [
      "Enable blob soft delete for 180 days",
      "Create a daily full copy in the Hot tier",
      "Lifecycle rule to archive eligible block blobs by age",
      "Change the account default tier to Cool"
    ],
    "a": 2,
    "x": "Lifecycle rules can tier eligible blobs automatically. Archive trades offline retrieval time for lower storage cost.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/lifecycle-management-overview"
  },
  {
    "id": "AZ104-C3-030",
    "t": "stg-data",
    "type": "s",
    "d": "storage",
    "q": "Alpine Ski House stores race photos in private blob containers. A seasonal uploader runs on a Windows server at a resort, and photographers use a separate web application. A site-to-site VPN is in place for the accounting system. Users sometimes overwrite a photo with an edited copy under the same name. The account has no hierarchical namespace. Support must retrieve earlier contents without asking the resort to resend files. Which feature should be enabled before the next upload?",
    "o": [
      "Container soft delete alone",
      "Read-access geo-redundancy",
      "An additional account key",
      "Blob versioning"
    ],
    "a": 3,
    "x": "Versioning tracks earlier states of a blob. Replication copies changes and container soft delete addresses deletion of the container.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/blobs/versioning-overview"
  },
  {
    "id": "AZ104-C3-031",
    "t": "stg-access",
    "type": "s",
    "d": "storage",
    "q": "A legal department stores contracts in Azure Files and evidence in Blob storage. Each office has a firewall and a different IP range. The company has purchased Microsoft 365 licenses and retains a separate backup of its document management database. A workstation can access the storage account over HTTPS. A domain user has both the required share role and directory permissions. Mounting the share directly over SMB fails, and a packet trace indicates the outbound connection is blocked. Which TCP port should you test first?",
    "o": [
      "445",
      "443",
      "3389",
      "2049"
    ],
    "a": 0,
    "x": "Direct SMB uses TCP 445. Successful HTTPS access tests a different port.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-how-to-use-files-windows"
  },
  {
    "id": "AZ104-C3-032",
    "t": "stg-data",
    "type": "s",
    "d": "storage",
    "q": "A legal department stores contracts in Azure Files and evidence in Blob storage. Each office has a firewall and a different IP range. The company has purchased Microsoft 365 licenses and retains a separate backup of its document management database. An assistant removed the entire Azure file share yesterday. Share soft delete was enabled for 14 days, the account still exists and there is no replacement share. Which operation should the administrator try first to restore it with minimal effort?",
    "o": [
      "Undelete the file share",
      "Rehydrate archived blobs",
      "Restore a deleted container",
      "Regenerate the storage account keys"
    ],
    "a": 0,
    "x": "Share soft delete retains a deleted share during the configured window. A container restore targets Blob storage.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/files/storage-files-prevent-file-share-deletion"
  },
  {
    "id": "AZ104-C3-033",
    "t": "stg-access",
    "type": "s",
    "d": "storage",
    "q": "A legal department stores contracts in Azure Files and evidence in Blob storage. Each office has a firewall and a different IP range. The company has purchased Microsoft 365 licenses and retains a separate backup of its document management database. The evidence service uses a container-level service SAS with only read permission. It downloads a known blob successfully but fails when enumerating the container. No firewall rules changed. Which additional permission is needed to enumerate blobs without permitting writes?",
    "o": [
      "Delete",
      "List",
      "Create",
      "Add"
    ],
    "a": 1,
    "x": "Read permits retrieving blob content. Listing the names in a container requires the list permission.",
    "learn": "https://learn.microsoft.com/en-us/azure/storage/common/storage-sas-overview"
  },
  {
    "id": "AZ104-C3-034",
    "t": "arm",
    "type": "s",
    "d": "compute",
    "q": "A legal department stores contracts in Azure Files and evidence in Blob storage. Each office has a firewall and a different IP range. The company has purchased Microsoft 365 licenses and retains a separate backup of its document management database. The platform team must create resource groups Legal-East and Legal-West before any application resources can be deployed. A Bicep file declares both groups at subscription scope. Which Azure CLI command family should the release engineer use?",
    "o": [
      "az group deployment validate",
      "az deployment mg create",
      "az deployment sub create",
      "az deployment group create"
    ],
    "a": 2,
    "x": "Resource groups are subscription resources. The command scope must match the Bicep target scope.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-to-subscription"
  },
  {
    "id": "AZ104-C3-035",
    "t": "arm",
    "type": "s",
    "d": "compute",
    "q": "A legal department stores contracts in Azure Files and evidence in Blob storage. Each office has a firewall and a different IP range. The company has purchased Microsoft 365 licenses and retains a separate backup of its document management database. A release engineer deploys a subscription-scope template that creates two groups in different regions. The CLI requires a deployment location in addition to each group’s location. What does this extra location control?",
    "o": [
      "The region forced onto every resource",
      "The tenant’s default sign-in region",
      "The paired region for all storage accounts",
      "Where Azure stores deployment metadata"
    ],
    "a": 3,
    "x": "A subscription deployment has its own location for metadata. Individual resources still use the locations in their declarations.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-to-subscription"
  },
  {
    "id": "AZ104-C3-036",
    "t": "arm",
    "type": "s",
    "d": "compute",
    "q": "A university deploys a virtual network, application plan and diagnostic settings by using Bicep. A pipeline runs nightly in a development subscription and weekly in production. The repository also contains an older JSON template and several parameter files. A virtual network has symbolic name campus. A subnet is declared outside the parent resource block and uses parent: campus. Its desired name is Research. What should the subnet resource’s name property contain?",
    "o": [
      "campus/Research",
      "The full resource ID of campus",
      "Microsoft.Network/virtualNetworks/subnets/Research",
      "Research"
    ],
    "a": 3,
    "x": "With an explicit parent, provide the child name only. The parent supplies the earlier segments.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/child-resource-name-type"
  },
  {
    "id": "AZ104-C3-037",
    "t": "arm",
    "type": "s",
    "d": "compute",
    "q": "A university deploys a virtual network, application plan and diagnostic settings by using Bicep. A pipeline runs nightly in a development subscription and weekly in production. The repository also contains an older JSON template and several parameter files. A diagnostic setting should be created only when a Boolean parameter named enableLogs is true. Other resources must always deploy. Which Bicep syntax should immediately follow the equals sign in the diagnostic resource declaration?",
    "o": [
      "if (enableLogs) { ... }",
      "condition: enableLogs",
      "when enableLogs then { ... }",
      "dependsOn: [enableLogs]"
    ],
    "a": 0,
    "x": "Bicep uses an if expression on the resource declaration. A dependency would control order rather than whether deployment occurs.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/conditional-resource-deployment"
  },
  {
    "id": "AZ104-C3-038",
    "t": "arm",
    "type": "s",
    "d": "compute",
    "q": "A university deploys a virtual network, application plan and diagnostic settings by using Bicep. A pipeline runs nightly in a development subscription and weekly in production. The repository also contains an older JSON template and several parameter files. The source declares param workerCount int = 4. The release definition passes workerCount=7 explicitly and the development team changes the default to 5. The release arguments remain unchanged. How many workers does the next deployment request?",
    "o": [
      "The deployment fails because a default exists",
      "7",
      "5",
      "4"
    ],
    "a": 1,
    "x": "A parameter default is used only when the caller supplies no value.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/parameters"
  },
  {
    "id": "AZ104-C3-039",
    "t": "arm",
    "type": "s",
    "d": "compute",
    "q": "A university deploys a virtual network, application plan and diagnostic settings by using Bicep. A pipeline runs nightly in a development subscription and weekly in production. The repository also contains an older JSON template and several parameter files. A reviewer needs the original JSON template used by last Tuesday’s successful resource group deployment. Several resources have been edited manually since Tuesday. Which source best preserves the deployment-time resource declarations?",
    "o": [
      "The latest Activity Log event for the group",
      "An inventory query for the current resources",
      "The template in the specific deployment history entry",
      "Export template from the resource group’s current resources"
    ],
    "a": 2,
    "x": "Deployment history preserves the submitted template. A current-state export reflects later edits and may differ from the original.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/export-template-portal"
  },
  {
    "id": "AZ104-C3-040",
    "t": "arm",
    "type": "m",
    "d": "compute",
    "q": "A university deploys a virtual network, application plan and diagnostic settings by using Bicep. A pipeline runs nightly in a development subscription and weekly in production. The repository also contains an older JSON template and several parameter files. The team needs a starting template that reflects the current configuration of selected resources, including changes made outside the pipeline. After export, the team wants editable Bicep and expects to review unsupported constructs. Which two steps are appropriate? Select two.",
    "o": [
      "Export the selected resources as an ARM JSON template",
      "Run az bicep decompile on the JSON file",
      "Download only the original parameters file",
      "Run az bicep build on the JSON template",
      "Export the subscription cost analysis"
    ],
    "a": [
      0,
      1
    ],
    "x": "Current resource export captures the intended starting state. Decompile translates JSON to Bicep, while build goes from Bicep to JSON.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/export-template-portal"
  },
  {
    "id": "AZ104-C3-041",
    "t": "appservice",
    "type": "s",
    "d": "compute",
    "q": "A retailer operates a Windows web app on a Standard App Service plan. The team maintains production and staging slots, uses a custom DNS name for customers and deploys a new package every Thursday. An Azure SQL database stores orders. Both slots use an application setting named OrdersEndpoint. Staging must always target a test API and production must always target the live API even when the team swaps the application code. How should the administrator configure this value?",
    "o": [
      "Use a normal app setting and swap both slots twice",
      "Set the same value on the plan",
      "Change the staging slot’s traffic percentage to zero",
      "Mark OrdersEndpoint as a deployment slot setting in each slot"
    ],
    "a": 3,
    "x": "A slot-specific setting stays with its environment across a swap. Traffic allocation does not control configuration movement.",
    "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
  },
  {
    "id": "AZ104-C3-042",
    "t": "appservice",
    "type": "m",
    "d": "compute",
    "q": "A retailer operates a Windows web app on a Standard App Service plan. The team maintains production and staging slots, uses a custom DNS name for customers and deploys a new package every Thursday. An Azure SQL database stores orders. A change request lists four items. Assume the default swap behavior, no overrides and no sticky flags on application settings. Which two items remain attached to their original slots when staging is swapped into production? Select two.",
    "o": [
      "Custom domain bindings",
      "System-assigned managed identities",
      "The deployed application files",
      "An ordinary non-sticky app setting"
    ],
    "a": [
      0,
      1
    ],
    "x": "Hostnames and managed identities stay with their slots. Content and ordinary swappable settings move.",
    "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
  },
  {
    "id": "AZ104-C3-043",
    "t": "appservice",
    "type": "s",
    "d": "compute",
    "q": "A retailer operates a Windows web app on a Standard App Service plan. The team maintains production and staging slots, uses a custom DNS name for customers and deploys a new package every Thursday. An Azure SQL database stores orders. Customers must continue reaching the production website over the internet. The app must also initiate a connection to a private IP address in a regional VNet. The database team has approved the subnet and routing. Which App Service feature provides this outbound connectivity?",
    "o": [
      "An inbound access restriction for the database subnet",
      "Regional virtual network integration",
      "An inbound private endpoint on the web app alone",
      "A custom domain binding"
    ],
    "a": 1,
    "x": "VNet integration supplies an outbound path from the application. An app private endpoint serves incoming client connections.",
    "learn": "https://learn.microsoft.com/en-us/azure/app-service/overview-vnet-integration"
  },
  {
    "id": "AZ104-C3-044",
    "t": "appservice",
    "type": "s",
    "d": "compute",
    "q": "A retailer operates a Windows web app on a Standard App Service plan. The team maintains production and staging slots, uses a custom DNS name for customers and deploys a new package every Thursday. An Azure SQL database stores orders. The auditor requires a downloadable scheduled copy of the website files in a company-controlled storage account. The database already has its own point-in-time recovery policy. Which solution meets the file requirement without changing database protection?",
    "o": [
      "Configure continuous deployment from a branch",
      "Configure App Service custom backups to a storage container",
      "Rely only on built-in automatic App Service backups",
      "Enable Azure SQL long-term retention"
    ],
    "a": 1,
    "x": "Custom backups can write to your storage account. Automatic app backups use platform-managed storage and are not downloadable in the same way.",
    "learn": "https://learn.microsoft.com/en-us/azure/app-service/manage-backup"
  },
  {
    "id": "AZ104-C3-045",
    "t": "appservice",
    "type": "s",
    "d": "compute",
    "q": "A retailer operates a Windows web app on a Standard App Service plan. The team maintains production and staging slots, uses a custom DNS name for customers and deploys a new package every Thursday. An Azure SQL database stores orders. A second team moves a deployment pipeline to a Linux App Service web app. Manual swaps work and the plan supports slots. The team wants every push to staging to trigger the native auto swap feature. What should you recommend?",
    "o": [
      "Enable Always On to unlock native auto swap",
      "Disable the staging slot’s managed identity",
      "Use a pipeline step to initiate a slot swap after validation",
      "Enable native auto swap by scaling the Linux plan up one tier"
    ],
    "a": 2,
    "x": "App Service auto swap is unsupported for Linux web apps. An explicit pipeline swap can automate the release.",
    "learn": "https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots"
  },
  {
    "id": "AZ104-C3-046",
    "t": "appservice",
    "type": "s",
    "d": "compute",
    "q": "A logistics company processes orders using a web front end and containerized background workers. An Azure Container Registry stores signed images. The analytics team uses a different resource group and publishes weekly usage reports to management. A developer reads a value named WarehouseMode from the application process environment. It must differ between environments and be editable through the Azure portal without rebuilding the package. Where should the administrator define this nonsecret value?",
    "o": [
      "A tag on the App Service plan",
      "An application deployment log entry",
      "A custom domain verification record",
      "An app setting under the web app’s environment variables"
    ],
    "a": 3,
    "x": "App Service injects app settings as environment variables at startup. Editing a setting can restart the app.",
    "learn": "https://learn.microsoft.com/en-us/azure/app-service/configure-common"
  },
  {
    "id": "AZ104-C3-047",
    "t": "appservice",
    "type": "m",
    "d": "compute",
    "q": "A logistics company processes orders using a web front end and containerized background workers. An Azure Container Registry stores signed images. The analytics team uses a different resource group and publishes weekly usage reports to management. A Bicep deployment must create a Linux App Service plan and a web app that uses that exact plan. The team already selected a supported Linux runtime. Which two properties express the Linux plan requirement and associate the site with the plan? Select two.",
    "o": [
      "Set reserved to true on the server farm properties",
      "Set the site’s serverFarmId to the plan resource ID",
      "Set the site’s serverFarmId to the resource group ID",
      "Set reserved to false for the Linux plan",
      "Set the site’s hostNames to the plan name"
    ],
    "a": [
      0,
      1
    ],
    "x": "Linux plans use reserved true. The web app joins the plan through serverFarmId, which takes the plan ID.",
    "learn": "https://learn.microsoft.com/en-us/azure/app-service/quickstart-arm-template"
  },
  {
    "id": "AZ104-C3-048",
    "t": "containers",
    "type": "s",
    "d": "compute",
    "q": "A logistics company processes orders using a web front end and containerized background workers. An Azure Container Registry stores signed images. The analytics team uses a different resource group and publishes weekly usage reports to management. A container instance uses a user-assigned identity to pull a private image. The registry is explicitly configured for RBAC Registry Permissions without repository ABAC. The identity needs no push or delete rights. Which built-in registry role should you assign?",
    "o": [
      "AcrPull",
      "AcrPush",
      "Reader",
      "Container Registry Contributor and Data Access Configuration Administrator"
    ],
    "a": 0,
    "x": "AcrPull grants pull access in this registry permission mode. Management-plane Reader does not grant image pulls.",
    "learn": "https://learn.microsoft.com/en-us/azure/container-registry/container-registry-roles"
  },
  {
    "id": "AZ104-C3-049",
    "t": "containers",
    "type": "s",
    "d": "compute",
    "q": "A logistics company processes orders using a web front end and containerized background workers. An Azure Container Registry stores signed images. The analytics team uses a different resource group and publishes weekly usage reports to management. A queue receives orders in bursts and may be empty for hours. A continuously running worker image should scale from zero based on queue depth. The team wants managed event-driven scaling and refuses to maintain Kubernetes or build a polling controller. What should you deploy?",
    "o": [
      "An App Service plan with a fixed worker count",
      "Azure Container Apps with a queue scaling rule and zero minimum replicas",
      "A single Azure Container Instances group with restart policy Always",
      "An Azure Container Registry task triggered by a code commit"
    ],
    "a": 1,
    "x": "Container Apps can use an event-driven scale rule to start replicas when messages arrive. A restart policy does not track backlog.",
    "learn": "https://learn.microsoft.com/en-us/azure/container-apps/scale-app"
  },
  {
    "id": "AZ104-C3-050",
    "t": "containers",
    "type": "s",
    "d": "compute",
    "q": "A logistics company processes orders using a web front end and containerized background workers. An Azure Container Registry stores signed images. The analytics team uses a different resource group and publishes weekly usage reports to management. A separate job runs a command once in Azure Container Instances. The process must run again after a nonzero exit, but the group should stop after a successful exit. Which restart policy matches the requirement?",
    "o": [
      "Never",
      "An HTTP concurrency scale rule",
      "OnFailure",
      "Always"
    ],
    "a": 2,
    "x": "OnFailure restarts the container after an unsuccessful exit. Always restarts it even after success.",
    "learn": "https://learn.microsoft.com/en-us/azure/container-instances/container-instances-restart-policy"
  },
  {
    "id": "AZ104-C3-051",
    "t": "vm",
    "type": "s",
    "d": "compute",
    "q": "An engineering firm runs a fleet of Azure VMs. The production deployment spans several subnets, the test environment is shut down at night, and the company collects both CPU and guest memory metrics for its scale set. VM1 has a 1 TiB managed data disk containing 190 GiB of files. The team wants to reduce the provisioned capacity to 512 GiB and keep the files. A maintenance window is available and the files are backed up. Which action should you take?",
    "o": [
      "Shrink the partition and decrease the managed disk size in the portal",
      "Deallocate VM1 and reduce diskSizeGB in Bicep",
      "Restore a full disk snapshot directly as a smaller managed disk",
      "Attach a smaller disk, copy and verify the files, then retire the original"
    ],
    "a": 3,
    "x": "Azure managed disks support expansion. To reduce capacity, migrate the data to a new smaller disk.",
    "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/linux/expand-disks"
  },
  {
    "id": "AZ104-C3-052",
    "t": "vm",
    "type": "m",
    "d": "compute",
    "q": "An engineering firm runs a fleet of Azure VMs. The production deployment spans several subnets, the test environment is shut down at night, and the company collects both CPU and guest memory metrics for its scale set. A running VM supports two NICs and currently has one in VNet-A. A second NIC was prepared in peered VNet-B. Both networks are in the same region. Which two actions are required to add a second NIC to the existing VM? Select two.",
    "o": [
      "Enable gateway transit on both peerings",
      "Keep the VM running during attachment",
      "Place the new NIC in VNet-B and enable IP forwarding",
      "Stop and deallocate the VM",
      "Use a second NIC in VNet-A"
    ],
    "a": [
      3,
      4
    ],
    "x": "VM NICs must belong to the same VNet, although different subnets are allowed. Deallocate before attaching the additional NIC.",
    "learn": "https://learn.microsoft.com/en-us/azure/virtual-machines/windows/multiple-nics"
  },
  {
    "id": "AZ104-C3-053",
    "t": "vmss",
    "type": "s",
    "d": "compute",
    "q": "An engineering firm runs a fleet of Azure VMs. The production deployment spans several subnets, the test environment is shut down at night, and the company collects both CPU and guest memory metrics for its scale set. A scale set has one active profile with two scale-in rules. Average CPU must be below 25 percent and memory below 30 percent. CPU has remained at 20 percent and memory at 48 percent for the full evaluation windows. No scale-out rule fires. What happens?",
    "o": [
      "The instance count stays unchanged",
      "One instance is removed because CPU is low",
      "Both scale-in actions run",
      "The instance count is reset to the profile default"
    ],
    "a": 0,
    "x": "Metric-based scale-in requires all scale-in rules to be satisfied. Here the memory condition prevents removal.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-understanding-settings"
  },
  {
    "id": "AZ104-C3-054",
    "t": "vnet",
    "type": "s",
    "d": "network",
    "q": "An engineering firm runs a fleet of Azure VMs. The production deployment spans several subnets, the test environment is shut down at night, and the company collects both CPU and guest memory metrics for its scale set. The firm allocates 10.24.8.0/23 to a VNet. A technician reports 507 addresses after accounting for Azure reservations in one subnet. The architect instead asks for the total number of IPv4 addresses in the original CIDR block before reservations. Which number should you report?",
    "o": [
      "256",
      "512",
      "507",
      "510"
    ],
    "a": 1,
    "x": "A /23 leaves nine host bits. Two to the ninth power is 512. Subnet reservations matter only when calculating assignable addresses.",
    "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq"
  },
  {
    "id": "AZ104-C3-055",
    "t": "vnet",
    "type": "s",
    "d": "network",
    "q": "An engineering firm runs a fleet of Azure VMs. The production deployment spans several subnets, the test environment is shut down at night, and the company collects both CPU and guest memory metrics for its scale set. The address space is 10.8.20.0/23. Subnet Build already occupies 10.8.20.0/24. The new subnet must accommodate at least 120 Azure NIC addresses while consuming the smallest valid range among these options. Which prefix should you choose?",
    "o": [
      "10.8.22.0/25",
      "10.8.21.0/26",
      "10.8.21.128/25",
      "10.8.20.128/25"
    ],
    "a": 2,
    "x": "The /23 covers third octets 20 and 21. The free /25 has 123 assignable addresses. The /26 has only 59.",
    "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq"
  },
  {
    "id": "AZ104-C3-056",
    "t": "vnet",
    "type": "s",
    "d": "network",
    "q": "A regional bank connects Hub, East and West VNets in one subscription. The ranges do not overlap. Each branch has a separate IT team, a monthly compliance report and an application that listens on TCP 8443. An administrator runs az network vnet peering create with Hub as the local VNet and East as the remote VNet. No other command runs and the relationship displays Initiated. What should the East team do to complete the relationship?",
    "o": [
      "Add a public IP to each VM",
      "Enable a service endpoint on East",
      "Create a reciprocal peering from East to Hub",
      "Create a second peering from Hub to East"
    ],
    "a": 2,
    "x": "Each VNet requires its side of the peering. A single CLI creation establishes only one side.",
    "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  {
    "id": "AZ104-C3-057",
    "t": "vnet",
    "type": "s",
    "d": "network",
    "q": "A regional bank connects Hub, East and West VNets in one subscription. The ranges do not overlap. Each branch has a separate IT team, a monthly compliance report and an application that listens on TCP 8443. East and West are each peered with Hub. Both pairs show Connected. There is no routing appliance, gateway transit or direct East-to-West peering. Traffic between branches must flow directly without traversing Hub. What change is required?",
    "o": [
      "Enable forwarded traffic on both existing peerings only",
      "Add a private DNS zone link to Hub",
      "Enable network access on the Hub peerings again",
      "Peer East and West in both directions"
    ],
    "a": 3,
    "x": "Peering is nontransitive. Connected spokes do not automatically acquire a direct path through a common hub.",
    "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview"
  },
  {
    "id": "AZ104-C3-058",
    "t": "vnet",
    "type": "s",
    "d": "network",
    "q": "A regional bank connects Hub, East and West VNets in one subscription. The ranges do not overlap. Each branch has a separate IT team, a monthly compliance report and an application that listens on TCP 8443. A route table on East contains 0.0.0.0/0 to a virtual appliance and 10.40.0.0/16 to a VPN gateway. A connected peering supplies a route for 10.40.8.0/24. All routes are active. Which route is selected for 10.40.8.29?",
    "o": [
      "The peering route for 10.40.8.0/24",
      "The user route to the VPN gateway",
      "The default route to the appliance",
      "Both user routes in equal proportions"
    ],
    "a": 0,
    "x": "Longest matching prefix wins before route-source priority. The /24 is more specific than /16 or /0.",
    "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview"
  },
  {
    "id": "AZ104-C3-059",
    "t": "nsg",
    "type": "s",
    "d": "network",
    "q": "A regional bank connects Hub, East and West VNets in one subscription. The ranges do not overlap. Each branch has a separate IT team, a monthly compliance report and an application that listens on TCP 8443. The subnet NSG permits inbound TCP 8443 from East. The target VM’s NIC NSG has an explicit deny for that same flow, and no higher-priority NIC rule matches. The app is listening. What is the smallest change that allows a new connection?",
    "o": [
      "Add a DNS record for the VM",
      "Add a matching allow with a lower priority number than the NIC deny",
      "Increase the priority of the subnet allow only",
      "Add an outbound allow to the target NIC only"
    ],
    "a": 1,
    "x": "Both NSGs must permit inbound traffic. At the NIC, a lower number gives the new rule precedence.",
    "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works"
  },
  {
    "id": "AZ104-C3-060",
    "t": "nsg",
    "type": "s",
    "d": "network",
    "q": "A regional bank connects Hub, East and West VNets in one subscription. The ranges do not overlap. Each branch has a separate IT team, a monthly compliance report and an application that listens on TCP 8443. The database team creates a private endpoint in a dedicated subnet. The subnet has an NSG but network policies for private endpoints are disabled. The team wants subnet NSG rules to apply to this endpoint without enabling route table processing for it. Which setting should change?",
    "o": [
      "Enable a Microsoft.Storage service endpoint",
      "Enable NetworkSecurityGroupEnabled for private endpoint network policies on the subnet",
      "Enable IP forwarding on the database server",
      "Disable private endpoint network policies on the client subnet"
    ],
    "a": 1,
    "x": "Private endpoint network policy is configured on the endpoint subnet. NSG support can be enabled independently of route table support.",
    "learn": "https://learn.microsoft.com/en-us/azure/private-link/disable-private-endpoint-network-policy"
  },
  {
    "id": "AZ104-C3-061",
    "t": "dnslb",
    "type": "s",
    "d": "network",
    "q": "A software publisher hosts two application VMs behind a Standard public Azure Load Balancer. The company owns fabrikam.com in Azure DNS and uses a separate private DNS zone for build agents. The operations team publishes monthly availability figures. Both VMs serve HTTPS through the same frontend. An approved temporary management connection to the frontend on TCP 50002 must always reach VM2 on port 3389. NSGs already restrict management traffic to one office. Which feature provides deterministic port mapping?",
    "o": [
      "An outbound rule for TCP 3389",
      "A TCP health probe on port 50002",
      "An inbound NAT rule with a mapping for VM2",
      "A load-balancing rule with client IP affinity"
    ],
    "a": 2,
    "x": "Inbound NAT maps a frontend port to a specific backend port and instance. Affinity distributes flows and does not designate VM2.",
    "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/inbound-nat-rules"
  },
  {
    "id": "AZ104-C3-062",
    "t": "dnslb",
    "type": "s",
    "d": "network",
    "q": "A software publisher hosts two application VMs behind a Standard public Azure Load Balancer. The company owns fabrikam.com in Azure DNS and uses a separate private DNS zone for build agents. The operations team publishes monthly availability figures. The marketing site moves to a supported Azure Front Door endpoint. The zone apex fabrikam.com must follow changes to the endpoint IP addresses automatically and coexist with the zone’s SOA and NS records. Which record should you create at the apex?",
    "o": [
      "An ordinary CNAME at the apex",
      "A static A record containing today’s IP",
      "A TXT record containing the endpoint URL",
      "An Azure DNS A alias targeting the Front Door endpoint"
    ],
    "a": 3,
    "x": "Azure DNS alias records can target a supported resource at the apex. A conventional CNAME conflicts with the other required records.",
    "learn": "https://learn.microsoft.com/en-us/azure/dns/dns-alias"
  },
  {
    "id": "AZ104-C3-063",
    "t": "dnslb",
    "type": "s",
    "d": "network",
    "q": "A software publisher hosts two application VMs behind a Standard public Azure Load Balancer. The company owns fabrikam.com in Azure DNS and uses a separate private DNS zone for build agents. The operations team publishes monthly availability figures. Both servers return HTTP 200 on the home page. The configured HTTP probe requests /ready on port 8080. VM2 responds with a redirect to a sign-in page while VM1 returns 200. Network access is allowed. What change restores VM2 to the rotation without weakening customer authentication?",
    "o": [
      "Provide an unauthenticated readiness path returning HTTP 200 when healthy",
      "Change the probe to request the login redirect more frequently",
      "Add another frontend IP to the load balancer",
      "Increase the idle timeout on the HTTPS rule"
    ],
    "a": 0,
    "x": "An HTTP probe needs a 200 response. A redirect is unsuccessful even when a browser can follow it.",
    "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview"
  },
  {
    "id": "AZ104-C3-064",
    "t": "dnslb",
    "type": "s",
    "d": "network",
    "q": "A software publisher hosts two application VMs behind a Standard public Azure Load Balancer. The company owns fabrikam.com in Azure DNS and uses a separate private DNS zone for build agents. The operations team publishes monthly availability figures. Build agents in VNet-A resolve records in a linked private DNS zone. VNet-B is peered with VNet-A and uses Azure-provided DNS. Its VMs need to resolve those same records, but must never register their own names there. What should you configure?",
    "o": [
      "Link VNet-B to the private zone with autoregistration disabled",
      "Enable autoregistration only on the link to VNet-A",
      "Create an NS record in the public parent for each VM",
      "Change the peering to allow forwarded traffic"
    ],
    "a": 0,
    "x": "Private zone resolution needs the appropriate virtual network link when using Azure-provided DNS. Registration is optional and separate.",
    "learn": "https://learn.microsoft.com/en-us/azure/dns/private-dns-virtual-network-links"
  },
  {
    "id": "AZ104-C3-065",
    "t": "dnslb",
    "type": "s",
    "d": "network",
    "q": "A software publisher hosts two application VMs behind a Standard public Azure Load Balancer. The company owns fabrikam.com in Azure DNS and uses a separate private DNS zone for build agents. The operations team publishes monthly availability figures. After a security change both VMs fail health checks. A subnet NSG now explicitly denies all inbound traffic following an allow for the office. Packet captures show the platform probes never reach port 8080. Which narrow inbound exception should precede the deny?",
    "o": [
      "Allow AzureTrafficManager to TCP 3389",
      "Allow AzureLoadBalancer to TCP 8080",
      "Allow Internet to all ports",
      "Allow VirtualNetwork to TCP 443 only"
    ],
    "a": 1,
    "x": "The AzureLoadBalancer service tag identifies platform probes. Permit the probe port before the broad deny.",
    "learn": "https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview"
  },
  {
    "id": "AZ104-C3-066",
    "t": "nsg",
    "type": "m",
    "d": "network",
    "q": "A hospital hosts records in a storage account and uses Azure Monitor in a central subscription. Clinical applications run on Azure VMs. The network team has disabled public IP addresses on the VMs and requires change requests to identify the affected subnet. The storage account should continue using its public service endpoint, restricted to a single application subnet. The team cannot allocate another private IP or change DNS. Which two steps should you perform? Select two.",
    "o": [
      "Disable public network access entirely",
      "Add an A record pointing to an unused private IP",
      "Enable a Microsoft.Storage service endpoint on the application subnet",
      "Allow that subnet in the storage account network rules with default deny"
    ],
    "a": [
      2,
      3
    ],
    "x": "The service endpoint identifies traffic from the subnet to Storage. A storage firewall rule then authorizes that network path.",
    "learn": "https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview"
  },
  {
    "id": "AZ104-C3-067",
    "t": "nsg",
    "type": "s",
    "d": "network",
    "q": "A hospital hosts records in a storage account and uses Azure Monitor in a central subscription. Clinical applications run on Azure VMs. The network team has disabled public IP addresses on the VMs and requires change requests to identify the affected subnet. Another account requires a private IP for blob requests. A deployment creates a private endpoint targeting the file subresource. The client can reach the file share, but blob requests still resolve publicly. Which change addresses the blob requirement?",
    "o": [
      "Rename the file endpoint to blob",
      "Add a storage service endpoint and leave DNS unchanged",
      "Enable secure transfer on the account",
      "Create an endpoint for blob and configure the corresponding private DNS records"
    ],
    "a": 3,
    "x": "Private endpoints target service subresources. Blob and File use distinct endpoint names and DNS zones.",
    "learn": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview"
  },
  {
    "id": "AZ104-C3-068",
    "t": "vnet",
    "type": "s",
    "d": "network",
    "q": "A hospital hosts records in a storage account and uses Azure Monitor in a central subscription. Clinical applications run on Azure VMs. The network team has disabled public IP addresses on the VMs and requires change requests to identify the affected subnet. An analyst provides the source address, destination address, ports, direction and protocol of a failed VM connection. You need the name of the NSG rule that would allow or deny that precise flow without sending production traffic. Which Network Watcher tool should you select?",
    "o": [
      "Next hop",
      "Connection monitor",
      "Packet capture",
      "IP flow verify"
    ],
    "a": 3,
    "x": "IP flow verify evaluates the specified flow against security rules. Next hop addresses routing and packet capture records actual packets.",
    "learn": "https://learn.microsoft.com/en-us/azure/network-watcher/ip-flow-verify-overview"
  },
  {
    "id": "AZ104-C3-069",
    "t": "dnslb",
    "type": "s",
    "d": "network",
    "q": "A hospital hosts records in a storage account and uses Azure Monitor in a central subscription. Clinical applications run on Azure VMs. The network team has disabled public IP addresses on the VMs and requires change requests to identify the affected subnet. The IT department creates a private zone named records.internal. New VMs in the clinical VNet should automatically receive DNS records, while the audit VNet must resolve the names without registering its own VMs. Which link configuration should you choose?",
    "o": [
      "Enable autoregistration for clinical only and link audit for resolution",
      "Enable autoregistration for audit only and peer the VNets",
      "Create only a clinical link and rely on peering for audit DNS",
      "Create two public DNS zones with identical names"
    ],
    "a": 0,
    "x": "A registration link creates VM records. A resolution-only link allows queries without adding those VMs.",
    "learn": "https://learn.microsoft.com/en-us/azure/dns/private-dns-virtual-network-links"
  },
  {
    "id": "AZ104-C3-070",
    "t": "monitor",
    "type": "s",
    "d": "monitor",
    "q": "A hospital hosts records in a storage account and uses Azure Monitor in a central subscription. Clinical applications run on Azure VMs. The network team has disabled public IP addresses on the VMs and requires change requests to identify the affected subnet. A disk latency alert already fires at the correct threshold. The operations manager requires an SMS to the on-call engineer and an Automation runbook invocation whenever it fires. Both responses will also be reused by a second alert. Which object should you configure?",
    "o": [
      "A workbook with a refresh interval",
      "An action group containing the notification and runbook action",
      "A diagnostic setting with two destinations",
      "An alert processing rule that suppresses notifications"
    ],
    "a": 1,
    "x": "An action group bundles notifications and automated actions. Multiple alert rules can reuse it.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups"
  },
  {
    "id": "AZ104-C3-071",
    "t": "monitor",
    "type": "s",
    "d": "monitor",
    "q": "An insurance firm runs a batch process on the first Saturday of every month. Its production subscription sends logs to a Log Analytics workspace. The compliance team reviews incident dashboards quarterly and wants all existing alert rules retained. During a planned three-hour maintenance window, alerts should continue to be created and remain visible in the portal. The team must prevent both SMS messages and automated remediation for resources in one group. What is the least disruptive configuration?",
    "o": [
      "Stop data ingestion into the workspace",
      "Remove every SMS receiver permanently",
      "A scheduled alert processing rule that suppresses action groups for the resource group",
      "Disable each alert rule during maintenance"
    ],
    "a": 2,
    "x": "Suppressing action groups preserves alert generation while stopping the associated actions during the window.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
  },
  {
    "id": "AZ104-C3-072",
    "t": "monitor",
    "type": "s",
    "d": "monitor",
    "q": "An insurance firm runs a batch process on the first Saturday of every month. Its production subscription sends logs to a Log Analytics workspace. The compliance team reviews incident dashboards quarterly and wants all existing alert rules retained. A newly appointed incident team must receive notifications for all applicable fired alerts in a subscription. The current recipients must continue to receive notifications, and you must avoid editing 60 individual rules. Which action should the processing rule perform?",
    "o": [
      "Replace diagnostic settings",
      "Disable the metric criteria",
      "Apply an additional action group",
      "Suppress all action groups"
    ],
    "a": 2,
    "x": "An alert processing rule can add an action group to matching alerts at scale. Suppression would remove the existing actions.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-processing-rules"
  },
  {
    "id": "AZ104-C3-073",
    "t": "monitor",
    "type": "s",
    "d": "monitor",
    "q": "An insurance firm runs a batch process on the first Saturday of every month. Its production subscription sends logs to a Log Analytics workspace. The compliance team reviews incident dashboards quarterly and wants all existing alert rules retained. An Analytics-plan table must be searchable using standard interactive queries for 540 days. Compliance requires seven years of total retention, and older data can be retrieved through search jobs. Which retention settings avoid unnecessarily expensive interactive storage?",
    "o": [
      "Seven years interactive and 540 days total",
      "540 days interactive plus seven additional years in the total setting",
      "90 days interactive and seven years total",
      "540 days interactive and seven years total"
    ],
    "a": 3,
    "x": "Total retention includes the interactive period. Standard interactive queries require the full 540 days in the analytics window.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-retention-configure"
  },
  {
    "id": "AZ104-C3-074",
    "t": "monitor",
    "type": "s",
    "d": "monitor",
    "q": "An insurance firm runs a batch process on the first Saturday of every month. Its production subscription sends logs to a Log Analytics workspace. The compliance team reviews incident dashboards quarterly and wants all existing alert rules retained. A workspace contains Heartbeat records from 200 servers. The operations team needs the latest check-in timestamp for each reporting computer, with exactly one row per computer. Which KQL expression should follow the Heartbeat table and pipe character?",
    "o": [
      "summarize LastSeen=max(TimeGenerated) by Computer",
      "summarize LastSeen=max(TimeGenerated)",
      "project Computer, TimeGenerated",
      "summarize count() by Computer"
    ],
    "a": 0,
    "x": "Grouping by Computer gives one row per host. max returns its most recent timestamp, while count measures the number of records.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-analytics-tutorial"
  },
  {
    "id": "AZ104-C3-075",
    "t": "monitor",
    "type": "s",
    "d": "monitor",
    "q": "An insurance firm runs a batch process on the first Saturday of every month. Its production subscription sends logs to a Log Analytics workspace. The compliance team reviews incident dashboards quarterly and wants all existing alert rules retained. SMS notifications already work. The audit team now needs every supported storage blob read operation sent to the workspace for later investigation. The Activity Log only shows account management operations. Which change captures the required data?",
    "o": [
      "Add the storage account to a dashboard",
      "Create a diagnostic setting on the Blob service for StorageRead and send it to Log Analytics",
      "Increase the frequency of the SMS action group",
      "Export only the subscription Activity Log"
    ],
    "a": 1,
    "x": "Blob operations are data-plane resource logs. A diagnostic setting on the Blob service can route them to the workspace.",
    "learn": "https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings"
  },
  {
    "id": "AZ104-C3-076",
    "t": "backup",
    "type": "s",
    "d": "monitor",
    "q": "A property company protects Windows VMs and standalone managed disks. The business continuity team uses Azure Site Recovery for a critical application. The IT director has scheduled a rehearsal and asks for a plan that leaves normal operations unaffected. The team must create a Backup vault for Azure Disk Backup through Azure CLI. A previous engineer used commands for the Recovery Services vault that protects entire VMs. Which command creates the correct vault type for the standalone disks?",
    "o": [
      "az backup protection enable-for-vm",
      "az dataprotection backup-vault create",
      "az backup vault create",
      "az disk create"
    ],
    "a": 1,
    "x": "The Data Protection command family manages Backup vaults. The backup vault CLI subgroup under az backup targets Recovery Services vaults.",
    "learn": "https://learn.microsoft.com/en-us/cli/azure/dataprotection/backup-vault"
  },
  {
    "id": "AZ104-C3-077",
    "t": "backup",
    "type": "s",
    "d": "monitor",
    "q": "A property company protects Windows VMs and standalone managed disks. The business continuity team uses Azure Site Recovery for a critical application. The IT director has scheduled a rehearsal and asks for a plan that leaves normal operations unaffected. The team stopped backups for an old VM and selected the option to retain its backup data. Deleting the now-unused Recovery Services vault still fails. No locks exist and no other resources are registered. What should you investigate first?",
    "o": [
      "The region of the resource group",
      "Whether the VM is currently deallocated",
      "Retained backup items and recovery points still associated with the vault",
      "The VM’s public IP address"
    ],
    "a": 2,
    "x": "Stopping protection while retaining data leaves backup items associated with the vault. Review retention and deletion requirements before cleanup.",
    "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-delete-vault"
  },
  {
    "id": "AZ104-C3-078",
    "t": "backup",
    "type": "s",
    "d": "monitor",
    "q": "A property company protects Windows VMs and standalone managed disks. The business continuity team uses Azure Site Recovery for a critical application. The IT director has scheduled a rehearsal and asks for a plan that leaves normal operations unaffected. The business wants to verify replicated VMs start in the secondary region and can communicate with each other. Production must keep running and replication must continue. No test system should connect to the live domain controllers. What should you perform?",
    "o": [
      "A production failover into the primary network",
      "A permanent reprotection to the primary region",
      "A restore that replaces the production VM disks",
      "A test failover into an isolated virtual network followed by test cleanup"
    ],
    "a": 3,
    "x": "A Site Recovery test failover creates test instances without switching production. Isolation avoids duplicate systems on the live network.",
    "learn": "https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-test-failover-to-azure"
  },
  {
    "id": "AZ104-C3-079",
    "t": "backup",
    "type": "s",
    "d": "monitor",
    "q": "A property company protects Windows VMs and standalone managed disks. The business continuity team uses Azure Site Recovery for a critical application. The IT director has scheduled a rehearsal and asks for a plan that leaves normal operations unaffected. A Windows VM protected by Azure VM Backup is healthy. One user accidentally deletes a small folder from a supported unencrypted data volume. The administrator must recover that folder from yesterday and avoid replacing the current VM or restoring a whole disk. Which operation should you select?",
    "o": [
      "File Recovery from the VM recovery point",
      "Restore disks and replace the VM configuration",
      "Site Recovery planned failover",
      "Restore as a new production VM"
    ],
    "a": 0,
    "x": "File Recovery exposes supported recovery-point volumes so selected files can be copied back without rolling back the VM.",
    "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm"
  },
  {
    "id": "AZ104-C3-080",
    "t": "backup",
    "type": "m",
    "d": "monitor",
    "q": "A property company protects Windows VMs and standalone managed disks. The business continuity team uses Azure Site Recovery for a critical application. The IT director has scheduled a rehearsal and asks for a plan that leaves normal operations unaffected. The company wants to keep its existing VM backup arrangement and add independent snapshot-based protection for a managed disk. Which two workload and vault pairings should appear in the design? Select two.",
    "o": [
      "Azure VM Backup with a Recovery Services vault",
      "Azure Disk Backup with a Backup vault",
      "Azure VM Backup with a Backup vault",
      "Azure Disk Backup with a Recovery Services vault"
    ],
    "a": [
      0,
      1
    ],
    "x": "Vault type follows the protected workload. The whole VM and independent managed disk use different vault types.",
    "learn": "https://learn.microsoft.com/en-us/azure/backup/backup-vault-overview"
  }
]);
