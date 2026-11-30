# Architecture
- Keep a shared product/kit catalog with company-specific prices; ERP identifiers belong to products only and kits use their numeric ID, because kits group equipment rather than represent ERP products.
- Select catalog prices by the proposal branch and never fall back from missing Graber prices to Emive prices; this prevents cross-company pricing mistakes.
- Preserve deprecated minimum-price columns for deployed-client compatibility, but new application code must not consume them.
- Recalculate kit bases with database triggers after component price or quantity changes; every editing path must keep company totals synchronized.
- Store the proposal branch on its session rather than taking it from the viewer; shared sessions must retain their original company's catalog.
- Keep the services listing separate from equipment and kits, reusing catalog navigation access; no service pricing or proposal calculations are implied by this display-only page.
- Initialize legacy customer EAP project links through an authorized, row-locked RPC on demand without changing portfolio lifecycle or activation dates; this avoids duplicate works and accidental reactivation.
- Import budget EAP environments additively into the shared project EAP with source-session provenance and uniqueness, preserving existing execution records and photos; downstream consumers keep the same project link.
