---
source_original_title: "HAVEN: Hybrid Automated Verification ENgine for UVM Testbench Synthesis with LLMs"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "haven-testbench-synthesis-40ae6803"
source_nickname: "HAVEN Testbench Synthesis"
doc_type: short
full_text: sources/haven-testbench-synthesis-40ae6803.md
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

# HAVEN Testbench Synthesis

## Summary
HAVEN proposes a hybrid workflow for generating UVM testbenches and sequences with LLMs while avoiding direct HDL generation. The system shifts LLM responsibility toward higher-level planning and gap analysis, then uses deterministic templates and a protocol-aware DSL to produce compilable verification code.

## Main Idea
The paper argues that LLMs are unreliable when asked to write HDL or UVM code directly because HDL data is sparse in training corpora and small syntax/timing mistakes can break compilation or behavior. HAVEN addresses this by separating reasoning from code emission:

- LLM agents analyze design specifications and produce a structured architectural plan.
- A template engine fills in protocol-specific UVM components.
- A sequence DSL represents verification sequences as fine-grained steps.
- Rule-based generation and iterative coverage-guided refinement produce additional sequences without requiring the LLM to write low-level code.

This is a strong example of [[concepts/symbolic-reasoning]] combined with [[concepts/llm_hybrid_systems]] and [[concepts/domain_specific_languages]] for harder synthesis tasks.

## Key Components
### 1. Structured testbench planning
Rather than having the model emit full testbench code, HAVEN asks the LLM to extract a structured architectural plan from the specification. This keeps the model in a higher-level reasoning role.

### 2. Protocol-specific template engine
The HAVEN Template Engine combines predefined Jinja2 templates with protocol knowledge to generate complete UVM components. This reduces syntax risk and helps preserve correct bus-handshake timing.

### 3. Protocol-Aware Sequence DSL
HAVEN introduces a DSL that decomposes sequences into small step types. The DSL enables:

- reusable sequence patterns,
- deterministic generation of baseline sequences,
- protocol-aware composition,
- targeted refinement from coverage gaps.

### 4. Coverage-driven iteration
HAVEN starts with predefined DSL patterns that already achieve strong coverage. It then uses LLM agents to inspect coverage reports and propose additional targeted sequences. This makes the system closer to a guided synthesis loop than a one-shot generation pipeline.

## Findings
On 19 open-source IP designs across Direct, Wishbone, and AXI4-Lite protocols, HAVEN reports:

- 100% compilation success,
- 90.6% code coverage,
- 87.9% functional coverage on average.

The paper presents these results as state of the art among LLM-assisted testbench generation systems.

## Why it matters
HAVEN shows that LLMs can be effective in verification workflows when they are constrained to planning and analysis rather than low-level code emission. The approach resembles broader themes in [[concepts/program-synthesis]], where abstraction languages, grammars, and templates make synthesis more reliable.

## Relevant concepts
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm_hybrid_systems]]
- [[concepts/domain_specific_languages]]
- [[concepts/coverage-guided-synthesis]]
- [[concepts/hardware_verification]]
- [[concepts/uvm_testbench_generation]]

## Notes
- HAVEN emphasizes protocol specificity rather than a fully general code generator.
- The main novelty is the combination of LLM planning, templates, and a DSL-based code generation pipeline.
- The work is especially relevant to automated verification and structured synthesis systems where correctness constraints are strict.

## Related Concepts
- [[concepts/coverage-guided-synthesis]]
- [[concepts/template-based-code-generation]]
- [[concepts/program-induction]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/offline-online-optimization]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/hardware-software-co-design]]
- [[concepts/grounded-physical-verification]]
- [[concepts/experiment-as-code]]
