---
source_original_title: "Structural Verification for Reliable EDA Code Generation without Tool-in-the-Loop Debugging"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "structural-eda-verification-de8928f9"
source_nickname: "Structural EDA Verification"
doc_type: short
full_text: sources/structural-eda-verification-de8928f9.md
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

# Structural EDA Verification

This paper proposes a verifier-guided approach to make LLM-generated electronic design automation (EDA) scripts reliable **before execution**, reducing dependence on tool-in-the-loop debugging.

## Main idea

The core claim is that many failures in LLM-based EDA code generation are **structural**, not syntactic. Programs may parse correctly but still fail because they violate hidden dependencies between design objects, such as:

- invalid acquisition paths
- missing prerequisites
- incompatible API usage
- incorrect ordering of dependent operations

Instead of repeatedly executing broken code and repairing it from runtime feedback, the method enforces structural correctness ahead of time using a **structural dependency graph** as an execution contract.

## Proposed method

The framework combines several stages:

1. **Graph-conditioned retrieval** to bring in relevant context
2. **Constrained generation** to shape the output toward valid structure
3. **Pre-execution verification** to check consistency before running the code
4. **Diagnosis-driven repair** to correct detected structural issues
5. **Trajectory-level reflection** for harder multi-step tasks

This shifts the workflow away from trial-and-error debugging and toward verified synthesis.

## Reported results

The paper reports strong gains over both standard LLM retrieval and tool-in-the-loop baselines:

- **Single-step tasks**: pass rate improves to **82.5%**
  - compared with **73.0%** for LLM+RAG
  - compared with **76.0%** for tool-in-the-loop
- The method uses **exactly one tool call per task** and cuts total tool calls by more than **2x**
- **Multi-step tasks**: pass rate improves from **30.0%** to **70.0%**
- With trajectory-level reflection, performance reaches **84.0%**
- Uncertainty-aware filtering reduces verifier false positives from **20.0%** to **6.7%** and increases precision from **80.0%** to **93.3%**

## Why it matters

The paper argues that correctness in long-horizon EDA generation should be decoupled from repeated runtime interaction. By verifying structural consistency first, the system becomes:

- more reliable
- more efficient
- more scalable for multi-step workflows

## Relevance to the topic

This work fits the broader theme of [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/llm-hybrid-reasoning]] by showing how explicit structure can guide generation and repair. It is also relevant to [[concepts/tool-in-the-loop-debugging]] and [[concepts/verifier-guided-synthesis]], especially for domains where hidden dependencies make naive code generation brittle.

## Key concepts

- [[concepts/structural-dependency-graph]]
- [[concepts/verifier-guided-synthesis]]
- [[concepts/diagnosis-driven-repair]]
- [[concepts/trajectory-level-reflection]]
- [[concepts/tool-in-the-loop-debugging]]
- [[concepts/eda-code-generation]]
- [[concepts/uncertainty-aware-filtering]]

## Takeaway

The main contribution is a structural verification pipeline that improves EDA code generation reliability without needing repeated execution-based debugging.

## Related Concepts
- [[concepts/contract-guarded-generation]]
- [[concepts/program-repair-loops]]
- [[concepts/natural-language-to-code-workflows]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/knowledge-graph-reasoning]]
- [[concepts/contract-guarded-generation]]
- [[concepts/program-induction]]
