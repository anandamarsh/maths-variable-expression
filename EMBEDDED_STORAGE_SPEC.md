# maths-variable-expression Embedded Storage Spec

## Role

This repo currently has no persisted learner preferences or gameplay storage.

## Current Decision

- No runtime storage bridge code is needed yet in this app because it does not
  read or write `localStorage`.
- The app still participates in the embedded contract at the shell level by
  running safely inside the parent iframe.

## Follow-up Trigger

If this app introduces persisted settings later, it must use the same shared
`interactive-maths:*` storage protocol instead of direct iframe-local
`localStorage`.
