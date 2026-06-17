---
source_original_title: "Towards High-Fidelity CAD Generation via LLM-Driven Program Generation and Text-Based B-Rep Primitive Grounding"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "b-rep-cad-grounding-8078b82d"
source_nickname: "B-Rep CAD Grounding"
doc_type: short
full_text: sources/b-rep-cad-grounding-8078b82d.md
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

# B-Rep CAD Grounding

## Overview
This paper introduces **FutureCAD**, a text-to-CAD framework that targets a key gap in current CAD generation systems: the mismatch between **parametric CAD modeling** and **direct B-Rep synthesis**. The authors argue that high-fidelity industrial CAD requires both programmatic construction and explicit geometric primitive selection, since operations like fillets and chamfers depend on choosing the right B-Rep entities.

## Main Idea
FutureCAD combines two components:

- **An LLM that generates executable CadQuery scripts**
- **A B-Rep grounding transformer, BRepGround**, that resolves natural-language geometric references into target CAD primitives

Instead of forcing the language model to directly predict precise geometry, the system lets the LLM issue **text-based geometric queries** that are then grounded to the correct primitives. This creates a tighter link between symbolic program generation and geometric reasoning, which is relevant to [[concepts/program-synthesis]], [[concepts/symbolic-reasoning]], and [[concepts/llm-hybrids]].

## What the paper contributes
- A **text-to-CAD** pipeline designed for **high-fidelity industrial design**
- A novel mechanism for **natural-language selection of B-Rep primitives**
- A new dataset of **real-world CAD models** for training and evaluation
- A training recipe combining **supervised fine-tuning (SFT)** and **reinforcement learning (RL)**

## Method summary
### 1. Program generation
The LLM generates **CadQuery scripts**, which provide an executable CAD construction path rather than a purely latent or mesh-based output. This aligns the task with [[concepts/program-synthesis]] and other compositional reasoning settings.

### 2. Text-based B-Rep grounding
The model can describe which geometric entities to modify using natural language. **BRepGround** then maps those descriptions to the appropriate B-Rep primitives, helping bridge symbolic intent and concrete geometry.

### 3. Training strategy
The framework is trained in two stages:
- **SFT** to establish basic CAD generation competence
- **RL** to improve robustness and generalization

## Findings
The paper reports that FutureCAD achieves **state-of-the-art CAD generation performance** on its benchmarks. The result supports the idea that combining program synthesis with explicit geometric grounding can improve fidelity and usability in CAD generation.

## Why it matters
This work is notable because it treats CAD generation as a **structured reasoning problem** rather than a pure generation problem. That makes it relevant to broader themes in [[concepts/symbolic-reasoning]] and ARC-style reasoning systems, where performance often improves when a model can compose intermediate abstractions and manipulate explicit symbolic structure.

## Related themes
- [[concepts/cad-generation]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/llm-hybrids]]
- [[concepts/compositional-reasoning]]

## Source notes
- Authors: Jiahao Li, Qingwang Zhang, Qiuyu Chen, Guozhan Qiu, Yunzhong Lou, Xiangdong Zhou
- Venue: arXiv
- Code and dataset: available via the project repository linked in the source metadata


## Related Concepts
- [[concepts/brep-grounding]]
- [[concepts/feature-based-cad-program-synthesis]]
- [[concepts/natural-language-to-code-workflows]]
- [[concepts/program-induction]]
- [[concepts/symbolic-neural-hybrids]]
- [[concepts/solver-in-the-loop-training]]
- [[concepts/hybrid-symbolic-numeric-methods]]
- [[concepts/template-based-code-generation]]
