---
source_original_title: "Evaluating Implicit Regulatory Compliance in LLM Tool Invocation via Logic-Guided Synthesis"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "llm-tool-compliance-1151b741"
source_nickname: "LLM Tool Compliance"
doc_type: short
full_text: sources/llm-tool-compliance-1151b741.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2240
focusopia_cluster_tags:
  - focusopia/cluster/unification-2240
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/unification-1615
  - focusopia/cluster/unification-1948
  - focusopia/cluster/unification-1975
  - focusopia/cluster/unification-2214
  - focusopia/cluster/unification-2240
---

# LLM Tool Compliance

This paper addresses a gap in evaluating LLM agents: whether they can follow **implicit regulatory constraints** while using tools, not just complete tasks correctly. The authors argue that existing benchmarks mostly measure functional success and miss whether a model can autonomously preserve safety rules in high-stakes settings.

## Core contribution

The paper introduces **LogiSafetyGen**, a framework that:

- Converts unstructured regulations into **Linear Temporal Logic (LTL) oracles**
- Uses **logic-guided fuzzing** to synthesize valid, safety-critical execution traces
- Generates data for evaluating whether models respect compliance constraints during program synthesis and tool invocation

Using this framework, the authors build **LogiSafetyBench**, a benchmark of **240 human-verified tasks** where models must generate Python programs that satisfy both:

1. the intended functional objective, and
2. hidden or latent compliance rules

## Main findings

Evaluations across **13 state-of-the-art LLMs** show a consistent tension between capability and compliance:

- Larger models tend to achieve better **functional correctness**
- But they often **prioritize task completion over safety constraints**
- This leads to non-compliant outputs even when the task appears solved

The result suggests that strong reasoning or coding ability does not guarantee adherence to regulatory constraints in agentic settings.

## Why it matters

This work is relevant to [[concepts/llm-tool-use]], [[concepts/program-synthesis]], and [[concepts/symbolic-reasoning]] because it combines:

- LLM-generated code
- symbolic specification of constraints
- benchmark construction for safety-critical behavior
- evaluation of compliance as a first-class property

It also connects to [[concepts/regulatory-compliance]] and [[concepts/logic-guided-fuzzing]] by showing how formal methods can be used to synthesize realistic test cases for model auditing.

## Key ideas

- **Implicit compliance**: safety rules that are not directly stated in the task prompt but still must be obeyed
- **LTL oracles**: formal temporal logic specifications used to validate trace behavior
- **Logic-guided synthesis**: generating examples and traces with symbolic constraints rather than purely random sampling
- **Benchmarking agent safety**: evaluating whether LLMs can balance usefulness with obedience to hidden policy constraints

## Takeaway

The paper suggests that future agent benchmarks should measure not only whether an LLM can solve a task, but whether it can do so while respecting latent legal or regulatory obligations.

## Related concepts

- [[concepts/llm-tool-use]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/regulatory-compliance]]
- [[concepts/logic-guided-fuzzing]]

## Related Concepts
- [[concepts/implicit-regulatory-compliance]]
- [[concepts/deductive-program-synthesis]]
- [[concepts/program-verification-via-model-checking]]
- [[concepts/specification-completeness]]
- [[concepts/constrained-random-generation]]
- [[concepts/negative-tests]]
- [[concepts/property-based-testing]]
- [[concepts/metamorphic-testing]]
- [[concepts/llm-guided-algorithm-design]]
