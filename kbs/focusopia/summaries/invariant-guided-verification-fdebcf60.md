---
source_original_title: "Not All Invariants Are Equal: Curating Training Data to Accelerate Program Verification with SLMs"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "invariant-guided-verification-fdebcf60"
source_nickname: "Invariant-Guided Verification"
doc_type: short
full_text: sources/invariant-guided-verification-fdebcf60.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Invariant-Guided Verification

## Overview
This paper tackles a bottleneck in automated program verification: synthesizing **inductive loop invariants**. The authors argue that while [[concepts/program-verification]] systems and LLMs can generate candidate invariants, many are either invalid or too weak to help the verifier efficiently. Their main contribution is **Wonda**, a data curation pipeline that turns noisy verifier-generated invariants into high-quality training data for [[concepts/symbolic-reasoning]] models.

## Main idea
Instead of relying on raw invariant outputs, the paper focuses on what makes an invariant useful for training. It first formalizes quality criteria for training invariants, then applies a pipeline that cleans, normalizes, rewrites, and augments the data. The result is a dataset that can better train [[concepts/small-language-models]] to perform invariant generation without adding reasoning-time overhead.

## Key contributions
- Defines properties required for a **high-quality training invariant**.
- Introduces **Wonda**, a curation pipeline for refining noisy verifier-generated data.
- Uses **AST-based normalization** to canonicalize invariants.
- Applies **LLM-driven semantic rewriting** to improve or diversify training examples.
- Adds augmentation with **provable quality guarantees**.
- Shows that fine-tuning SLMs on the curated dataset yields strong gains in verification performance.

## Findings
The paper reports that:
- A fine-tuned **4B parameter model** can match the utility of a **GPT-OSS-120B** baseline.
- The same model approaches the performance of **GPT-5.2**.
- These gains come **without reasoning-time overhead**, making the approach practical for deployment.
- On the **InvBench** benchmark, the method roughly **doubles invariant correctness and speedup rates** over base models.
- It also improves **Virtual Best Performance (VBP)** on verification tasks by up to **14.2%**.

## Why it matters
This work suggests that the quality of training data can matter as much as model scale for difficult reasoning tasks. Rather than depending solely on larger models or slower inference-time search, the paper shows that carefully curated supervision can substantially improve symbolic reasoning performance. This is especially relevant for workflows that combine [[concepts/symbolic-reasoning]] with [[concepts/llm-hybrids]] and need fast, reliable outputs.

## Takeaway
The paper’s core message is that not all invariants are equally useful for training: with the right curation pipeline, small models can learn to generate substantially better invariants and become much more effective for program verification.

## Related concepts
- [[concepts/program-verification]]
- [[concepts/symbolic-reasoning]]
- [[concepts/small-language-models]]
- [[concepts/llm-hybrids]]
- [[concepts/data-curation]]

## Related Concepts
- [[concepts/execution-centric-data-curation]]
- [[concepts/neural-symbolic-verification]]
- [[concepts/constraint-guided-generation]]
- [[concepts/llm-guided-search]]
- [[concepts/interactive-program-synthesis]]
- [[concepts/multi-modal-verification]]
