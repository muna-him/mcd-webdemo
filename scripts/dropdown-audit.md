# Dropdown Audit (`scripts/dropdown-audit.md`)

| # | Where (File & Line) | Type | Decision | Notes |
|---|---|---|---|---|
| 1 | `src/components/ui/select.tsx` | Shared Radix `Select` primitive | **Restyle** | Restyle trigger (44px/48px, 10px radius, 16px mobile text, rotating chevron), portal panel (`max-h-[min(320px,60svh)]`, `overscroll-contain`, `z-[var(--z-dropdown)]`, dark/light variant), 40px/44px items, gold check, 150ms animation + reduced motion. |
| 2 | `src/components/ui/dropdown-menu.tsx` | Shared Radix `DropdownMenu` primitive | **Restyle** | Restyle portal `DropdownMenuContent` & `DropdownMenuItem` to match the shared tokens (12px radius, `z-[var(--z-dropdown)]`, 40px/44px items, `gold/12` highlight, `overscroll-contain`). |
| 3 | `src/components/SearchWidget.tsx` L133 (`#search-type`) | Native `<select>` (Property Type) | **Replace** | Replace native `<select>` with shared `<Select>` (5 options; mobile bottom-sheet/native fallback & consistent chevron). |
| 4 | `src/components/SearchWidget.tsx` L156 (`#search-price`) | Native `<select>` (Max Price) | **Replace** | Replace native `<select>` with shared `<Select>`. |
| 5 | `src/pages/Projects.tsx` L152 (Type Filter) | Native `<select>` | **Replace** | Replace native `<select>` with shared `<Select>`. |
| 6 | `src/pages/Projects.tsx` L166 (Location Filter) | Native `<select>` | **Replace** | Replace native `<select>` with shared `<Select>`. |
| 7 | `src/pages/Projects.tsx` L180 (Price Filter) | Native `<select>` | **Replace** | Replace native `<select>` with shared `<Select>`. |
| 8 | `src/components/AuthLayout.tsx` L277 (User Menu) | Radix `<DropdownMenu>` | **Restyle** | Inherits restyled `dropdown-menu.tsx`; ensure dark surface `#0F1722` & 44px touch targets. |
| 9 | `src/components/admin/EnquiryStatusUpdater.tsx` L52 | Radix `<Select>` | **Restyle** | Inherits restyled `select.tsx`; remove conflicting `h-8` override so trigger stays >= 44px. |
| 10 | `src/components/admin/PropertyForm.tsx` L243, L268 | Radix `<Select>` (Type & Status) | **Restyle** | Inherits restyled `select.tsx`. |
| 11 | `src/components/admin/GalleryForm.tsx` L194 | Radix `<Select>` (Status) | **Restyle** | Inherits restyled `select.tsx`. |
| 12 | `src/components/admin/JobForm.tsx` L210 | Radix `<Select>` (Job Type) | **Restyle** | Inherits restyled `select.tsx`. |
| 13 | `src/components/admin/PageForm.tsx` L180 | Radix `<Select>` (Status) | **Restyle** | Inherits restyled `select.tsx`. |
| 14 | `src/components/admin/TestimonialForm.tsx` L197 | Radix `<Select>` (Rating) | **Restyle** | Inherits restyled `select.tsx`. |
