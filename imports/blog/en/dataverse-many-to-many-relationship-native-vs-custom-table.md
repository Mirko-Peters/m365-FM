---
title: "Dataverse Many-to-Many Relationship: Native or Custom Table?"
summary: "A Dataverse many-to-many relationship works natively if you only need the link. Use a custom table with two lookups when the link needs its own data or flows."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [dataverse, dataverse-table-relationships, dataverse-alternate-keys, power-apps, power-automate, model-driven-app]
video: wda5ONbSqlY
video_title: "Dataverse Simply Explained"
video_date: 2026-12-05
keypoints:
  - "A native Dataverse many-to-many relationship stores its links in a hidden intersect table that can't hold custom columns."
  - "A custom intersect table is a normal Dataverse table with one lookup to each of the two tables it connects."
  - "Power Automate cloud flows can't be triggered when rows are associated through a native many-to-many relationship."
  - "Dataverse has no built-in conversion between a native many-to-many relationship and a custom intersect table, so switching means migrating data."
  - "Deleting a native many-to-many relationship also deletes its relationship table and every link stored in it."
  - "Linking rows through a native many-to-many relationship requires the Append privilege on both tables."
  - "An alternate key across both lookup columns stops the same pair from being entered twice in a custom intersect table, as long as neither lookup is empty."
faq:
  - q: "Can I create two many-to-many relationships between the same two tables?"
    a: "Yes. You must edit the generated relationship name and relationship table name so that both are unique. For model-driven apps, also set custom labels under Advanced options, so users can tell the two related lists apart."
  - q: "Can a table have a many-to-many relationship with itself?"
    a: "Yes, Dataverse supports self-referential many-to-many relationships, for example to link related products. Use custom labels in this case, so users can tell which side of the relationship they are looking at."
  - q: "Why is my table missing from the many-to-many list?"
    a: "Not every Dataverse table can take part in a many-to-many relationship. If the designer doesn't offer the table, you can't create the relationship with it. Developers can check a table with the CanManyToMany message."
  - q: "Can Power Automate create a many-to-many link?"
    a: "Yes. The Relate rows action of the Microsoft Dataverse connector links two existing rows, and Unrelate rows removes the link. Both support one-to-many and many-to-many relationships and need the full OData identifier of the second row."
  - q: "Is a multiselect choice column an alternative to a many-to-many relationship?"
    a: "For a short, fixed list, yes. Microsoft's training suggests choice columns for fixed lists such as countries, and a many-to-many relationship for tags that people manage at runtime, or that must be deactivated or secured."
---

A Dataverse many-to-many relationship lets many rows in one table link to many rows in another. Use the native version when you only need to know that two rows are connected. Build a custom table with two lookups when the link has its own data, security, or automation. Decide early, because Dataverse can't convert one into the other.

## What is a many-to-many relationship in Dataverse?

In Dataverse, a many-to-many (N:N) relationship connects two tables through a third one, called the relationship table or intersect table. Each row in it links one row from each side.

For example, one person can own several vehicles, and one vehicle can belong to several people. A lookup column on the vehicle holds only one owner, so a one-to-many relationship isn't enough.

