---
doc_type: short
full_text: sources/0711 - QuASH - Using Natural-Language Heuristics to Query Visual-Language Robotic Maps.md
---

# 0711. QuASH: Using Natural-Language Heuristics to Query Visual-Language Robotic Maps

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** QuASH: Using Natural-Language Heuristics to Query Visual-Language Robotic Maps
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.14546v1
- PDF: https://arxiv.org/pdf/2510.14546v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/key-challenge|Key Challenge]]
- [[concepts/natural-language|Natural Language]]
- [[concepts/natural-language-instructions|Natural Language Instructions]]
- [[concepts/open-vocabulary|Open Vocabulary]]

## Source note

- [[sources/0711 - QuASH - Using Natural-Language Heuristics to Query Visual-Language Robotic Maps]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Matti Pekkanen, Francesco Verdoja, Ville Kyrki

