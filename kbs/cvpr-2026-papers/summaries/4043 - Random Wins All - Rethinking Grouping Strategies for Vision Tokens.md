---
doc_type: short
full_text: sources/4043 - Random Wins All - Rethinking Grouping Strategies for Vision Tokens.md
---

# 4043. Random Wins All: Rethinking Grouping Strategies for Vision Tokens

**Source type:** CVPR 2026 accepted paper
**Paper title:** Random Wins All: Rethinking Grouping Strategies for Vision Tokens
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_Random_Wins_All_Rethinking_Grouping_Strategies_for_Vision_Tokens_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_Random_Wins_All_Rethinking_Grouping_Strategies_for_Vision_Tokens_CVPR_2026_paper.pdf

## Abstract-backed summary

Since Transformers are introduced into vision architectures, their quadratic complexity has always
been a significant issue that many research efforts aim to address. A representative approach
involves grouping tokens, performing self-attention calculations within each group. To this end,
various carefully designed grouping strategies have been proposed to enhance the performance of
Vision Transformers. Here, we pose the following questions: Are these carefully designed grouping
methods truly necessary? Is there a simpler and more unified token grouping method that can replace
these diverse methods? Therefore, we propose the random grouping strategy, which involves a simple
and fast random grouping strategy for vision tokens. We validate this approach on multiple
baselines, and experiments show that random grouping almost outperforms all other grouping methods.
When transferred to downstream tasks, such as object detection, random grouping demonstrates even
more pronounced advantages. In response to this phenomenon, we conduct a detailed analysis of the
advantages of random grouping from multiple perspectives and identify several crucial elements for
the design of grouping strategies: positional information, head feature diversity, global receptive
field, and fixed grouping pattern. We demonstrate that as long as these four conditions are met,
vision tokens require only an extremely simple grouping strategy to efficiently and effectively
handle various visual tasks. We also validate the effectiveness of our proposed random method across
multiple modalities, including visual tasks, point cloud processing, and vision-language models.
Code will be available at https://github.com/qhfan/random.

## Key concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/object-detection|Object Detection]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-tokenization|Visual Tokenization]]

## Source note

- [[sources/4043 - Random Wins All - Rethinking Grouping Strategies for Vision Tokens]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Qihang, Ai, Yuang, Huang, Huaibo, He, Ran