New to tables and lookups? Start with [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

You can build N:N in two ways:

- **Native:** Dataverse creates and manages a hidden intersect table.
- **Custom:** you create the intersect table yourself and give it a many-to-one relationship to each side. Microsoft calls this the "manual many-to-many" pattern.

## Native many-to-many or custom intersect table: which should you use?

Use native N:N for plain links such as tags, and a custom table for links that behave like business records. Microsoft recommends the manual pattern only when you need to store extra data about the relationship.

| Question | Native N:N | Custom intersect table |
|---|---|---|
| Can the link have its own columns? | No | Yes |
| Is the table visible to makers? | No | Yes |
| Can a flow start when a link is created? | No | Yes, like for any other table row |
| How is linking secured? | Append privilege on both tables | Privileges on the intersect table, plus Append To on the two linked tables |
| Who cleans up the links? | Dataverse | You, through cascade settings |
| How easy is linking many rows at once? | Easy, especially in model-driven apps | More steps per row |
| Typical example | Tags on an article | Purchase, booking, or event attendance |

My rule of thumb: if you can describe the link with a noun, build a table. "Purchase," "enrollment," and "assignment" all have a date, a status, and probably an owner. "Has the tag" doesn't.

Will anyone want to know *since when* or *why* two rows are linked? If the answer is "maybe," I recommend the custom table.

## How do you create a many-to-many relationship in Dataverse?

You create a native many-to-many relationship in the Power Apps maker portal, in the **Relationships** area of either table:

1. Go to make.powerapps.com, select **Solutions** and open your solution.
2. Open one of the two tables and select **Relationships**.
3. Select **New relationship** > **Many-to-many**.
4. Choose the other table under **Related (Many)**.
5. Select **Done** and save the table.

You can't change the connected tables afterwards. You can only delete the relationship, which also deletes all its links.

## How do you create a custom intersect table in Dataverse?

Create a normal table for the link and add two lookups. For vehicle purchases:

1. Create a table called **Purchase**.
2. Add a lookup to **Contact** and a lookup to **Vehicle**, and make both required.
3. Add the columns that describe the link, such as purchase date, price, and payment status.
4. Under **Keys**, create an alternate key.
5. Set the delete behavior of both relationships.

**The key prevents duplicates.** Without it, users can enter the same pair twice. Keys can include lookup columns, so an [alternate key](https://www.m365.fm/entity/dataverse-alternate-keys/) on Contact and Vehicle makes each pair unique. Dataverse doesn't enforce uniqueness when a key column is empty, so fill both lookups in imports and flows too. If the same person can buy the same vehicle again, add the purchase date to the key and always fill it.

**The delete behavior prevents orphans.** With **Remove Link**, deleting a contact only empties the lookup, and a purchase without a buyer remains. **Restrict** blocks the deletion while purchases exist. **Cascade All** deletes the purchases too.

Microsoft's own pages don't fit together neatly here. The architecture guidance says to use cascade options so that the intersect row disappears when either related row is removed. The relationship reference says a table that is already the related table in one cascading relationship can't get a second one. Test both deletions in a development environment first.

I recommend **Restrict** on both sides for transactions such as purchases, because their history shouldn't vanish with a contact. Use **Cascade All** only on the side that truly owns the link.

## How do you use many-to-many relationships in Power Apps?

In canvas apps you link rows of a native N:N relationship with the `Relate` function and remove the link with `Unrelate`. Both work only in behavior formulas such as a button's `OnSelect`:

```
Relate( Gallery1.Selected.Contacts, ComboBox1.Selected )
Unrelate( Gallery1.Selected.Contacts, ThisItem )
```

The functions never create or delete a record; both rows must already exist. Only the data in the first argument refreshes automatically. If the other side is on screen too, call `Refresh` for that table.

Microsoft's training material names two pitfalls:

- **Forms:** adding an N:N field to an auto-generated canvas form causes an error. The workaround is to unlock the card, point the `Choices` function in `Items` to the related table, and clear the card's `Update` property. Save the selection in a collection before you submit the form, then create the links with `Relate`.
- **Galleries:** showing linked rows as a comma-separated list makes one extra call per gallery row. Load the links only for the selected row instead.

A custom intersect table avoids `Relate`: each link is a normal row that a form or `Patch` can write.

## Why doesn't Power Automate trigger on a many-to-many relationship?

The Dataverse trigger **When a row is added, modified or deleted** doesn't support 1:N or N:N relationships. Linking or unlinking rows through a native many-to-many relationship therefore can't start a cloud flow.

If a new link must start an approval or an email, use a custom intersect table and trigger on its rows.

## Can you convert a native many-to-many relationship to a custom table?

No, Dataverse has no built-in conversion in either direction. You have to migrate the data. My suggested order:

1. Create the custom table with both lookups, the key, and the delete behavior.
2. Read the existing pairs. In FetchXML, use nested joins through the intersect table, as shown in [FetchXML multi-table queries](https://www.m365.fm/community/u/mirko-p/blog/fetchxml-multi-table-queries-dataverse-list-rows-action/).
3. Create one row per pair and compare the counts.
4. Switch apps, flows, and reports to the new table.
5. Delete the old relationship last, because its links go with it.

For cascades and joins at scale, see [Dataverse data model design](https://www.m365.fm/community/u/mirko-p/blog/dataverse-data-model-design-for-performance/).

## Sources

- [Table relationships (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-entity-relationships)
- [Create many-to-many table relationships overview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-nn-relationships)
- [Create many-to-many table relationships using Power Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-nn-relationships-portal)
- [Complex relationships in Dataverse, reference architecture (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/architecture/reference-architectures/complex-relationships-dataverse)
- [Create a many-to-many relationship between tables (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/create-relationship-between-cds-entities/4-many-to-many)
- [Work with many-to-many relationships (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/reduce-complexity-dataverse-table/3-many-to-many-relationships)
- [Add a lookup column and relationship behavior (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-entity-lookup)
- [Define alternate keys for a table (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity)
- [Define alternate keys to reference rows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records)
- [Table relationship eligibility (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/entity-relationship-eligibility)
- [Relate and Unrelate functions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-relate-unrelate)
- [Relate or unrelate rows with Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/dataverse/relate-unrelate-rows)
- [Trigger flows when a row is added, modified or deleted (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Security roles and privileges (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
