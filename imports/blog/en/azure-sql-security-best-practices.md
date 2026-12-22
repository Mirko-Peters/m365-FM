---
title: "Azure SQL security best practices: an 8-step checklist"
summary: "Azure SQL security best practices in order: managed identities, Entra-only authentication, private endpoints, just-in-time admins, encryption and auditing."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [azure-sql-database, managed-identity, azure-private-endpoint, privileged-identity-management, row-level-security, microsoft-defender-for-sql]
video: OtcoU18FenA
video_title: "Beyond the Firewall Why Your Azure SQL Security Is Obsolete"
video_date: 2026-12-05
keypoints:
  - "Microsoft Entra-only authentication blocks all SQL logins on a server but doesn't delete the existing accounts."
  - "The setting \"Allow Azure services and resources to access this server\" also admits services in other customers' subscriptions."
  - "Adding a private endpoint doesn't close the public endpoint of an Azure SQL logical server. You must disable public access separately."
  - "PIM for Groups can make membership in a group with database permissions temporary, with MFA, justification and approval."
  - "Always Encrypted keeps data unreadable for database administrators. Transparent data encryption does not."
  - "Azure SQL audit records cut the statement field after 4,000 characters."
faq:
  - q: "Does Entra-only authentication delete my SQL logins?"
    a: "No. Existing SQL logins and users stay in place, but they can't connect while the setting is on. If you turn Entra-only authentication off again, SQL authentication is allowed again. This gives you a rollback path, but remove old accounts once the switch is stable."
  - q: "Who can turn Entra-only authentication on or off?"
    a: "Microsoft names high-privileged roles such as subscription Owner and Contributor, plus SQL Security Manager. The SQL Server Contributor role can't change the setting. Assign the first three roles to few people, because each role can turn SQL authentication back on."
  - q: "Can I use the privatelink hostname in my connection string?"
    a: "No. Logins to <server>.privatelink.database.windows.net or directly to the private IP address fail by design. Keep <server>.database.windows.net in the connection string and let DNS resolve that name to the private endpoint."
  - q: "Is dynamic data masking enough to protect sensitive columns?"
    a: "Not on its own. Masking doesn't apply to users with administrative access such as db_owner, and Microsoft warns that users who can run ad hoc queries might work around it. Use it to reduce casual exposure, and Always Encrypted when administrators must not see the values."
  - q: "How long does Azure SQL keep audit logs?"
    a: "For audit logs in a storage account, the default retention value is 0, which means unlimited. You can set a number of days under Advanced properties. A new value applies only to logs written after the change, and logs older than the retention period are deleted."
---

Azure SQL security best practices start with identity, not the firewall: give applications managed identities, allow only Microsoft Entra authentication, and disable public network access. Then make admin rights temporary, limit what each identity can read, and turn on auditing and Microsoft Defender for SQL. This checklist covers Azure SQL Database.

## Which Azure SQL security best practices matter most?

Controls that remove a whole attack class, such as stolen passwords, matter most. The order is my recommendation; the settings come from Microsoft Learn.

| Step | Control | Risk it reduces | Check first |
|---|---|---|---|
| 1 | Managed identities for apps | Leaked connection strings | App and driver support Entra tokens |
| 2 | Entra-only authentication | Weak, shared or stolen SQL passwords | Features that don't work with it |
| 3 | Private endpoint, public access disabled | Logins from the internet | DNS and network routes |
| 4 | Just-in-time group membership | Standing admin rights | Group type and approvers |
| 5 | Database roles and row-level security | One identity reading everything | Queries of each app |
| 6 | Always Encrypted | Administrators reading sensitive values | Query limits |
| 7 | Auditing | No evidence after an incident | Log volume and truncation |
| 8 | Microsoft Defender for SQL | Unnoticed attacks and misconfiguration | Cost per server |

## Is the Azure SQL firewall enough?

No. An IP firewall rule checks where a connection comes from, not who is behind it. A stolen password works from any allowed address.

The riskiest shortcut is **Allow Azure services and resources to access this server**. It creates a rule named `AllowAllWindowsAzureIps`, and Microsoft warns that it admits connections from all Azure services, including those in other customers' subscriptions.

List your server-level rules in the `master` database:

```sql
SELECT * FROM sys.firewall_rules ORDER BY name;
```

Then check `sys.database_firewall_rules` in each database. Those rules are evaluated first and can admit addresses that no server-level rule covers.

## How do you remove passwords from Azure SQL? (steps 1 and 2)

Move applications to managed identities first, then enable Entra-only authentication. Otherwise, apps on SQL logins lose access.

**Switch the applications.** A managed identity is an identity in Microsoft Entra ID that Azure manages for a resource. Connect with an Entra identity that has `ALTER ANY USER`, create a database user and grant only the roles it needs. This example grants read access to the whole database:

```sql
CREATE USER [app-orders] FROM EXTERNAL PROVIDER;
ALTER ROLE db_datareader ADD MEMBER [app-orders];
```

