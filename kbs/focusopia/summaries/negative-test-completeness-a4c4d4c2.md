---
source_original_title: "Reinforcement Learning with Negative Tests as Completeness Signal for Formal Specification Synthesis"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "negative-test-completeness-a4c4d4c2"
source_nickname: "Negative Test Completeness"
doc_type: short
full_text: sources/negative-test-completeness-a4c4d4c2.md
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

# Negative Test Completeness

## Overview
This paper presents **SpecRL**, a reinforcement learning framework for synthesizing formal specifications for existing programs in **Dafny**. The core idea is to go beyond verifier-only feedback by adding a signal for **specification completeness**, not just soundness. SpecRL does this by generating **negative tests**—input-output pairs that the program should never produce—and measuring how many of them are rejected by a candidate specification.

## Main contribution
Traditional verification feedback can tell whether a specification is consistent with a program, but it often cannot tell whether the specification is **strong enough**. SpecRL addresses this gap by converting negative tests into a reward signal that encourages specifications to exclude impossible behaviors. This gives the model a more fine-grained learning objective for [[concepts/formal_specification_synthesis]] and supports better modular reasoning over code.

## Method
SpecRL uses a self-contained pipeline with three main ideas:

1. **Generate negative tests**
   - Construct input-output examples that are impossible for the target program.
   - These serve as a probe for whether a specification is overly weak.

2. **Measure rejection rate**
   - A candidate specification is evaluated by the fraction of negative tests it rejects.
   - Higher rejection implies stronger completeness.

3. **Use completeness as RL reward**
   - The rejection fraction is integrated into the reinforcement learning reward.
   - This complements verifier success and improves training beyond a binary strength signal.

## Findings
Across four model sizes, SpecRL shows that:
- it improves **specification strength**,
- it improves **verification success**,
- it outperforms both supervised fine-tuning and RL trained with a binary specification-strength reward,
- it generalizes to an **out-of-distribution benchmark**,
- and it remains competitive on that unseen benchmark against much larger general-purpose LLMs.

## Why it matters
The paper is important for [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]] because it reframes specification learning as a problem of not only matching observed behavior, but also ruling out impossible behavior. That makes the learned contract more useful for downstream verification and reuse.

## Key concepts
- [[concepts/formal_specification_synthesis]]
- [[concepts/verification]]
- [[concepts/reinforcement-learning]]
- [[concepts/negative-tests]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[Dafny]]
- [[concepts/specification-completeness]]
- [[modular reasoning]]

## Takeaway
SpecRL shows that **negative evidence** can be a practical training signal for learning stronger formal specifications, making specification synthesis more complete and more useful for verified software development.

## Related Concepts
- [[concepts/specification-completeness]]
- [[concepts/negative-tests]]
- [[concepts/deductive-program-synthesis]]
- [[concepts/property-based-testing]]
- [[concepts/metamorphic-testing]]
- [[concepts/abstraction-refinement]]
