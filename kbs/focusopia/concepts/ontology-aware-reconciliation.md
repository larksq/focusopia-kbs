---
sources: [summaries/worlddb-memory-engine-a5db2e9b.md]
brief: Reconciling facts by ontology-specific rules during writes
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

# Ontology-Aware Reconciliation

Ontology-aware reconciliation is the process of resolving, preserving, or merging updates according to the meaning of the underlying schema, rather than treating all new facts as simple replacements. In a memory or knowledge-graph system, this means the system uses the ontology to decide what an update *is* — a supersession, contradiction, aliasing, refinement, or merge proposal — and then applies the appropriate behavior.

## Core idea

Instead of appending all updates into a flat store, ontology-aware reconciliation interprets each change through domain semantics. The same incoming statement can have different effects depending on the relationship type, node type, or scope of the ontology. This makes memory systems more robust when facts evolve over time, conflict, or need to be merged across sessions.

## How it works in the source document

In [[summaries/worlddb-memory-engine-a5db2e9b|WorldDB]], ontology-aware reconciliation is implemented at write time through edge-specific programs:

- **supersession** closes the validity of older facts
- **contradiction** preserves both conflicting statements
- **same_as** stages a merge proposal
- **on_insert / on_delete / on_query_rewrite** handlers encode behavior directly in the edge type

This means ontology is not just descriptive metadata. It actively shapes how the system records change and how later queries interpret history.

## Why it matters

Ontology-aware reconciliation helps a system:

- preserve identity across sessions
- avoid losing older facts when new ones arrive
- represent contradictions explicitly instead of erasing them
- support domain-specific update semantics
- maintain a principled audit trail of memory changes

This is especially important in [[concepts/persistent-memory]] and [[concepts/knowledge-graph-reasoning]], where the system must manage evolving information over long horizons.

## Relationship to other concepts

Ontology-aware reconciliation is closely related to:

- [[concepts/persistent-memory]] — long-lived memory that must absorb updates safely
- [[concepts/knowledge-graph-reasoning]] — structured reasoning over typed relations
- [[concepts/symbolic-reasoning]] — rule-based interpretation of state changes
- [[concepts/compositional-reasoning]] — nested structures where local rules matter
- [[concepts/abstraction-learning]] — forming higher-level meanings from repeated patterns

## Practical interpretation

A useful way to think about ontology-aware reconciliation is:

> the system does not ask only “what changed?”; it asks “what does this change *mean* in this ontology?”

That shift from raw mutation to semantic update is what makes the approach suitable for agent memory, evolving knowledge bases, and other settings where contradictions, supersession, and merges are expected rather than exceptional.

## Summary

Ontology-aware reconciliation is a semantic write-time strategy for memory and graph systems. By using ontology-specific rules to interpret updates, it enables identity preservation, explicit contradiction handling, and controlled merging — capabilities that are central to WorldDB’s design.

## Related Documents
- [[summaries/worlddb-memory-engine-a5db2e9b]]
