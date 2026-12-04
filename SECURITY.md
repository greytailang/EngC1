# Private learning progress

The Firestore rules in this repository retain the existing Mandarin/Chess owner-only paths and add `englishProgress/{uid}`. Each document has exactly a bounded `payload` string and a server-generated `updatedAt` timestamp. The client uses a transaction on a single UID document; it does not list collections, delete server data or query other users.

Review outcomes: unauthenticated and cross-user get/write denied; list and subcollection operations denied; non-Google identity denied; unknown fields, missing fields, wrong types, oversized payload and fabricated timestamp denied on both create and update. Document-path ownership cannot be changed by payload fields. No roles, counters or access-control fields are stored in the payload. Inner JSON is validated by the client; rules do not parse JSON or certify learning progress. Console compilation succeeded when publishing the combined rules. Real browser and unauthenticated API checks are recorded in migration notes when completed.

These are prototype rules. Review and verify before broad distribution. When deploying combined rules, first compare against the live policy so new paths from other applications are not inadvertently removed. Do not deploy stale rules from another repository.
