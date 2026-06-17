---
source_original_title: "Build on Priors: Vision--Language--Guided Neuro-Symbolic Imitation Learning for Data-Efficient Real-World Robot Manipulation"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "vision-language-neuro-symbolic-imitation-fc231563"
source_nickname: "Vision-Language Neuro-Symbolic Imitation"
doc_type: short
full_text: sources/vision-language-neuro-symbolic-imitation-fc231563.md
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

# Vision-Language Neuro-Symbolic Imitation

## Overview
This paper presents a neuro-symbolic imitation learning framework for robot manipulation that can learn from as few as one to thirty unannotated skill demonstrations. The core idea is to use a Vision-Language Model (VLM) to extract symbolic structure from demonstrations, then convert that structure into a planning domain and data-efficient control policies.

## Main contribution
The system automatically builds a symbolic planning representation from raw demonstrations instead of relying on hand-crafted abstractions, labeled trajectories, or large training sets. It combines:
- demonstration segmentation into skills,
- VLM-based skill classification and state equivalence detection,
- automatic state-transition graph construction,
- Answer Set Programming to synthesize a PDDL planning domain,
- control learning at the reference level rather than raw actuator level.

## How the method works
1. **Segment demonstrations into skills**  
   Demonstrations are broken into discrete skill chunks.

2. **Use a VLM for abstraction**  
   The VLM identifies what each skill means and which high-level states are equivalent.

3. **Build a state-transition graph**  
   These symbolic relations are assembled into a graph capturing task structure.

4. **Synthesize a planning domain**  
   An Answer Set Programming solver turns the graph into a PDDL planning domain.

5. **Learn compact skill policies**  
   An oracle extracts the smallest relevant observation and action spaces for each skill, making imitation learning more focused and stable.

6. **Augment data using known controllers**  
   A single demonstration can be projected onto other objects in the scene, increasing both the symbolic graph coverage and the imitation dataset.

## Key ideas
- **VLM-driven abstraction** enables symbolic understanding without manual annotations.
- **Automated planning synthesis** bridges demonstrations and task planning.
- **Reference-level policy learning** reduces noise compared with raw actuator learning.
- **Data augmentation through object projection** improves sample efficiency in real-world settings.
- The overall system is an example of [[concepts/neuro-symbolic-reasoning]] applied to robotics, with strong parallels to [[concepts/program-synthesis]] and learned abstraction discovery.

## Findings and validation
The framework is evaluated primarily on a real industrial forklift, with statistically rigorous manipulation trials. The authors also show cross-platform generality on a Kinova Gen3 robotic arm across two standard benchmarks.

The results suggest that the combination of symbolic planning, VLM-based abstraction, and control learning can support practical, expert-free, and interpretable robot manipulation from very limited supervision.

## Why it matters
This work is relevant to broader research on [[concepts/symbolic-reasoning]], [[compositional learning]], and [[concepts/abstraction-learning]] because it shows how task structure can be induced automatically from demonstrations. It also connects to themes in [[concepts/program-synthesis]] by using symbolic constraints and planning logic to construct usable task representations from sparse examples.

## Takeaway
The paper argues for a scalable pipeline where perception, symbolic structure, planning, and control are learned together, making long-horizon robot manipulation more data-efficient and interpretable.

## Related Concepts
- [[concepts/vision-language-abstraction]]
- [[concepts/skill-transition-graphs]]
- [[concepts/deductive-program-synthesis]]
- [[concepts/abstraction-refinement]]
- [[concepts/system-level-synthesis]]
- [[concepts/uncertain-mdp-abstractions]]
- [[concepts/reachability-constrained-control]]
- [[concepts/specification-completeness]]
