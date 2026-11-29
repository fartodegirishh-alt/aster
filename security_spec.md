# Security Specification — Aster Engineering RFQ Database

## 1. Data Invariants
1. **Enquiry Privacy (PII Isolation)**: Every document in `/enquiries/{enquiryId}` contains buyer PII (`name`, `email`, `phone`, `company`, `message`). Public or non-admin users MUST NEVER be able to `get`, `list`, `update`, or `delete` any enquiry document.
2. **Enquiry Create Integrity**: Any website visitor may create an enquiry ONLY if `isValidId(enquiryId)`, all required keys exist, no unexpected keys ("ghost fields") exist, every string respects strict `.size()` bounds, `status == 'new'`, and `createdAt == request.time && updatedAt == request.time`.
3. **Immutable Enquiry Core & Admin-Only Workflow**: After creation, only verified admins (`isAdmin()`) may update `status` (`new` -> `reviewed` -> `quoted` -> `closed`), `adminNotes`, and `updatedAt == request.time`. Buyer-submitted fields (`referenceCode`, `name`, `email`, `phone`, `message`, `createdAt`, etc.) remain immutable.
4. **No Self-Assigned Admin Privilege**: Regular users cannot read or write `/admins/{adminId}`. Only an existing verified admin (or the bootstrapped owner `fartodegirish@gmail.com` with `email_verified == true`) has admin privileges.

## 2. "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated List Scrape**: Unauthenticated `list` on `/enquiries` -> DENIED.
2. **Non-Admin Authenticated Get**: Signed-in non-admin user `get` on `/enquiries/{id}` -> DENIED.
3. **Ghost Field Shadow Create**: Create `/enquiries/{id}` with extra field `isApproved: true` -> DENIED (`hasOnly` check).
4. **Pre-Approved Status Injection**: Create `/enquiries/{id}` with `status: 'quoted'` instead of `'new'` -> DENIED.
5. **Backdated Timestamp Spoofing**: Create `/enquiries/{id}` with client `createdAt` instead of `request.time` -> DENIED.
6. **Oversized Message DoS**: Create `/enquiries/{id}` with `message` > 2000 chars -> DENIED.
7. **Invalid Category Injection**: Create `/enquiries/{id}` with `category: 'Arbitrary'` -> DENIED.
8. **ID Poisoning**: Create `/enquiries/{invalid*id}` or > 128 chars -> DENIED (`isValidId`).
9. **Admin Self-Escalation**: Non-admin authenticated user creates `/admins/{theirUid}` with `role: 'admin'` -> DENIED.
10. **Email Spoofing Without Verification**: Token with `email: 'fartodegirish@gmail.com'` and `email_verified: false` reads `/enquiries` -> DENIED.
11. **Admin Mutating Immutable Buyer Fields**: Admin updates `name` or `createdAt` on an existing enquiry -> DENIED.
12. **Unauthenticated Delete**: Unauthenticated `delete` on `/enquiries/{id}` -> DENIED.
13. **Portal Access Tampering**: Non-owner signed-in user reads or writes `/admin_settings/portal_access` or appends an unbounded array (>10 emails) -> DENIED.

