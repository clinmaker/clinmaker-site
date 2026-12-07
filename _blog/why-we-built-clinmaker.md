---
title: Why we built ClinMaker
date: 2026-12-04
category: From the founders
summary: Every clinical trial begins with a protocol, and almost every trial then rebuilds it. After more than 50 years between us in clinical data management, we decided to change that.
card_summary: Every clinical trial begins with a protocol, and almost every trial then rebuilds it. The problem we kept living with, why we decided to build it, and what we are trying to achieve.
cover: /assets/blog/why-we-built-clinmaker.webp
share_image: /assets/blog/why-we-built-clinmaker.jpg
cover_alt: One study scattered across documents, emails and spreadsheets, compared with the same study built once on one governed metadata spine.
authors:
  - sunish
  - matthew
  - kamal
---
## The problem we kept living with

Every clinical trial begins with a protocol, and almost every trial then rebuilds that protocol because of review iterations or amendments. Each rebuild repeats work already completed: the EDC build, the edit checks, the SDTM mapping and the submission documents. Each handoff happens in a different system, owned by a different team, with its own version of the truth.

Between us, our founding team has spent more than 50 years in clinical data management, across CROs, pharma and biotech. We have built the databases, written the specifications, chased the queries and prepared the submissions. And in every kind of study, we saw the same pattern: most of the effort went not into science, but into moving the same information from one place to another and proving it had not changed along the way.

When the protocol is amended, the rework multiplies across the EDC build, the edit checks and every downstream mapping. A single change has to travel through every downstream system, each one updated separately, and every manual update raises the chance of a mismatch. Timelines slip, quality teams work overtime, and nobody can easily answer a simple question: where did this data point come from, and why does it look the way it does?

## Why we decided to build it

The industry already has good tools. What it lacks is a connection between them. Each tool solves its own step well, but the protocol, the database build, the data and the submission still live apart, joined by spreadsheets, email and people's memory.

We asked ourselves a simple question: what if the protocol were not a document at all, but structured data from the very first draft? Then every later step could be built from it, rather than rebuilt by hand. A change made once would flow everywhere it belongs, and the audit trail would show exactly how.

The standards to make this possible now exist. CDISC's Unified Study Definitions Model (USDM) gives the protocol a machine-readable structure, and CDASH, SDTM and ADaM already define the shape of collection, tabulation and analysis data. What was missing was a platform that treats those standards as its foundation rather than an afterthought. So we built it.

## What we are trying to achieve

ClinMaker is being developed as an end-to-end clinical data platform built on a single governed metadata spine. One canonical model carries a study from protocol authoring through study build, data operations and regulatory submission. Our tagline sums it up:

> Standards at the core. Submission at the finish.

In practice, that means a few commitments:

- **Author once, use everywhere.** The protocol is authored as structured data against CDISC USDM, then drives a CDASH-aligned EDC build and, downstream, SDTM and ADaM.
- **Change is predictable.** When a protocol amendment lands, its impact is visible across every connected step, not discovered weeks later.
- **Traceability by design.** Every data point can be traced back to its source, through an append-only audit trail.
- **Controls built in, not bolted on.** E-signatures and an audit trail designed for 21 CFR Part 11, ALCOA+ principles, role-based access with separation of duties, and tenant isolation are part of the foundation.
- **Your data, your way.** Industry standards form the backbone, and each sponsor's own standards sit on top of them.

We also believe the people running a study should be in control of it. Every control the platform provides is meant to be visible and usable in the application itself, not hidden behind a support ticket.
