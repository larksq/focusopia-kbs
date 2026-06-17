---
source_original_title: "Cross-Domain Demo-to-Code via Neurosymbolic Counterfactual Reasoning"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "neurosymbolic-counterfactual-code-d62b88ab"
source_nickname: "Neurosymbolic Counterfactual Code"
doc_type: short
full_text: sources/neurosymbolic-counterfactual-code-d62b88ab.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2244
focusopia_cluster_tags:
  - focusopia/cluster/gamification-2244
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/gamification-1620
  - focusopia/cluster/gamification-1947
  - focusopia/cluster/unification-1975
  - focusopia/cluster/gamification-2218
  - focusopia/cluster/gamification-2244
---

# Neurosymbolic Counterfactual Code

## Summary
This paper introduces **NeSyCR**, a neurosymbolic framework for **video-instructed robotic programming** that turns demonstrations into executable control code while adapting the resulting procedure to a new deployment domain. The core challenge is **cross-domain adaptation**: the visual and physical differences between demonstration and deployment can break the original procedure, so a direct demo-to-code translation is often unreliable.

NeSyCR addresses this by combining **symbolic reasoning** with counterfactual analysis. It first abstracts demonstration videos into **symbolic trajectories** that represent the task procedure at a higher level than raw perception. It then compares these abstractions with deployment observations to derive **counterfactual states** that expose where the procedure becomes incompatible across domains. By searching the symbolic state space and applying **verifiable checks**, the system proposes procedural revisions that restore compatibility and produce more reliable code policies.

## Key ideas
- **Video-instructed robotic programming** as a synthesis problem: infer executable robot control code from demonstrations.
- **Cross-domain adaptation** as the main obstacle: changes in perception or physics can invalidate the original procedure.
- **Neurosymbolic counterfactual reasoning**: use symbolic structure to reason about what would need to change for the task to remain valid.
- **Symbolic trajectories**: compressed representations of the demonstrated task procedure.
- **Verifiable procedural revisions**: modifications are checked against symbolic constraints rather than relying only on end-to-end generation.

## Findings
- NeSyCR improves task success by **31.14% over the strongest baseline, Statler**.
- The approach is reported to work robustly across **both simulated and real-world manipulation tasks**.
- The paper argues that explicit procedural reasoning helps overcome limitations of current VLMs, which often lack deeper causal and procedural understanding.

## Why it matters
The work connects to [[concepts/neurosymbolic-reasoning]], [[concepts/program-synthesis]], and [[concepts/counterfactual-reasoning]] by showing how symbolic abstractions can make code generation from demonstrations more robust under distribution shift. It is especially relevant to ARC-style problem solving and broader questions about how learned systems can perform **structured adaptation** rather than only pattern completion.

## Related themes
- [[concepts/symbolic-abstraction]]
- [[concepts/cross-domain-adaptation]]
- [[concepts/vision-language-models]]
- [[concepts/robotic-programming]]
- [[concepts/procedure-repair]]
- [[concepts/verifiable-reasoning]]

## Source details
- **Authors:** Jooyoung Kim, Wonje Choi, Younguk Song, Honguk Woo
- **Venue:** arXiv
- **Published:** 2026-03-19
- **Topic:** Program synthesis, symbolic reasoning, and ARC-style problem solving


## Related Concepts
- [[concepts/neurosymbolic-counterfactual-reasoning]]
- [[concepts/cross-domain-procedure-repair]]
- [[concepts/divide-and-conquer-synthesis]]
- [[concepts/recursive-symbolic-synthesis]]
