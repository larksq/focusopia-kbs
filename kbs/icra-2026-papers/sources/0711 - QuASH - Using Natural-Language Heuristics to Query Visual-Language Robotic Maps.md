---
doc_type: source
venue: ICRA 2026
paper_index: 711
---

# 0711. QuASH: Using Natural-Language Heuristics to Query Visual-Language Robotic Maps

## Provenance

- arXiv: http://arxiv.org/abs/2510.14546v1
- PDF: https://arxiv.org/pdf/2510.14546v1
- Authors: Matti Pekkanen, Francesco Verdoja, Ville Kyrki
- Local PDF: not downloaded

## Linked summary

- [[summaries/0711 - QuASH - Using Natural-Language Heuristics to Query Visual-Language Robotic Maps]]

## Concepts

- [[concepts/key-challenge|Key Challenge]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]
- [[concepts/open-vocabulary|Open Vocabulary]]

## Abstract

Embeddings from Visual-Language Models are increasingly utilized to represent semantics in robotic
maps, offering an open-vocabulary scene understanding that surpasses traditional, limited labels.
Embeddings enable on-demand querying by comparing embedded user text prompts to map embeddings via a
similarity metric. The key challenge in performing the task indicated in a query is that the robot
must determine the parts of the environment relevant to the query. This paper proposes a solution to
this challenge. We leverage natural-language synonyms and antonyms associated with the query within
the embedding space, applying heuristics to estimate the language space relevant to the query, and
use that to train a classifier to partition the environment into matches and non-matches. We
evaluate our method through extensive experiments, querying both maps and standard image benchmarks.
The results demonstrate increased queryability of maps and images. Our querying technique is
agnostic to the representation and encoder used, and requires limited training.

