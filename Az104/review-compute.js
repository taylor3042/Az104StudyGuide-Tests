// Compute content review. Load after the source bank and before building question indexes.
(() => {
  const questions = new Map([...EXAM.questions, ...EXAM.cases.flatMap(c => c.qs)].map(q => [q.id, q]));
  const references = [
  [
    "azure/azure-resource-manager/templates/deployment-modes",
    "c01 k17 e26"
  ],
  [
    "azure/azure-resource-manager/bicep/deploy-to-subscription",
    "c02 c63 k16"
  ],
  [
    "azure/azure-resource-manager/bicep/bicep-cli",
    "c03 c65"
  ],
  [
    "azure/azure-resource-manager/templates/deploy-what-if",
    "c04"
  ],
  [
    "azure/azure-resource-manager/templates/key-vault-parameter",
    "c05"
  ],
  [
    "azure/azure-resource-manager/bicep/parameters",
    "c06 k20"
  ],
  [
    "azure/azure-resource-manager/templates/export-template-portal",
    "c07 c64 k21"
  ],
  [
    "azure/azure-resource-manager/bicep/bicep-functions-string",
    "c08 c10"
  ],
  [
    "azure/azure-resource-manager/bicep/resource-dependencies",
    "c09"
  ],
  [
    "azure/virtual-machines/availability",
    "c11 c16 c26 e20"
  ],
  [
    "azure/virtual-machines/windows/change-availability-set",
    "c12 x04"
  ],
  [
    "azure/virtual-machines/availability-set-overview",
    "c13 e21"
  ],
  [
    "azure/virtual-machines/sizes/resize-vm",
    "c14 c70 k01"
  ],
  [
    "azure/virtual-machines/managed-disks-overview",
    "c15"
  ],
  [
    "azure/virtual-machines/disks-types",
    "c17"
  ],
  [
    "azure/virtual-machines/windows/expand-os-disk",
    "c18"
  ],
  [
    "azure/virtual-machines/disks-enable-host-based-encryption-portal",
    "c19 c20 c68 c69"
  ],
  [
    "azure/azure-resource-manager/management/move-limitations/virtual-machines-move-limitations",
    "c21 e22"
  ],
  [
    "azure/resource-mover/tutorial-move-region-virtual-machines",
    "c22 sC2_2"
  ],
  [
    "azure/virtual-machines/states-billing",
    "c23 k02"
  ],
  [
    "azure/virtual-machines/extensions/custom-script-windows",
    "c24"
  ],
  [
    "azure/azure-sql/virtual-machines/windows/performance-guidelines-best-practices-storage",
    "c25"
  ],
  [
    "azure/azure-monitor/autoscale/autoscale-best-practices",
    "c27 c28 e25"
  ],
  [
    "azure/virtual-machine-scale-sets/virtual-machine-scale-sets-scale-in-policy",
    "c29"
  ],
  [
    "azure/virtual-machine-scale-sets/virtual-machine-scale-sets-instance-protection",
    "c30"
  ],
  [
    "azure/virtual-machine-scale-sets/virtual-machine-scale-sets-upgrade-policy",
    "c31"
  ],
  [
    "azure/virtual-machine-scale-sets/virtual-machine-scale-sets-orchestration-modes",
    "c32"
  ],
  [
    "azure/container-registry/container-registry-skus",
    "c33 k27 k2_3"
  ],
  [
    "azure/container-instances/using-azure-container-registry-mi",
    "c34"
  ],
  [
    "azure/container-instances/container-instances-restart-policy",
    "c35 k25 k2_4"
  ],
  [
    "azure/container-instances/container-instances-update",
    "c36"
  ],
  [
    "azure/container-apps/scale-app",
    "c37 c38 c39 k26 k2_5"
  ],
  [
    "azure/container-apps/traffic-splitting",
    "c40"
  ],
  [
    "azure/container-instances/container-instances-container-groups",
    "c41"
  ],
  [
    "azure/container-registry/container-registry-quickstart-task-cli",
    "c42"
  ],
  [
    "azure/app-service/deploy-staging-slots",
    "c43 c48 c49 c54 c55 x05 k2_1 k2_2 k4_2 e24"
  ],
  [
    "azure/app-service/configure-ssl-bindings",
    "c44 c81"
  ],
  [
    "azure/app-service/app-service-web-tutorial-custom-domain",
    "c45 c46 c82"
  ],
  [
    "azure/app-service/configure-ssl-certificate",
    "c47"
  ],
  [
    "azure/app-service/overview-vnet-integration",
    "c50 c85"
  ],
  [
    "azure/app-service/overview-private-endpoint",
    "c51"
  ],
  [
    "azure/app-service/manage-backup",
    "c52 c83 c84"
  ],
  [
    "azure/app-service/overview-hosting-plans",
    "c53 c74 c77"
  ],
  [
    "azure/app-service/manage-scale-up",
    "sC1_1 sC1_2 sC1_3 c76"
  ],
  [
    "azure/azure-resource-manager/management/move-resource-group-and-subscription",
    "sC2_1"
  ],
  [
    "azure/site-recovery/azure-to-azure-tutorial-migrate",
    "sC2_3"
  ],
  [
    "azure/azure-resource-manager/templates/parameters",
    "c56"
  ],
  [
    "azure/azure-resource-manager/templates/copy-resources",
    "c57"
  ],
  [
    "azure/azure-resource-manager/templates/resource-dependency",
    "c58"
  ],
  [
    "azure/azure-resource-manager/templates/template-functions-resource",
    "c59"
  ],
  [
    "azure/azure-resource-manager/bicep/loops",
    "c60 k18"
  ],
  [
    "azure/azure-resource-manager/bicep/conditional-resource-deployment",
    "c61"
  ],
  [
    "azure/azure-resource-manager/bicep/existing-resource",
    "c62"
  ],
  [
    "azure/virtual-machines/spot-vms",
    "c66"
  ],
  [
    "windows-server/get-started/azure-hybrid-benefit",
    "c67"
  ],
  [
    "azure/virtual-machines/sizes/memory-optimized/e-family",
    "c71"
  ],
  [
    "azure/virtual-machines/sizes/general-purpose/b-family",
    "c72"
  ],
  [
    "azure/container-apps/ingress-overview",
    "c73"
  ],
  [
    "azure/app-service/app-service-plan-manage",
    "c75 e18 z19"
  ],
  [
    "azure/app-service/deploy-continuous-deployment",
    "c78"
  ],
  [
    "azure/app-service/configure-common",
    "c79 c80"
  ],
  [
    "azure/app-service/app-service-ip-restrictions",
    "c86"
  ],
  [
    "azure/azure-resource-manager/bicep/child-resource-name-type",
    "k19"
  ],
  [
    "azure/virtual-machines/linux/disks-enable-host-based-encryption-cli",
    "k22"
  ],
  [
    "powershell/module/az.compute/add-azvmdatadisk",
    "k23"
  ],
  [
    "cli/azure/monitor/autoscale/rule?view=azure-cli-latest",
    "k24"
  ],
  [
    "cli/azure/appservice/plan",
    "k28"
  ],
  [
    "cli/azure/webapp/config/appsettings",
    "k29"
  ],
  [
    "cli/azure/webapp/traffic-routing",
    "k30"
  ],
  [
    "azure/templates/microsoft.web/serverfarms",
    "k31"
  ],
  [
    "azure/virtual-network/virtual-networks-faq",
    "e19"
  ],
  [
    "azure/container-apps/compare-options",
    "e23"
  ],
  [
    "azure/virtual-network/virtual-network-network-interface-vm",
    "z06 z07"
  ],
  [
    "azure/virtual-machines/ephemeral-os-disks",
    "z08"
  ],
  [
    "troubleshoot/azure/virtual-machines/windows/redeploy-to-new-node-windows",
    "z09"
  ],
  [
    "troubleshoot/azure/virtual-machines/windows/serial-console-overview",
    "z10"
  ],
  [
    "azure/container-apps/custom-virtual-networks",
    "z11"
  ],
  [
    "azure/virtual-machines/move-virtual-machines-regional-zonal-portal",
    "z21"
  ],
  [
    "azure/backup/backup-azure-vm-backup-faq",
    "r01"
  ],
  [
    "azure/virtual-machines/windows/disk-encryption-key-vault",
    "r05"
  ]
];
  for (const [path, ids] of references) {
    for (const id of ids.split(' ')) {
      questions.get(id).learn = 'https://learn.microsoft.com/en-us/' + path;
    }
  }

  function revise(id, changes) { Object.assign(questions.get(id), changes); }
  function option(id, index, text) { questions.get(id).o[index] = text; }
  const topic = id => EXAM.domains.find(d => d.id === 'compute').topics.find(t => t.id === id);
  const hook = (id, truth) => {
    const item = EXAM.hooks.find(h => h.qs.includes(id));
    if (item) item.truth = truth;
  };

  revise('c04', {x: 'What-if predicts changes to resources. Validation checks a proposed deployment but does not produce this change list.'});
  revise('c08', {q: 'Which Bicep expression produces the same storage account name suffix each time you deploy to the same resource group?', x: 'uniqueString hashes its inputs deterministically. Include a workload-specific input if you need distinct names for multiple accounts in one group. Check global name availability before creation.'});
  revise('c14', {q: 'Your target VM size is supported in the region and compatible with the VM, but the current hardware cluster does not offer it. What should you try?', x: 'Deallocation releases the host allocation and allows placement on a compatible cluster, subject to regional capacity and quota.'});
  option('c16', 2, 'Use a Premium SSD OS disk and Premium SSD data disks');
  revise('c17', {q:'A database needs a data disk with independently adjustable IOPS, throughput, and capacity. The design excludes Ultra Disk. Which remaining disk type meets these requirements?'});
  revise('c29', {x:'OldestVM selects the oldest eligible instance after zone balancing and applicable protection constraints.'});
  revise('c31', {x:'Rolling mode upgrades batches and evaluates their health between batches. Automatic mode provides no ordering guarantee and can take all instances down together. Manual mode requires an explicit instance upgrade.'});
  revise('c34', {q:'An ACI container group must pull images from a registry configured for RBAC Registry Permissions, without a stored registry password. What should you do?', x:'Use a managed identity for the image pull and grant AcrPull at the registry. Registries configured for ABAC repository permissions instead use Container Registry Repository Reader.'});
  revise('c35', {q:'A container in Azure Container Instances must retry after a nonzero exit and remain stopped after a successful exit. Which restart policy meets both requirements?'});
  revise('c36', {x:'Changing CPU or memory requires deleting the group and deploying it again with the updated requests.'});
  revise('c37', {q:'An Azure Storage queue drives a worker. You need a managed container service with a queue-length scaling rule, up to 30 replicas and zero running replicas when idle. Which option fits?'});
  revise('c38', {q:'A Container App has one HTTP scaling rule with a target of 10 concurrent requests per replica and a maximum of 10 replicas. The scale metric is steady at 45. What is the target replica count?', x:'The target is ceil(45 ÷ 10) = 5. The observed running count can differ temporarily while replicas start or stop.'});
  revise('c45', {q:'You want www.contoso.com to follow the web app’s default hostname and protect the binding against subdomain takeover. Which pair of DNS records should you configure?'});
  revise('c52', {q:'You are configuring a new App Service backup for a web app and its Azure SQL database. You need downloadable app files and database point-in-time recovery. Which design satisfies both requirements?', x:'Use a custom App Service backup to your storage account for downloadable app files, and Azure SQL automated backups for database recovery. From April 2026, new custom backup configurations cannot add linked Azure SQL or SQL Server databases.'});
  option('c52', 1, 'Use a custom App Service backup to a storage account and Azure SQL native backups');
  revise('c57', {q:'An ARM template must create three storage accounts. Their globally available names must use the prefix st, a zero-based index, and a deterministic resource-group suffix. What should you add?'});
  option('c57', 0, '"copy": {"name":"stLoop","count":3} and name "[concat(\'st\',copyIndex(),uniqueString(resourceGroup().id))]"');
  revise('c64', {q:'You need the template submitted in a successful deployment last week. The deployment is still in the history of RG-App. Where can you export its template?',x:'Select the deployment in the resource group’s deployment history to export its submitted template. Secure parameter values are withheld.'});
  revise('c73', {q:'Only other apps in the same Container Apps environment should be able to call this HTTP API. Which ingress setting should you configure?',x:'Internal app ingress limits access to the same Container Apps environment. Access from a different client in the VNet requires a different ingress design.'});
  revise('c77', {q:questions.get('c77').q.replace('.NET 8 API','.NET API')});
  revise('c82', {q:'You are preparing to migrate shop.contoso.com to App Service while its traffic still goes to the old provider. Which DNS record verifies ownership before changing the traffic record?',x:'Publish a TXT record named asuid.shop containing the app’s domain verification ID. This verifies ownership before the CNAME is switched.'});
  revise('c85', {x:'Use a dedicated integration subnet delegated to Microsoft.Web/serverFarms. Regional VNet integration provides outbound access from the app.'});
  revise('k20', {q:'Which Bicep parameter declaration marks a password as secure so its value is withheld from deployment history?',x:'The secure decorator marks a string or object parameter as sensitive. Avoid returning secrets in ordinary outputs or writing them to resource properties that expose their values.'});
  revise('k25', {q:questions.get('k25').q.replace("runs once, has 2 GB RAM, and doesn't restart after success", "uses 2 GB of RAM, retries failures, and stays stopped after success").replace('--cpu 1','--os-type Linux --cpu 1')});
  revise('k26', {q:questions.get('k26').q.replace('How many replicas run?', 'What target replica count does the queue rule calculate?')});
  revise('k31', {q:questions.get('k31').q.replace("name: 'asp1'  location: loc  sku:", "name: 'asp1'\n  location: loc\n  sku:").replace("name: 'app1'  location: loc", "name: 'app1'\n  location: loc\n  kind: 'app,linux'")});
  revise('e25', {q:questions.get('e25').q.split(' It currently runs')[0] + ' Sustained CPU demand continues to trigger scale-out. What is the highest instance count the autoscale profile allows?',x:'The configured maximum is 10. Evaluation intervals, cooldown, and instance provisioning affect how long it takes to get there.'});
  revise('z21', {q:'A supported regional VM must move into availability zone 2 within the same region. Which generally available portal workflow can you use?',x:'The regional-to-zonal move workflow resolves dependencies and provisions a target VM in the chosen zone. Validate the target before cleaning up source resources.'});
  option('z21', 1, 'Use the regional-to-zonal move workflow and select zone 2');
  revise('r05', {q:questions.get('r05').q.replace('You enable Azure Disk Encryption', 'You maintain a legacy Azure Disk Encryption deployment').replace('on VM1','for VM1'),x:'Azure Disk Encryption requires the key vault and VM in the same subscription and region. Microsoft schedules ADE retirement for September 15, 2028 and recommends encryption at host for new deployments.'});
  revise('k2_2', {q:'After a completed slot swap, how do you ensure the staging slot retains its staging database connection string?',x:'Mark the connection string as a deployment slot setting on both slots. During swap warm-up, App Service applies target-slot settings to source instances. Design separate database access controls if staging must never access production.'});
  const litware = EXAM.cases.find(c => c.qs.some(q => q.id === 'k2_2'));
  litware.tabs = litware.tabs.map(([title, body]) => [title, body.replace('The production database connection string must never be used by staging.', 'After each completed swap, the staging slot must retain its staging database connection string.').replace('and cost nothing when the queue is empty', 'and scale down to zero running replicas when the queue is empty')]);

  const backupNote = 'Automatic App Service backups cover app files and configuration. Custom backups target your storage account and can be downloaded. For a new backup configuration, use the database service’s own backup and restore capabilities for linked databases.';
  const acrNote = 'For managed identity image pulls, use AcrPull in registry RBAC mode or Container Registry Repository Reader in repository ABAC mode.';
  const zoneNote = 'A VM can belong to an availability set or a zone. To move a supported regional VM into a zone, use a regional-to-zonal migration workflow.';
  const dnsNote = 'Use CNAME for a subdomain and A for the apex. Publish the verification ID in TXT asuid.www for www, or asuid for the apex. The TXT record also helps prevent subdomain takeover.';
  topic('appservice').traps[3] = dnsNote;
  topic('appservice').traps[4] = backupNote;
  topic('containers').traps[1] = acrNote;
  topic('vmss').traps[4] = questions.get('c31').x;
  topic('vm').traps[2] = zoneNote;
  topic('vm').traps[7] += ' ADE is scheduled to retire on September 15, 2028. Plan new VM deployments around encryption at host where supported.';
  topic('arm').traps[0] += ' Microsoft recommends deployment stacks for new deployments that must delete resources. Review what-if before using complete mode in existing deployments.';
  hook('c52', backupNote);
  hook('c45', dnsNote);
  hook('c34', acrNote);
  hook('c31', questions.get('c31').x);
  hook('z21', zoneNote);
  for (const item of EXAM.code.filter(item => item.t === 'containers' && item.cli.includes('AcrPull'))) item.note = 'Geo-replication requires Premium. ' + acrNote;
})();

