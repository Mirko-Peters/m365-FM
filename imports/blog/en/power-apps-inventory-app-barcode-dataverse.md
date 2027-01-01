---
title: "Power Apps Inventory App: Build One with Barcode and Dataverse"
summary: "A Power Apps inventory app needs item and movement tables in Dataverse, a unique barcode key and a scan screen. See the build steps, formulas and limits."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [power-apps, dataverse, power-apps-barcode-scanner, dataverse-alternate-keys, canvas-app, power-automate]
video: EX7MhWuCCfQ
video_title: "Stop Using Excel for Inventory: Power Apps Barcode Scanning Guide"
video_date: 2026-12-31
keypoints:
  - "Store each receipt, issue and count correction as a new movement row instead of overwriting a stock number."
  - "Dataverse rejects a duplicate barcode only if you define an alternate key on that column, and NULL values are not checked for uniqueness."
  - "The Power Apps barcode reader control works on Android, iOS and Windows devices, but not in a web browser."
  - "A Power Automate flow with the Dataverse row trigger runs after the row is saved, so it can flag a bad booking but not block it."
  - "Dataverse rollup columns recalculate on a schedule with a default minimum recurrence of one hour, so they are not live stock figures."
  - "Running an app on Dataverse requires a standalone Power Apps plan, licensed or pay-as-you-go; Microsoft 365 licenses are not enough."
faq:
  - q: "Can I use a USB or Bluetooth barcode scanner with Power Apps?"
    a: "Usually, if the scanner works in keyboard mode and types the code into a text input. Use the input's OnChange property to run the lookup, because OnScan belongs to the barcode reader control. Microsoft's text input page doesn't document hardware scanners, so test your exact model."
  - q: "Can a Power Apps inventory app work offline in the warehouse?"
    a: "Yes, if you build it as a standalone canvas app on Dataverse, turn on offline use and run it in Power Apps Mobile. Stock figures on the device can then be out of date, and [server-side validation can still reject a booking during sync](https://learn.microsoft.com/en-us/power-apps/mobile/resolve-sync-conflicts). Dataverse logs these errors in the Sync Error table, so plan who reviews them."
  - q: "Can I build the inventory app on SharePoint lists instead?"
    a: "Yes, for a small list with simple rules. I would choose Dataverse once you need related tables, keys across several columns, or users who may add bookings but not change them. Formulas and permissions differ, so decide before you build."
  - q: "How do I handle serial numbers or batches?"
    a: "For serialized assets, create one row per physical unit and put the unique key on the serial number or asset tag. For batches, add a batch table related to the item and point each movement to a batch. A product barcode alone identifies the type of item, not the individual piece."
---

To build a Power Apps inventory app, create Dataverse tables for items, locations and stock movements, with a unique key on the barcode. Then build a canvas app screen that scans a code, looks up the item and saves each booking as a new row. Security roles and server-side rules protect the data behind the screen.

## What tables does a Power Apps inventory app need?

A basic app needs three tables: items, locations and stock movements. A movement is one row that records what changed, by how much and where.

| Table | Main columns | Key or rule |
|---|---|---|
| Stock Items | Name, Barcode (text), Unit | Alternate key on Barcode |
| Locations | Name, Location Code (text) | Alternate key on Location Code |
| Stock Movements | Item (lookup), Location (lookup), Quantity, Reason (choice), Scan ID (text) | Alternate key on Scan ID |

Store receipts as positive quantities and issues as negative ones. A transfer is two rows: minus at the old location, plus at the new one.

Never let the app overwrite a "current stock" number. If two people read 10 and each subtract 1, both may save 9. Two movement rows keep both bookings.

### How do you stop duplicate barcodes?

Define an [alternate key](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records) on Barcode. Dataverse doesn't reject duplicates by itself, as the video suggests. The key must exist and have the status Active.

- Uniqueness isn't enforced for NULL values, so every item needs a barcode.
- Characters such as `/`, `#` or `&` in the key value break updates and upserts that address the row by key.

If pieces and cartons have different barcodes, use a separate barcode table with a pack quantity.

## How do you build the barcode scan screen in Power Apps?

Scan the code, look it up in Dataverse and allow the booking only when an item was found. The formulas adapt Microsoft's documented patterns; I have not run them. Replace the names with yours.

1. Create a blank canvas app and add the Dataverse tables.
2. Select **Insert > Media > Barcode reader**.
3. Set its `OnScan` property:

```powerfx
Set(varCode, Trim(First(BarcodeReader1.Barcodes).Value));
Set(varItem, LookUp('Stock Items', Barcode = varCode));
Set(varScanId, Text(GUID()));
If(
    IsBlank(varItem),
    Notify("Unknown barcode: " & varCode, NotificationType.Error)
)
```

4. Show the item name and unit, and add inputs for location, quantity and reason. Set the `Items` property of `LocationPicker` to `Locations` and of `ReasonPicker` to `Choices('Stock Movements'.Reason)`. Staff enter issues as negative quantities, or your formula multiplies them by -1.
5. Save the booking with a button:

```powerfx
IfError(
    Patch(
        'Stock Movements',
        Defaults('Stock Movements'),
        {
            Item: varItem,
            Location: LocationPicker.Selected,
            Quantity: Value(QuantityInput.Text),
            Reason: ReasonPicker.Selected.Value,
            'Scan ID': varScanId
        }
    ),
    Notify("Not saved: " & FirstError.Message, NotificationType.Error),
    Notify("Booking saved", NotificationType.Success);
    Set(varItem, Blank())
)
```

