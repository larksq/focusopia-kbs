---
source_original_title: "Hierarchical SVG Tokenization: Learning Compact Visual Programs for Scalable Vector Graphics Modeling"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "hierarchical-svg-tokens-68fd096b"
source_nickname: "Hierarchical SVG Tokens"
doc_type: short
full_text: sources/hierarchical-svg-tokens-68fd096b.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2245
focusopia_cluster_tags:
  - focusopia/cluster/threshold-logic-2245
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/tree-automata-1614
  - focusopia/cluster/tree-automata-1944
  - focusopia/cluster/threshold-logic-1977
  - focusopia/cluster/threshold-logic-2220
  - focusopia/cluster/threshold-logic-2245
---

# Hierarchical SVG Tokens

This paper introduces **HiVG**, a hierarchical tokenization framework for autoregressive SVG generation that treats vector graphics more like a structured program than plain text. The central idea is that generic byte-level tokenization, borrowed from NLP, is a poor fit for SVGs because it fragments numeric coordinates, weakens spatial structure, and makes long generations inefficient and error-prone.

## Main contribution

HiVG splits SVG strings into two levels of representation:

- **Atomic tokens**: structured pieces that preserve the basic SVG syntax.
- **Segment tokens**: compressed command–parameter groups that bundle executable geometry into higher-level units.

This hierarchy reduces sequence length while keeping the output syntactically valid and more geometrically meaningful.

## Why it matters

The paper argues that standard tokenization causes several problems in SVG generation:

- **Coordinate fragmentation** breaks numeric structure.
- **Token redundancy** increases sequence cost.
- **Coordinate hallucination** becomes more likely.
- **Spatial relationships** are harder for the model to learn.

HiVG is designed to address these weaknesses by aligning the tokenization scheme with the underlying structure of vector programs.

## Training and initialization

The method also adds two supporting ideas:

- **Hierarchical Mean–Noise (HMN) initialization**: injects ordering signals and semantic priors into new token embeddings.
- **Curriculum training**: progressively increases program complexity so the model learns executable SVG programs more stably.

Together, these choices aim to improve both optimization and generalization.

## Findings

Experiments on both **text-to-SVG** and **image-to-SVG** tasks show that HiVG improves:

- generation fidelity
- spatial consistency
- sequence efficiency
- syntactic validity

Compared with conventional tokenization, the approach produces more compact and more reliable visual programs.

## Relevance to reasoning and program synthesis

Although the paper is focused on SVG generation, it fits well with themes in [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]] because it treats visual output as a structured executable program. The work also connects to broader questions about how **abstractions** can be learned from data, how tokenization shapes reasoning capacity, and how domain structure can make autoregressive models more effective.

## Takeaway

HiVG shows that better representation design can be as important as model scale: by tokenizing SVGs hierarchically, the system learns compact visual programs that preserve geometry and support more stable generation.

## Related Concepts
- [[concepts/structured-tokenization]]
- [[concepts/hierarchical-program-representations]]
- [[concepts/neural-symbolic-reasoning]]
- [[concepts/self-improving-systems]]
- [[concepts/tree-automata]]
- [[concepts/program-repair]]
- [[concepts/abstract-semantics]]
- [[concepts/tree-of-thoughts-search]]
