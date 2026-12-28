# Phase 1 authorization review

The review used repository source and read-only production policy and privilege metadata. It did not query player records.

| Surface | Observed boundary | Verification still needed |
|---|---|---|
| Admin layout | Verified Supabase claims, profile role, legacy master-admin fallback, forced password-change redirect for organizers | Expired sessions and each account class on staging |
| Organizer administration | Caller verification and master-admin profile check precede privileged organizer API operations | Verify legacy master-admin behavior across both the layout and privileged routes |
| Password change | Verified caller can update their own account when trusted app metadata requires a password change | Initial login, refresh and expired-session paths |
| Player registration | Public insert requires active enabled tournament and consent. The SELECT policy is scoped to tournament managers | Confirm anonymous denial and cross-organizer denial on staging with synthetic records |
| Public player profile | Explicit field projection in app. Live database permits contact columns for anonymous and authenticated readers through a public row policy | Apply candidate grant migration on staging. Resolve authenticated contact access through an ownership-scoped private path |
| Player Auction | Public row policy covers active tournaments. Organizer writes use tournament ownership and sales use the existing RPC | Restrict database contact access, verify public Realtime payloads and review uploaded card artwork that can contain personal contact information |
| Live scoring | Match management and delivery/innings policies use match ownership and `private.can_score_match`. Public innings/deliveries use match visibility | Assigned and unassigned scorer tests, lock enforcement and idempotent retry on staging |

The anonymous registration contact column has a base SELECT grant, while the observed row policy permits manager reads only. A grant finding alone does not establish that registration rows are publicly visible. For players and active auction rows, both the broad contact grant and the public row policy were observed.

The role vocabulary still differs between the admin shell and legacy tournament roles. Existing Playwright coverage expects scorer accounts to be denied general administration. Preserve that invariant while testing match-specific access.