6. Publish the app and test it in Power Apps Mobile, because the barcode reader doesn't work in web browsers.

The Scan ID is my addition. If someone taps twice or retries after a network error, the second row has the same ID and the alternate key rejects it. In that case the app shows "Not saved" although the first booking exists, so check for the Scan ID before you book again. A transfer needs a separate ID for each of its two rows. Disable the button while `varItem` is blank or the quantity is invalid.

For scan modes, see the [barcode reader control reference](https://www.m365.fm/community/u/mirko-p/blog/power-apps-barcode-reader-control-replaces-barcode-scanner/).

## How do you validate scanned barcodes and quantities?

Validate in the app for fast feedback and in Dataverse for protection.

| Check | Where | Blocks the save? |
|---|---|---|
| Code type | `BarcodeType` on the reader | Only in this app |
| Format, such as a prefix and six digits | `IsMatch()` in the app | Only in this app |
| Item exists | `LookUp()` in the app | Only in this app |
| Duplicate barcode or Scan ID | Alternate key | Yes, for every caller |
| Quantity isn't zero | Business rule with Entity (table) scope | Yes, on the server |
| Stock can't go below zero | Synchronous plug-in | Yes, if coded for it |
| Unusual quantity | Power Automate | No, runs after the save |

An app-side stock check isn't enough, because two users can pass it at the same moment. If you use a plug-in, test it with parallel bookings. See the guide to [Dataverse data validation](https://www.m365.fm/community/u/mirko-p/blog/dataverse-data-validation-business-rules-keys-plug-ins/).

## What should Power Automate do in an inventory app?

Use Power Automate for follow-up work, such as low-stock alerts in Teams or approval requests for large corrections, not as the gatekeeper. Its [Dataverse row trigger](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger) runs after the change is saved, so a flow can't block a wrong booking.

The video's flow creates unknown assets automatically. I would send unknown codes to a review list, because a misread label would become a new item.

## How do you show current stock in the app?

Current stock is the sum of all movement quantities for an item.

- **Live sum in the app:** `Sum` on a number column is delegable to Dataverse, but [aggregates are limited to 50,000 rows](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-common-data-service). Filter by item first.
- **Rollup column on the item:** [Rollups run as background jobs](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields) with a default minimum recurrence of one hour, so use them only for reports.

## Which permissions does an inventory app need?

Give each role only the [table privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges) it needs.

- **Warehouse staff:** Read and Append To on items and locations; Create, Read and Append on movements. Without Write or Delete, they correct mistakes with a counter-booking.
- **Managers:** Also Create and Write on items and locations.
- **Auditing:** An administrator must [enable it for the environment, the table and the column](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing).
- **Data policies:** They must allow your connectors.

## Is Power Apps better than Excel for inventory?

Yes, once several people or apps book stock: [replace Excel with Power Apps and Dataverse](https://www.m365.fm/community/u/mirko-p/blog/replace-excel-with-power-apps-and-dataverse/). For one person and a short list, Excel is fine.

- **Concurrent edits:** The Excel Online (Business) connector [doesn't support simultaneous file modifications](https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/), which can cause merge conflicts.
- **Damaged codes:** Unless cells are formatted as text, [Excel removes leading zeros](https://support.microsoft.com/en-us/office/keeping-leading-zeros-and-large-numbers-1bf7b935-36e1-4985-842f-5dfa51f85fe7) and changes digits after the 15th to zero.

## What license and devices does a Power Apps inventory app need?

Plan a Power Apps license for every user or use the pay-as-you-go plan, because [Microsoft 365 licenses don't cover apps on Dataverse](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq). Power Apps licenses cover flows only when they run in the context of the app.

The [barcode reader](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-barcodereader) supports Android, iOS and Windows devices. Data Matrix works only on Android and iOS.

Pilot one location with real labels and your cheapest planned device. For purchasing or costing, evaluate an ERP system first.

## Sources

- [Microsoft Learn: Barcode reader control](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-barcodereader)
- [Microsoft Learn: Create a canvas app with the barcode reader control](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/how-to/create-app-barcode-scanner)
- [Microsoft Learn: Define alternate keys](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-reference-records)
- [Microsoft Learn: Patch function](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-patch)
- [Microsoft Learn: IfError function](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror)
- [Microsoft Learn: GUID function](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-guid)
- [Microsoft Learn: IsMatch function](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-ismatch)
- [Microsoft Learn: Text input control](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/controls/control-text-input)
- [Microsoft Learn: Connect to Dataverse and delegation](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-common-data-service)
- [Microsoft Learn: Mobile offline limitations for canvas apps](https://learn.microsoft.com/en-us/power-apps/mobile/limitations-canvas-apps)
- [Microsoft Learn: Resolve offline sync errors](https://learn.microsoft.com/en-us/power-apps/mobile/resolve-sync-conflicts)
- [Microsoft Learn: Rollup columns](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-rollup-fields)
- [Microsoft Learn: Business rules](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule)
- [Microsoft Learn: Event framework](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/event-framework)
- [Microsoft Learn: Dataverse trigger in Power Automate](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Microsoft Learn: Security roles and privileges](https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges)
- [Microsoft Learn: Manage Dataverse auditing](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [Microsoft Learn: Data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
- [Microsoft Learn: Licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)
- [Microsoft Learn: Excel Online (Business) connector](https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/)
- [Microsoft Support: Leading zeros and large numbers](https://support.microsoft.com/en-us/office/keeping-leading-zeros-and-large-numbers-1bf7b935-36e1-4985-842f-5dfa51f85fe7)
