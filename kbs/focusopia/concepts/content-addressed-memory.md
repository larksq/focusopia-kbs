---
sources: [summaries/worlddb-memory-engine-a5db2e9b.md]
brief: Memory where each item is identified by its content hash.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Content-Addressed Memory

Content-addressed memory is a memory design in which stored items are identified by what they contain rather than by a mutable external identifier. Any change to an item produces a new identity, making version history explicit and enabling reliable provenance, deduplication, and structural sharing.

## Core idea

In a content-addressed system, the identity of a node is derived from a hash of its content. If the content changes, the hash changes too. This makes memory entries:

- **immutable** once written
- **versioned by construction**
- **traceable across edits**
- **safe to reference by value** instead of by mutable pointer

This concept is closely related to [[concepts/persistent-memory]], [[concepts/knowledge-graph-reasoning]], and [[concepts/symbolic-reasoning]].

## Why it matters

Traditional memory systems often update records in place. That approach can hide supersession, blur provenance, and make it hard to answer questions like:

- What changed?
- Which version was valid when?
- How do we preserve conflicting facts?
- Can we reconstruct the full history of a memory item?

Content-addressed memory answers these by making each edit create a new object identity. Old states remain addressable, which is useful for auditability, debugging, and long-horizon agent behavior.

## In the WorldDB paper

The source document [[summaries/worlddb-memory-engine-a5db2e9b]] presents content-addressed memory as one of WorldDB’s three main commitments.

WorldDB uses content-addressed, immutable nodes so that:

- each edit produces a new hash for the changed node
- ancestor nodes also receive new hashes when their children change
- the system effectively maintains a Merkle-like audit trail
- historical states remain preserved instead of overwritten

This design is paired with write-time edge programs such as supersession and contradiction handling, which means the memory layer does not just store facts — it also manages how facts evolve over time.

## Key properties

### Immutability
A content-addressed node is not edited in place. Instead, a new version is created. This preserves prior states and makes rollback or comparison straightforward.

### Structural sharing
Unchanged parts of the graph can be reused across versions. This reduces duplication while preserving version history.

### Auditability
Because each node’s identity depends on its content, a chain of derived hashes can serve as an integrity trail.

### Deterministic references
References are stable as long as the underlying content is stable. This makes the system well suited for systems that need reliable memory identity.

## Relationship to other concepts

Content-addressed memory often appears alongside:

- [[concepts/persistent-memory]] for long-lived agent state
- [[concepts/ontology-aware-reconciliation]] for resolving meaning across schemas
- [[concepts/compositional-reasoning]] for nested or recursive memory structures
- [[concepts/knowledge-graph-reasoning]] for typed entities and edges
- [[concepts/abstraction-learning]] when memory structure supports higher-level generalization

## Practical implications

A content-addressed memory system can help with:

- preserving contradictory evidence without overwriting it
- tracking how beliefs or facts changed over time
- making agent memory more inspectable
- supporting recursive graph structures with verifiable lineage
- reducing ambiguity in long-running systems

## Summary

Content-addressed memory replaces mutable record identity with hash-based identity. In WorldDB, this enables immutable nodes, automatic version propagation, and Merkle-style provenance, making memory more trustworthy and easier to reconcile over time.
