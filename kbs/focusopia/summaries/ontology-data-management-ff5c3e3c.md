---
source_original_title: "Field report from Collaborative Research Center 1625: Heterogeneous research data management using ontology representations"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "ontology-data-management-ff5c3e3c"
source_nickname: "Ontology Data Management"
doc_type: short
full_text: sources/ontology-data-management-ff5c3e3c.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2244
focusopia_cluster_tags:
  - focusopia/cluster/gamification-2244
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/active-learning-1982
  - focusopia/cluster/gamification-2218
  - focusopia/cluster/gamification-2244
---

# Ontology Data Management

This field report describes a research data management system for the Collaborative Research Center 1625, built to handle heterogeneous materials data across synthesis, characterization, and simulation workflows.

## Main contribution

The document’s core contribution is a practical architecture for mapping diverse data modalities to the correct spatial locations on physical samples using a combination of:

- a custom research data management system
- a relational database
- an ontology layer grounded in materials-science-specific ontologies
- a [[concepts/knowledge-graph]] for integration and navigation

The system is designed to support reproducible, data-driven workflows through both a graphical user interface and an application programming interface.

## Key ideas

### Heterogeneous data integration
The project deals with data coming from multiple labs, multiple formats, and multiple resolutions. Rather than treating this as a simple storage problem, the report frames it as a semantic and structural alignment problem that requires explicit representation of sample structure and measurement context.

### Ontology-driven organization
A central idea is to use ontologies to connect data modalities to the underlying physical samples. This helps unify disparate datasets and make them queryable across experimental and simulation contexts. The ontology approach is presented as more suitable than a basic research data management plan for the complexity of the domain.

### Knowledge graph support
The construction of a knowledge graph is a key integration layer. It supports linking data entities, sample locations, and metadata in a way that enables richer access patterns and more reproducible analysis.

### Reproducible workflows
By exposing the system through an API in addition to a GUI, the platform supports reproducible data-driven workflows and easier automation.

## Findings and outcomes

The report emphasizes that the system enabled first use cases that would have been difficult or impossible without this infrastructure. The value is not only in storage, but in enabling coordinated exploration and navigation of the materials data space.

## Why it matters

Although the document is not about program synthesis or symbolic reasoning directly, it is relevant to broader themes of structured representation and abstraction. The ontology and knowledge-graph approach illustrates how explicit symbolic structure can make complex, heterogeneous information usable for automated reasoning and workflow orchestration.

Related conceptual links:

- [[concepts/knowledge-graph]]
- [[concepts/ontology-representation]]
- [[concepts/reproducible-workflows]]
- [[concepts/heterogeneous-data-integration]]
- [[concepts/scientific-data-management]]

## Source context

- Authors: Doaa Mohamed, Samuel García Vázquez, Behnam Mardani, Victor Dudarev, Alfred Ludwig, Maribel Acosta, Markus Stricker
- Venue: arXiv field report
- Domain: materials science data infrastructure and ontology-based knowledge management


## Related Concepts
- [[concepts/ontology-based-data-integration]]
- [[concepts/scientific-knowledge-graphs]]
- [[concepts/knowledge-grounded-agents]]
- [[concepts/llm-symbolic-hybrids]]
- [[concepts/cross-domain_unification_programs]]