In .NET apps, replace the user name and password in the connection string with `Authentication=Active Directory Default`. A user-assigned identity also needs `User Id=<client-id>`. See [replacing hard-coded secrets with managed identities](https://www.m365.fm/community/u/mirko-p/blog/azure-managed-identities-replace-hard-coded-secrets/).

**Find the remaining SQL users.** Run this in each database:

```sql
SELECT name, authentication_type_desc
FROM sys.database_principals
WHERE authentication_type IN (1, 2);
```

The values 1 and 2 stand for instance and database authentication. Ignore the built-in `dbo` user.

**Check for blockers.** Features that don't work with Entra-only authentication include elastic jobs, SQL Data Sync, SQL Insights (preview) and transactional replication from SQL Server or Managed Instance into the database.

**Enable Entra-only authentication.** Set a Microsoft Entra admin first, because the change fails without one. Use a group, since only one admin object is allowed.

```azurecli
az sql server ad-only-auth enable --resource-group rg-data --name sql-prod
```

Check the result with `SELECT SERVERPROPERTY('IsExternalAuthenticationOnly')`; 1 means enabled.

## How do you take Azure SQL off the public internet? (step 3)

Create a private endpoint, test it, then disable public network access separately.

1. Create the endpoint on the **Private access** tab under **Security** > **Networking** of the logical server.
2. Confirm that clients resolve `<server>.database.windows.net` to the private IP address.
3. Open the required ports. The recommended Redirect connection policy needs 1433 through 65535 between the client networks and the endpoint's virtual network.
4. On the **Public access** tab, set **Public network access** to **Disable**.

Public connections then fail with error 47073.

TLS 1.0 and 1.1 are retired, but Microsoft still recommends setting **Minimum TLS Version** to 1.2 on the **Connectivity** tab after testing your apps. You can't revert to the default.

See [how private endpoints work](https://www.m365.fm/community/u/mirko-p/blog/azure-private-link-explained-private-endpoints/).

## How do you give admins just-in-time access to Azure SQL? (step 4)

Grant database permissions to an Entra group and manage its membership with Privileged Identity Management (PIM) for Groups.

Create a security group, add it with `CREATE USER [group-name] FROM EXTERNAL PROVIDER`, and assign the database role. Engineers become eligible members and activate when needed. The policy can require approval, MFA and justification, and limit duration.

Limits:

- PIM requires Microsoft Entra ID P2 or Microsoft Entra ID Governance licenses.
- Dynamic groups and groups synchronized from on-premises can't be managed in PIM for Groups.
- PIM removes the membership within seconds, but an application that cached it might still allow access.
- `db_owner` can change security settings, and its permissions can't be restricted. My rule of thumb: nobody holds it permanently on production, except a documented emergency account.

## How do you protect sensitive data in Azure SQL? (steps 5 and 6)

Use row-level security to limit users and apps, and Always Encrypted to keep out administrators. Transparent data encryption (TDE) is on by default for new databases, but protects files at rest, not query results.

| You want to stop | Use | Main limit |
|---|---|---|
| Someone reading stolen database or backup files | TDE | No effect on users who can query |
| A user or app reading other people's rows | Row-level security | `db_owner` can alter or drop the policy; crafted queries can leak values |
| Administrators reading card or ID numbers | Always Encrypted | Few query operations without secure enclaves |
| Undetected changes to records | Ledger tables | Makes tampering evident; doesn't restrict reading |

Row-level security also applies to queries from AI assistants, whatever the prompt says. If the assistant connects with one shared identity, the app has to pass the user ID, for example through `SESSION_CONTEXT`.

## How do you set up Azure SQL auditing and Defender for SQL? (steps 7 and 8)

Turn on server-level auditing to cover existing and new databases. For many busy databases, Microsoft recommends database-level auditing instead, because server-level logs get large and slow to search. Avoid enabling both without a specific reason; the database is then audited twice.

Audit records keep only the first 4,000 characters of the `statement` and `data_sensitivity_information` fields. Statements can contain personal data, so restrict log access.

Add [Microsoft Defender for SQL](https://www.m365.fm/entity/microsoft-defender-for-sql/) for vulnerability assessment and threat alerts. Microsoft recommends enabling it at subscription level; billing is per server.

## Where should you start on an existing server?

My recommendation: turn on auditing (step 7) today, because the log shows who still uses SQL logins. List firewall rules and SQL users, then move one low-risk application to a managed identity. Once the log shows none for a full business cycle, including month-end jobs, enable Entra-only authentication, then close public access. Just-in-time access and data protection follow.

## Sources

- [Secure your Azure SQL Database (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/secure-database)
- [Playbook for common security requirements (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/security-best-practice)
- [Microsoft Entra-only authentication (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/authentication-azure-ad-only-authentication?view=azuresql)
- [Microsoft Entra authentication for Azure SQL (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/authentication-aad-overview?view=azuresql)
- [Connect App Service to SQL Database with a managed identity (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/app-service/tutorial-connect-msi-sql-database)
- [sys.database_principals (Microsoft Learn)](https://learn.microsoft.com/en-us/sql/relational-databases/system-catalog-views/sys-database-principals-transact-sql)
- [Configure Microsoft Entra authentication (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/authentication-aad-configure?view=azuresql)
- [IP firewall rules (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/firewall-configure)
- [Connectivity settings (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/connectivity-settings?view=azuresql)
- [Azure Private Link for Azure SQL Database (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/private-endpoint-overview?view=azuresql)
- [PIM for Groups (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-groups)
- [Bring groups into PIM (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/groups-discover-groups)
- [Activate group membership in PIM (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/groups-activate-roles)
- [Microsoft Entra ID Governance licensing (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/licensing-fundamentals)
- [Row-level security (Microsoft Learn)](https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security)
- [Always Encrypted (Microsoft Learn)](https://learn.microsoft.com/en-us/sql/relational-databases/security/encryption/always-encrypted-database-engine)
- [Auditing for Azure SQL Database (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/auditing-overview?view=azuresql)
- [Server-level and database-level auditing (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/auditing-server-level-database-level?view=azuresql)
- [Set up auditing (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/auditing-setup?view=azuresql)
- [Microsoft Defender for SQL (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/database/azure-defender-for-sql?view=azuresql)
