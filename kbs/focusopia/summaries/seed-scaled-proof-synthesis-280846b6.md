---
source_original_title: "Reducing the Costs of Proof Synthesis on Rust Systems by Scaling Up a Seed Training Set"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "seed-scaled-proof-synthesis-280846b6"
source_nickname: "Seed-Scaled Proof Synthesis"
doc_type: short
full_text: sources/seed-scaled-proof-synthesis-280846b6.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# Seed-Scaled Proof Synthesis

## Summary
This paper introduces **VeruSyn**, a data synthesis pipeline for **Verus**, a formal verification tool for Rust systems software. The core idea is to expand the limited training data available for code-plus-proof generation by combining **self-synthesis**, **tutorial-based synthesis**, and **agent trajectory synthesis** for long-chain-of-thought data.

The result is a very large dataset of **6.9 million verified Rust programs**, each paired with a formal specification and a proof. Using this dataset, the authors fine-tune **Qwen2.5-Coder-32B-Instruct** and report a strong **cost-to-proof-quality tradeoff** relative to commercial models such as **Claude Sonnet 4.5**, while also outperforming **o4-mini** and earlier research models.

## Key ideas
- **Proof synthesis for code generation**: Instead of only generating code, the model generates code together with machine-checked correctness proofs.
- **Data scarcity is the bottleneck**: Proof generation needs more reasoning than ordinary code generation, but there is far less training data.
- **VeruSyn pipeline**: A synthesis pipeline designed to scale Verus training data and broaden feature coverage.
- **Multiple synthesis sources**:
  - **Self-synthesis** to bootstrap new verified examples
  - **Tutorial-based synthesis** to cover known patterns and features
  - **Agent trajectory synthesis** to add long-form reasoning traces
- **Large-scale verified corpus**: The paper claims the largest set of Verus-verified programs produced so far.

## Findings
- VeruSyn substantially increases both **scale** and **Verus feature coverage** compared with prior data-generation methods.
- The resulting dataset supports a fine-tuned model with a favorable balance between **verification cost** and **proof quality**.
- The approach improves performance over both **commercial** and **research** baselines in proof synthesis.

## Why it matters
This work is relevant to [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]] because it shows how large-scale synthetic data can improve difficult reasoning tasks that require exactness, not just plausibility. It also connects to [[concepts/llm-hybrids]] and [[concepts/formal-verification]] by demonstrating a practical pipeline where language models assist in generating machine-checkable proofs for Rust systems code.

## Takeaway
The paper suggests that scaling synthetic supervision for proof generation can make formal verification more practical, especially when combined with targeted synthesis strategies and reasoning traces.

## Related Concepts
- [[concepts/formal-guarantees-in-learning]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/constrained-learning]]
- [[concepts/contract-synthesis]]
- [[concepts/counterexample-guided-learning]]
- [[concepts/execution-feedback-learning]]
- [[concepts/syntax-guided-synthesis]]
- [[concepts/llm-guided-symbolic-optimization]]
